/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-bicycle-crunch',
    name: 'Bicycle Crunches',
    muscleGroup: 'Obliques • Upper & Lower Abs',
    muscleGroups: ['abs'],
    durations: [10, 15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength', 'pilates'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight • Floor' },
    animationType: 'bicycle-crunch',
    active: true,
    steps: [
      'Lie on your back with lower back pressed to the mat, fingertips behind your ears, and legs lifted.',
      'Rotate one shoulder toward the opposite tucked knee while extending your other leg smoothly forward.',
      'Switch sides in a controlled pedaling rhythm while keeping your elbows wide and chest open.',
    ],
    tip: 'Rotate through your ribcage and obliques instead of pulling your neck forward with your hands.',
  },
];
