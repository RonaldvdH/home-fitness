/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-bw-side-lunge',
    name: 'Side Lunges',
    muscleGroup: 'Adductors • Glutes • Hip Mobility',
    muscleGroups: ['lower'],
    durations: [10, 15, 20],
    requiredEquipment: [],
    styles: ['strength', 'mobility'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight' },
    animationType: 'side-lunge',
    active: true,
    steps: [
      'Stand tall in a wide stance with both feet pointing forward and core engaged.',
      'Shift your hips back and over one heel while bending that knee and keeping the opposite leg straight.',
      'Drive strongly through the bent-leg foot to return upright to center with control.',
    ],
    tip: 'Keep both feet flat on the floor and hinge your hips backward so your chest stays proud.',
  },
];
