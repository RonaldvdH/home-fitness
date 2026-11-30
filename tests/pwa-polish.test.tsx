import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/preact';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../src/components/App';
import { createDefaultAppData } from '../src/domain/defaults';
import type { AppDataV4 } from '../src/domain/schema';
import {
  createPwaUpdateController,
  type BeforeInstallPromptEvent,
  type PwaUpdateController,
  type PwaUpdateSnapshot,
} from '../src/services/pwa';
import type { StorageAdapter } from '../src/services/storage';
import type { WakeLockController } from '../src/services/wakeLock';
import { createWorkoutStore } from '../src/state/workoutStore';

function createMemoryStorage(initial?: AppDataV4): StorageAdapter {
  let stored = initial ?? createDefaultAppData('2026-01-01T00:00:00.000Z');
  return {
    load: () => structuredClone(stored),
    save: (next) => {
      stored = structuredClone(next);
      return true;
    },
  };
}

function createFakePwa(initial: PwaUpdateSnapshot): {
  controller: PwaUpdateController;
  patch: (next: Partial<PwaUpdateSnapshot>) => void;
  promptSpy: ReturnType<typeof vi.fn>;
} {
  let snap: PwaUpdateSnapshot = { ...initial };
  const listeners = new Set<() => void>();
  const promptSpy = vi.fn().mockResolvedValue('accepted' as const);
  const emit = () => listeners.forEach((l) => l());

  return {
    promptSpy,
    patch(next) {
      snap = { ...snap, ...next };
      emit();
    },
    controller: {
      getSnapshot: () => snap,
      subscribe(listener) {
        listeners.add(listener);
        return () => listeners.delete(listener);
      },
      applyUpdate: async () => {},
      checkForUpdate: async () => 'up-to-date',
      forceReload: async () => {},
      promptInstall: async () => {
        const result = (await promptSpy()) as 'accepted' | 'dismissed' | 'unavailable';
        snap = { ...snap, canInstall: false, isStandalone: result === 'accepted' };
        emit();
        return result;
      },
      dismissInstallBanner: () => {
        snap = { ...snap, installDismissed: true };
        emit();
      },
      dismiss: () => {},
      destroy: () => listeners.clear(),
    },
  };
}

afterEach(() => {
  cleanup();
});

describe('Phase 7 PR B — Mobile/PWA status, Wake Lock indicator & Install UX', () => {
  it('tracks online/offline events, beforeinstallprompt capture, and persistent banner dismissal in createPwaUpdateController', async () => {
    let persistedDismissed = false;
    const pwa = createPwaUpdateController({
      register: () => async () => {},
      loadInstallDismissed: () => persistedDismissed,
      saveInstallDismissed: (v) => {
        persistedDismissed = v;
      },
    });

    expect(pwa.getSnapshot().canInstall).toBe(false);

    // Offline / online transitions update snapshot reactively
    window.dispatchEvent(new Event('offline'));
    expect(pwa.getSnapshot().isOnline).toBe(false);
    window.dispatchEvent(new Event('online'));
    expect(pwa.getSnapshot().isOnline).toBe(true);

    // Capturing beforeinstallprompt enables canInstall and calls preventDefault()
    const promptMock = vi.fn().mockResolvedValue(undefined);
    const installEvt = new Event('beforeinstallprompt', {
      cancelable: true,
    }) as BeforeInstallPromptEvent;
    installEvt.prompt = promptMock;
    installEvt.userChoice = Promise.resolve({ outcome: 'accepted' });

    window.dispatchEvent(installEvt);
    expect(installEvt.defaultPrevented).toBe(true);
    expect(pwa.getSnapshot().canInstall).toBe(true);

    // Dismissing banner persists preference
    pwa.dismissInstallBanner?.();
    expect(persistedDismissed).toBe(true);
    expect(pwa.getSnapshot().installDismissed).toBe(true);

    // Triggering promptInstall invokes native prompt and marks standalone on acceptance
    const outcome = await pwa.promptInstall?.();
    expect(promptMock).toHaveBeenCalledTimes(1);
    expect(outcome).toBe('accepted');
    expect(pwa.getSnapshot().canInstall).toBe(false);
    expect(pwa.getSnapshot().isStandalone).toBe(true);

    pwa.destroy();
  });

  it('displays live Offline Mode pill, Screen Awake badge while running, and style-aware subtitle in HeaderBar', async () => {
    let lockActive = false;
    const lockListeners = new Set<() => void>();
    const fakeWakeLock: WakeLockController = {
      acquire: async () => {
        lockActive = true;
        lockListeners.forEach((l) => l());
      },
      release: async () => {
        lockActive = false;
        lockListeners.forEach((l) => l());
      },
      handleVisibilityChange: () => {},
      isSupported: () => true,
      isActive: () => lockActive,
      subscribe: (listener) => {
        lockListeners.add(listener);
        return () => lockListeners.delete(listener);
      },
    };

    const data = createDefaultAppData('2026-01-01T00:00:00.000Z');
    data.preferredStyle = 'pilates';
    const store = createWorkoutStore({
      storage: createMemoryStorage(data),
      wakeLock: fakeWakeLock,
    });
    const fakePwa = createFakePwa({
      updateAvailable: false,
      isOnline: false,
      canInstall: false,
      isStandalone: false,
      installDismissed: false,
    });

    render(<App store={store} pwa={fakePwa.controller} />);

    // Live Offline Mode pill & Pilates subtitle
    const pill = screen.getByTestId('network-status-pill');
    expect(pill.getAttribute('data-online')).toBe('false');
    expect(pill.textContent).toContain('Offline Mode');
    expect(screen.getByTestId('header-style-subtitle').textContent).toContain('Pilates');

    // Awake badge appears only while running with active Wake Lock
    expect(screen.queryByTestId('wake-lock-badge')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    expect(screen.getByTestId('wake-lock-badge').textContent).toContain('Awake');

    // Pausing releases Wake Lock and hides Awake badge
    fireEvent.click(screen.getByRole('button', { name: 'Pause' }));
    expect(screen.queryByTestId('wake-lock-badge')).toBeNull();

    // Switching back online updates pill to Offline Ready
    fakePwa.patch({ isOnline: true });
    await waitFor(() => {
      expect(screen.getByTestId('network-status-pill').getAttribute('data-online')).toBe('true');
    });

    store.destroy();
  });

  it('shows dismissible mobile install banner and Settings -> Data & Backup Install App button when installable', async () => {
    const store = createWorkoutStore({ storage: createMemoryStorage() });
    const fakePwa = createFakePwa({
      updateAvailable: false,
      isOnline: true,
      canInstall: true,
      isStandalone: false,
      installDismissed: false,
    });

    render(<App store={store} pwa={fakePwa.controller} />);

    // Compact install banner is visible and dismissible
    expect(screen.getByTestId('pwa-install-banner')).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Dismiss install banner'));
    await waitFor(() => {
      expect(screen.queryByTestId('pwa-install-banner')).toBeNull();
    });

    // Even after dismissing the banner, Install App remains available in Settings -> Data & Backup
    fireEvent.click(screen.getByLabelText('Open settings'));
    const dataTab = await screen.findByRole('tab', { name: /Data & Backup/i }, { timeout: 5000 });
    fireEvent.click(dataTab);

    const installBtn = await screen.findByTestId('settings-install-app-btn');
    fireEvent.click(installBtn);

    await waitFor(() => {
      expect(fakePwa.promptSpy).toHaveBeenCalledTimes(1);
    });
    expect(screen.queryByTestId('settings-install-app-btn')).toBeNull();

    store.destroy();
  });

  it('shows inline Checking... state, status message, and elevated toast when tapping Check for Update', async () => {
    // Offline controller returns explicit 'offline' result
    const offlinePwa = createPwaUpdateController({ register: () => async () => {} });
    window.dispatchEvent(new Event('offline'));
    expect(await offlinePwa.checkForUpdate()).toBe('offline');
    offlinePwa.destroy();

    const store = createWorkoutStore({ storage: createMemoryStorage() });
    let resolveCheck!: (result: 'up-to-date') => void;
    const pendingCheck = new Promise<'up-to-date'>((resolve) => {
      resolveCheck = resolve;
    });
    const fakePwa = createFakePwa({
      updateAvailable: false,
      isOnline: true,
      canInstall: false,
      isStandalone: false,
      installDismissed: false,
    });
    fakePwa.controller.checkForUpdate = () => pendingCheck;

    render(<App store={store} pwa={fakePwa.controller} />);

    // ToastHost must sit above Base UI Dialog portals (z-50)
    const toastSection = screen.getByLabelText('Notifications');
    expect(toastSection.className).toContain('z-[60]');

    fireEvent.click(screen.getByLabelText('Open settings'));
    const dataTab = await screen.findByRole('tab', { name: /Data & Backup/i }, { timeout: 5000 });
    fireEvent.click(dataTab);

    const checkBtn = await screen.findByRole('button', { name: 'Check for Update' });
    fireEvent.click(checkBtn);

    // Button immediately shows Checking... while awaiting SW update check
    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Checking...' })).toBeTruthy();
    });

    resolveCheck('up-to-date');

    // Inline status message appears directly inside Settings -> Data & Backup
    const status = await screen.findByTestId('update-check-status');
    expect(status.textContent).toContain('You are already on the latest version.');

    store.destroy();
  });
});
