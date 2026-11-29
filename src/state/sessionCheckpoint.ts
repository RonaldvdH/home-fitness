/**
 * Ephemeral mid-workout checkpoint controller & pure helpers (2-hour TTL).
 * Keeps session recovery rules deterministic and separate from AppDataV4 backups.
 */

import type { TimelineStep } from '../domain/schema';
import type { TimerSnapshot, WorkoutTimerController } from '../engine/timer';
import type { SessionCheckpoint, StorageAdapter } from '../services/storage';
import type { ToastQueue } from './toastQueue';

export const CHECKPOINT_TTL_MS = 2 * 60 * 60 * 1000;
export const UNDO_TOAST_DURATION_MS = 6000;
export const RESET_UNDO_MIN_ELAPSED_MS = 5000;

export function shouldPersistCheckpoint(
  snapshot: TimerSnapshot,
  timeline: readonly TimelineStep[],
): boolean {
  if (timeline.length === 0 || snapshot.status === 'completed') return false;
  if (snapshot.currentIndex > 0) return true;
  const firstDurationMs = (timeline[0]?.duration ?? 0) * 1000;
  return firstDurationMs - snapshot.remainingMs >= 1000;
}

export function buildSessionCheckpoint(
  routineId: string,
  snapshot: TimerSnapshot,
  timeline: readonly TimelineStep[],
  nowMs: number,
): SessionCheckpoint | null {
  if (!shouldPersistCheckpoint(snapshot, timeline)) return null;
  return {
    routineId,
    stepIndex: snapshot.currentIndex,
    remainingMs: snapshot.remainingMs,
    updatedAt: nowMs,
  };
}

export function isValidSessionCheckpoint(
  checkpoint: SessionCheckpoint | null | undefined,
  routineId: string,
  timeline: readonly TimelineStep[],
  nowMs: number,
): checkpoint is SessionCheckpoint {
  if (!checkpoint || timeline.length === 0) return false;
  if (checkpoint.routineId !== routineId) return false;
  if (nowMs - checkpoint.updatedAt > CHECKPOINT_TTL_MS || nowMs - checkpoint.updatedAt < -60_000) {
    return false;
  }
  if (checkpoint.stepIndex < 0 || checkpoint.stepIndex >= timeline.length) return false;
  const stepDurationMs = (timeline[checkpoint.stepIndex]?.duration ?? 0) * 1000;
  if (checkpoint.remainingMs <= 0 || checkpoint.remainingMs > stepDurationMs) return false;
  if (checkpoint.stepIndex === 0 && stepDurationMs - checkpoint.remainingMs < 1000) return false;
  return true;
}

export function shouldOfferResetUndo(
  snapshot: TimerSnapshot,
  timeline: readonly TimelineStep[],
): boolean {
  if (timeline.length === 0 || snapshot.status === 'completed') return false;
  if (snapshot.currentIndex > 0) return true;
  const stepDurationMs = (timeline[0]?.duration ?? 0) * 1000;
  return stepDurationMs - snapshot.remainingMs >= RESET_UNDO_MIN_ELAPSED_MS;
}

export interface SessionCheckpointController {
  persist: () => void;
  clear: () => void;
  restoreOnBoot: (onStartFresh: () => void) => void;
  offerResetUndo: (prev: TimerSnapshot) => void;
  offerDeleteUndo: (exerciseName: string, onUndo: () => void) => void;
  bindVisibility: (onResumeRunning: () => void) => () => void;
}

export function createSessionCheckpointController(deps: {
  storage: StorageAdapter;
  timer: WorkoutTimerController;
  toastQueue: ToastQueue;
  getRoutineId: () => string;
  getTimeline: () => readonly TimelineStep[];
  now: () => number;
}): SessionCheckpointController {
  const { storage, timer, toastQueue, getRoutineId, getTimeline, now } = deps;

  const persist = (): void => {
    storage.saveCheckpoint?.(
      buildSessionCheckpoint(getRoutineId(), timer.getSnapshot(), getTimeline(), now()),
    );
  };

  const clear = (): void => {
    storage.saveCheckpoint?.(null);
  };

  return {
    persist,
    clear,
    restoreOnBoot(onStartFresh) {
      const saved = storage.loadCheckpoint?.() ?? null;
      if (isValidSessionCheckpoint(saved, getRoutineId(), getTimeline(), now())) {
        timer.restore(saved.stepIndex, saved.remainingMs);
        toastQueue.push('Resumed where you left off.', 'info', {
          durationMs: UNDO_TOAST_DURATION_MS,
          action: { label: 'Start Fresh', onClick: onStartFresh },
        });
      } else if (saved !== null) {
        clear();
      }
    },
    offerResetUndo(prev) {
      if (!shouldOfferResetUndo(prev, getTimeline())) return;
      toastQueue.push('Workout reset.', 'info', {
        durationMs: UNDO_TOAST_DURATION_MS,
        action: {
          label: 'Undo',
          onClick: () => {
            timer.restore(prev.currentIndex, prev.remainingMs);
            persist();
          },
        },
      });
    },
    offerDeleteUndo(exerciseName, onUndo) {
      toastQueue.push(`Removed "${exerciseName}".`, 'info', {
        durationMs: UNDO_TOAST_DURATION_MS,
        action: { label: 'Undo', onClick: onUndo },
      });
    },
    bindVisibility(onResumeRunning) {
      if (typeof document === 'undefined') return () => {};
      const onVisibility = (): void => {
        const status = timer.getSnapshot().status;
        if (status === 'running') {
          timer.sync();
          if (document.hidden) persist();
          else onResumeRunning();
        } else if (status === 'paused' && document.hidden) {
          persist();
        }
      };
      document.addEventListener('visibilitychange', onVisibility);
      return () => document.removeEventListener('visibilitychange', onVisibility);
    },
  };
}
