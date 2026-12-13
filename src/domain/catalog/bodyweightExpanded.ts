/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-bw-forward-lunge',
    name: 'Forward Lunges',
    muscleGroup: 'Quads • Glutes • Hamstrings',
    muscleGroups: ['lower'],
    durations: [10, 15, 20],
    requiredEquipment: [],
    styles: ['strength'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight' },
    animationType: 'forward-lunge',
    active: true,
    steps: [
      'Stand tall with feet hip-width apart, chest lifted, and core braced.',
      'Step one foot forward and lower both knees toward ninety degrees while keeping your front shin vertical.',
      'Drive strongly through your front heel and midfoot to press back up with control.',
    ],
    tip: 'Keep your torso upright and front knee aligned over your middle toes rather than collapsing inward.',
  },
];
