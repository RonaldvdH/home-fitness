/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-pistol-squat',
    name: 'Pistol Squats (Assisted/Full)',
    muscleGroup: 'Unilateral Quads • Glutes • Balance',
    muscleGroups: ['lower'],
    durations: [15, 20],
    requiredEquipment: [],
    styles: ['strength'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight' },
    animationType: 'pistol-squat',
    active: true,
    steps: [
      'Balance on one flat foot with arms extended forward and the opposite leg lifted straight ahead.',
      'Sit your hips back and lower smoothly on the standing leg while keeping the free heel off the floor.',
      'Drive through your entire planted foot to stand tall again without losing hip alignment.',
    ],
    tip: 'Reach both arms forward and brace your core tightly to counterbalance your weight over the standing midfoot.',
  },
];
