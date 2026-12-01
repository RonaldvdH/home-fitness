import { describe, expect, it } from 'vitest';
import { createDefaultAppData } from '../src/domain/defaults';
import type { AppDataV4 } from '../src/domain/schema';
import {
  clearAppStorage,
  createLocalStorageAdapter,
  SESSION_CHECKPOINT_KEY,
  type SessionCheckpoint,
  type StorageAdapter,
} from '../src/services/storage';
import { CHECKPOINT_TTL_MS } from '../src/state/sessionCheckpoint';
import { createWorkoutStore } from '../src/state/workoutStore';

function createMemoryStorageWithCheckpoint(
  initial?: AppDataV4,
  initialCheckpoint: SessionCheckpoint | null = null,
): { adapter: StorageAdapter; getCheckpoint: () => SessionCheckpoint | null } {
  let stored = initial ?? createDefaultAppData('2026-01-01T00:00:00.000Z');
  let checkpoint: SessionCheckpoint | null = initialCheckpoint;
  return {
    getCheckpoint: () => checkpoint,
    adapter: {
      load: () => structuredClone(stored),
      save: (next) => {
        stored = structuredClone(next);
        return true;
      },
      loadCheckpoint: () => (checkpoint ? { ...checkpoint } : null),
      saveCheckpoint: (next) => {
        checkpoint = next ? { ...next } : null;
      },
    },
  };
}

describe('Phase 7 PR A — session reliability, checkpoint recovery & undo toasts', () => {
  it('persists and clears ephemeral checkpoints via createLocalStorageAdapter without polluting AppDataV4', () => {
    const map = new Map<string, string>();
    const fakeStorage = {
      getItem: (k: string) => map.get(k) ?? null,
      setItem: (k: string, v: string) => {
        map.set(k, v);
      },
      removeItem: (k: string) => {
        map.delete(k);
      },
    };

    const adapter = createLocalStorageAdapter(fakeStorage);
    const cp: SessionCheckpoint = {
      routineId: 'routine-dumbbell-upper',
      stepIndex: 4,
      remainingMs: 22_000,
      updatedAt: 1_700_000_000_000,
    };

    adapter.saveCheckpoint?.(cp);
    expect(map.has(SESSION_CHECKPOINT_KEY)).toBe(true);
    expect(adapter.loadCheckpoint?.()).toEqual(cp);

    clearAppStorage(fakeStorage);
    expect(adapter.loadCheckpoint?.()).toBeNull();
  });

  it('restores a recent (<2h) mid-workout checkpoint paused at exact step and supports Start Fresh', () => {
    const nowMs = 1_700_000_000_000;
    const baseData = createDefaultAppData('2026-01-01T00:00:00.000Z');
    const { adapter, getCheckpoint } = createMemoryStorageWithCheckpoint(baseData, {
      routineId: baseData.activeRoutineId,
      stepIndex: 4,
      remainingMs: 25_000,
      updatedAt: nowMs - 60_000,
    });

    const store = createWorkoutStore({ storage: adapter, now: () => nowMs });
    const state = store.getState();

    expect(state.timer.status).toBe('paused');
    expect(state.timer.currentIndex).toBe(4);
    expect(state.timer.remainingSec).toBe(25);

    const resumeToast = state.toasts.find((t) => t.message.includes('Resumed where you left off'));
    expect(resumeToast?.action?.label).toBe('Start Fresh');

    // Triggering Start Fresh resets cleanly to step 0 and clears the persisted checkpoint
    resumeToast?.action?.onClick();
    expect(store.getState().timer.status).toBe('idle');
    expect(store.getState().timer.currentIndex).toBe(0);
    expect(getCheckpoint()).toBeNull();

    store.destroy();
  });

  it('ignores and clears stale checkpoints older than 2 hours', () => {
    const nowMs = 1_700_000_000_000;
    const baseData = createDefaultAppData('2026-01-01T00:00:00.000Z');
    const { adapter, getCheckpoint } = createMemoryStorageWithCheckpoint(baseData, {
      routineId: baseData.activeRoutineId,
      stepIndex: 4,
      remainingMs: 18_000,
      updatedAt: nowMs - CHECKPOINT_TTL_MS - 10_000,
    });

    const store = createWorkoutStore({ storage: adapter, now: () => nowMs });
    expect(store.getState().timer.status).toBe('idle');
    expect(store.getState().timer.currentIndex).toBe(0);
    expect(getCheckpoint()).toBeNull();

    store.destroy();
  });

  it('offers a 6s Undo toast on Delete Exercise that restores the exercise in its exact original slot', () => {
    const { adapter } = createMemoryStorageWithCheckpoint();
    const store = createWorkoutStore({ storage: adapter });

    const originalIds = store.getState().activeRoutine.exercises.map((e) => e.id);
    const secondEx = store.getState().activeRoutine.exercises[1]!;

    store.deleteExercise(secondEx.id);
    expect(store.getState().activeRoutine.exercises.map((e) => e.id)).not.toContain(secondEx.id);

    const undoToast = store.getState().toasts.find((t) => t.action?.label === 'Undo');
    expect(undoToast).toBeDefined();
    expect(undoToast?.message).toContain(secondEx.name);

    undoToast?.action?.onClick();
    expect(store.getState().activeRoutine.exercises.map((e) => e.id)).toEqual(originalIds);

    store.destroy();
  });

  it('offers a 6s Undo toast on mid-workout Reset and restores step + time without offering Undo from idle step 0', () => {
    const { adapter, getCheckpoint } = createMemoryStorageWithCheckpoint();
    const store = createWorkoutStore({ storage: adapter });

    // Resetting from idle step 0 should NOT show a Reset Undo toast
    store.reset();
    expect(store.getState().toasts.some((t) => t.message === 'Workout reset.')).toBe(false);

    // Step forward to step 4 (first WORK step) -> checkpoint persisted
    store.stepForward();
    store.stepForward();
    store.stepForward();
    expect(store.getState().timer.currentIndex).toBe(3);
    expect(getCheckpoint()?.stepIndex).toBe(3);

    // Reset mid-workout -> timer goes to 0, checkpoint cleared, Undo toast appears
    store.reset();
    expect(store.getState().timer.currentIndex).toBe(0);
    expect(getCheckpoint()).toBeNull();

    const undoToast = store
      .getState()
      .toasts.find((t) => t.message === 'Workout reset.' && t.action?.label === 'Undo');
    expect(undoToast).toBeDefined();

    // Clicking Undo restores step 3 paused and re-persists checkpoint
    undoToast?.action?.onClick();
    expect(store.getState().timer.currentIndex).toBe(3);
    expect(store.getState().timer.status).toBe('paused');
    expect(getCheckpoint()?.stepIndex).toBe(3);

    store.destroy();
  });
});
