/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-jumping-jacks',
    name: 'Jumping Jacks',
    muscleGroup: 'Cardio • Calves • Shoulders',
    muscleGroups: ['lower', 'upper'],
    durations: [10, 15, 20],
    requiredEquipment: [],
    styles: ['strength', 'mobility'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight' },
    animationType: 'jumping-jacks',
    active: true,
    steps: [
      'Stand tall with feet together, knees soft, and arms relaxed along your sides.',
      'Hop your feet out wide while sweeping both arms smoothly in a wide arc overhead.',
      'Spring your feet back together as you lower your arms with control to your sides.',
    ],
    tip: 'Land lightly on the balls of your feet with soft knees to keep the rhythm brisk and joint-friendly.',
  },
];
