/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-bw-calf-raise',
    name: 'Bodyweight Calf Raises',
    muscleGroup: 'Calves • Ankle Stability',
    muscleGroups: ['lower'],
    durations: [10, 15, 20],
    requiredEquipment: [],
    styles: ['strength'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight' },
    animationType: 'calf-raise',
    active: true,
    steps: [
      'Stand tall with feet hip-width apart, knees straight, and core lightly braced for balance.',
      'Press smoothly through the balls of both feet to lift your heels as high as possible.',
      'Pause briefly at peak contraction, then lower both heels back to the floor with slow control.',
    ],
    tip: 'Keep your weight centered over the big and second toes rather than rolling outward onto your ankles.',
  },
];
