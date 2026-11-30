/**
 * Lazy-loads the exercise catalog & preset generator to start a planned weekday workout
 * without pulling the catalog into the initial entry bundle.
 */

import type { PlannedDay } from '../domain/schema';
import type { WorkoutStore } from './types';

export function launchPlannedDay(store: WorkoutStore, day: PlannedDay): void {
  void import('../domain/presets').then(({ generateWorkoutPreset }) => {
    const state = store.getState();
    const preset = generateWorkoutPreset({
      durationMin: day.durationMin,
      target: day.focus,
      style: day.style,
      currentSettings: state.activeRoutine.settings,
      space: state.activeSpace,
      userExercises: state.activeRoutine.exercises,
    });
    store.applyWorkoutPreset(preset, { autoStart: true });
  });
}
