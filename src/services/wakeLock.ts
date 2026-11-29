/**
 * Screen Wake Lock controller to keep mobile/tablet displays awake during active workouts.
 * Gracefully degrades to a no-op on browsers without Wake Lock support.
 */

export interface WakeLockController {
  acquire: () => Promise<void>;
  release: () => Promise<void>;
  handleVisibilityChange: (isWorkoutRunning: boolean) => void;
  isSupported: () => boolean;
  isActive?: () => boolean;
  subscribe?: (listener: () => void) => () => void;
}

function isWakeLockSupported(): boolean {
  return typeof navigator !== 'undefined' && 'wakeLock' in navigator;
}

export function createWakeLockController(): WakeLockController {
  let sentinel: WakeLockSentinel | null = null;
  const listeners = new Set<() => void>();

  function notify(): void {
    listeners.forEach((listener) => listener());
  }

  async function acquire(): Promise<void> {
    if (!isWakeLockSupported() || sentinel !== null) return;
    try {
      sentinel = await navigator.wakeLock.request('screen');
      notify();
      sentinel.addEventListener('release', () => {
        sentinel = null;
        notify();
      });
    } catch {
      sentinel = null;
    }
  }

  async function release(): Promise<void> {
    if (!sentinel) return;
    const current = sentinel;
    sentinel = null;
    notify();
    try {
      await current.release();
    } catch {
      // Ignore release errors when browser already released the lock.
    }
  }

  function handleVisibilityChange(isWorkoutRunning: boolean): void {
    if (typeof document === 'undefined') return;
    if (document.visibilityState === 'visible' && isWorkoutRunning) {
      void acquire();
    }
  }

  return {
    acquire,
    release,
    handleVisibilityChange,
    isSupported: isWakeLockSupported,
    isActive: () => sentinel !== null,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}
