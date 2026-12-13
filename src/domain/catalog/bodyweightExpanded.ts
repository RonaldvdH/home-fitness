/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-high-knees',
    name: 'High Knees',
    muscleGroup: 'Cardio • Hip Flexors • Calves',
    muscleGroups: ['lower', 'abs'],
    durations: [10, 15, 20],
    requiredEquipment: [],
    styles: ['strength'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight' },
    animationType: 'high-knees',
    active: true,
    steps: [
      'Stand tall with core braced, chest proud, and elbows bent at ninety degrees by your ribs.',
      'Drive one knee briskly up to hip height while pumping the opposite arm forward.',
      'Return the foot lightly to the floor and immediately repeat with rhythmic cardio tempo.',
    ],
    tip: 'Stay tall through your torso instead of leaning back as you drive the knee above hip level.',
  },
];
