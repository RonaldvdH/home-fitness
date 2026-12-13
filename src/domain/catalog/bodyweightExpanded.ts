/**
 * Expanded Bodyweight & Floor / Mat Exercise Catalog (Roadmap Section 2).
 * Pure domain module with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-pike-pushup',
    name: 'Pike Pushups',
    muscleGroup: 'Shoulders • Triceps',
    muscleGroups: ['upper'],
    durations: [10, 15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength'],
    equipment: {
      kind: 'bodyweight',
      label: 'Bodyweight • Floor / Mat',
    },
    animationType: 'pike-pushup',
    active: true,
    steps: [
      'Start in an inverted-V pike position with hips lifted high, legs mostly straight, and hands planted shoulder-width apart.',
      'Shift your weight forward onto your hands and bend your elbows slightly back to lower the crown of your head smoothly toward the floor ahead of your fingertips.',
      'Press forcefully through your shoulders and triceps back up into the high pike position with arms fully locked out.',
    ],
    tip: 'Aim the top of your head slightly in front of your hands to form a stable tripod and keep the load on your deltoids.',
  },
];
