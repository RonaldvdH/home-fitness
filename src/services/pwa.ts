/**
 * Prompt-based PWA Service Worker update, network status, and install prompt controller.
 * Surfaces update availability cleanly without auto-reloading mid-workout, tracks live
 * online/offline state, and captures `beforeinstallprompt` for 1-tap PWA installation.
 */

import { loadInstallBannerDismissed, saveInstallBannerDismissed } from './storage';

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export interface PwaUpdateSnapshot {
  updateAvailable: boolean;
  isOnline?: boolean;
  canInstall?: boolean;
  isStandalone?: boolean;
  installDismissed?: boolean;
}

export type UpdateCheckResult = 'update-found' | 'up-to-date' | 'offline' | 'unsupported';
export type InstallPromptResult = 'accepted' | 'dismissed' | 'unavailable';

export function describeUpdateCheckResult(result: UpdateCheckResult): {
  message: string;
  tone: 'success' | 'info';
} {
  if (result === 'update-found') {
    return { message: 'Update found! Tap Install Update to refresh.', tone: 'success' };
  }
  if (result === 'up-to-date') {
    return { message: 'You are already on the latest version.', tone: 'info' };
  }
  if (result === 'offline') {
    return { message: 'You are offline — connect to check for updates.', tone: 'info' };
  }
  return {
    message: 'Update check unavailable — use Force Reload App to refresh.',
    tone: 'info',
  };
}

export interface PwaUpdateController {
  getSnapshot: () => PwaUpdateSnapshot;
  subscribe: (listener: () => void) => () => void;
  applyUpdate: () => Promise<void>;
  checkForUpdate: () => Promise<UpdateCheckResult>;
  forceReload: () => Promise<void>;
  promptInstall?: () => Promise<InstallPromptResult>;
  dismissInstallBanner?: () => void;
  dismiss: () => void;
  destroy: () => void;
}

type RegisterSWFn = (options?: {
  immediate?: boolean;
  onNeedRefresh?: () => void;
  onOfflineReady?: () => void;
  onRegisteredSW?: (swUrl: string, registration: ServiceWorkerRegistration | undefined) => void;
}) => (reloadPage?: boolean) => Promise<void>;

export interface PwaUpdateDependencies {
  register?: RegisterSWFn;
  loadInstallDismissed?: () => boolean;
  saveInstallDismissed?: (dismissed: boolean) => void;
}

function detectStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = navigator as Navigator & { standalone?: boolean };
  if (nav.standalone === true) return true;
  if (typeof window.matchMedia !== 'function') return false;
  try {
    return window.matchMedia('(display-mode: standalone)').matches;
  } catch {
    return false;
  }
}

export function createPwaUpdateController(deps: PwaUpdateDependencies = {}): PwaUpdateController {
  const readDismissed = deps.loadInstallDismissed ?? (() => loadInstallBannerDismissed());
  const writeDismissed =
    deps.saveInstallDismissed ?? ((dismissed: boolean) => saveInstallBannerDismissed(dismissed));

  let snapshot: PwaUpdateSnapshot = {
    updateAvailable: false,
    isOnline: typeof navigator === 'undefined' ? true : navigator.onLine !== false,
    canInstall: false,
    isStandalone: detectStandaloneMode(),
    installDismissed: readDismissed(),
  };
  let triggerUpdate: ((reloadPage?: boolean) => Promise<void>) | null = null;
  let deferredInstallPrompt: BeforeInstallPromptEvent | null = null;
  let swRegistration: ServiceWorkerRegistration | undefined;
  let destroyed = false;
  const listeners = new Set<() => void>();

  function patchSnapshot(partial: Partial<PwaUpdateSnapshot>): void {
    if (destroyed) return;
    const next = { ...snapshot, ...partial };
    const changed =
      next.updateAvailable !== snapshot.updateAvailable ||
      next.isOnline !== snapshot.isOnline ||
      next.canInstall !== snapshot.canInstall ||
      next.isStandalone !== snapshot.isStandalone ||
      next.installDismissed !== snapshot.installDismissed;
    if (!changed) return;
    snapshot = next;
    listeners.forEach((listener) => listener());
  }

  const handleOnline = (): void => patchSnapshot({ isOnline: true });
  const handleOffline = (): void => patchSnapshot({ isOnline: false });
  const handleBeforeInstallPrompt = (event: Event): void => {
    event.preventDefault();
    deferredInstallPrompt = event as BeforeInstallPromptEvent;
    patchSnapshot({ canInstall: true });
  };
  const handleAppInstalled = (): void => {
    deferredInstallPrompt = null;
    patchSnapshot({ canInstall: false, isStandalone: true });
  };

  if (typeof window !== 'undefined') {
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
  }

  const registerOptions = {
    immediate: true,
    onNeedRefresh: () => patchSnapshot({ updateAvailable: true }),
    onRegisteredSW: (_url: string, reg: ServiceWorkerRegistration | undefined) => {
      swRegistration = reg;
    },
  };

  if (deps.register) {
    triggerUpdate = deps.register(registerOptions);
  } else if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
    void import('virtual:pwa-register')
      .then(({ registerSW }) => {
        if (destroyed) return;
        triggerUpdate = registerSW(registerOptions);
      })
      .catch(() => {
        // Service worker registration is unavailable in dev/test environments.
      });
  }

  return {
    getSnapshot() {
      return snapshot;
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    async applyUpdate() {
      patchSnapshot({ updateAvailable: false });
      if (triggerUpdate) {
        await triggerUpdate(true);
      } else if (typeof window !== 'undefined') {
        window.location.reload();
      }
    },
    async checkForUpdate(): Promise<UpdateCheckResult> {
      if (snapshot.updateAvailable) return 'update-found';
      if (snapshot.isOnline === false) return 'offline';
      if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
        return 'unsupported';
      }
      try {
        const reg = swRegistration ?? (await navigator.serviceWorker.getRegistration());
        if (!reg) return 'unsupported';
        swRegistration = reg;
        await reg.update();
        if (reg.waiting || reg.installing) {
          patchSnapshot({ updateAvailable: true });
          return 'update-found';
        }
        return 'up-to-date';
      } catch {
        return 'unsupported';
      }
    },
    async forceReload(): Promise<void> {
      if (snapshot.updateAvailable && triggerUpdate) {
        patchSnapshot({ updateAvailable: false });
        await triggerUpdate(true);
        return;
      }
      try {
        if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
          const regs = await navigator.serviceWorker.getRegistrations();
          await Promise.all(regs.map((r) => r.unregister()));
        }
        if (typeof caches !== 'undefined') {
          const keys = await caches.keys();
          await Promise.all(keys.map((key) => caches.delete(key)));
        }
      } catch {
        // Proceed with standard reload even if cache/SW cleanup is restricted.
      }
      if (typeof window !== 'undefined') {
        window.location.reload();
      }
    },
    async promptInstall(): Promise<InstallPromptResult> {
      if (!deferredInstallPrompt) return 'unavailable';
      const promptEvent = deferredInstallPrompt;
      deferredInstallPrompt = null;
      patchSnapshot({ canInstall: false });
      try {
        await promptEvent.prompt();
        const { outcome } = await promptEvent.userChoice;
        if (outcome === 'accepted') {
          patchSnapshot({ isStandalone: true });
        }
        return outcome;
      } catch {
        return 'dismissed';
      }
    },
    dismissInstallBanner() {
      writeDismissed(true);
      patchSnapshot({ installDismissed: true });
    },
    dismiss() {
      patchSnapshot({ updateAvailable: false });
    },
    destroy() {
      destroyed = true;
      deferredInstallPrompt = null;
      if (typeof window !== 'undefined') {
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
        window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
        window.removeEventListener('appinstalled', handleAppInstalled);
      }
      listeners.clear();
    },
  };
}
