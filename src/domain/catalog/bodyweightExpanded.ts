/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-cossack-squat',
    name: 'Cossack Squats',
    muscleGroup: 'Adductors • Glutes • Deep Mobility',
    muscleGroups: ['lower'],
    durations: [15, 20],
    requiredEquipment: [],
    styles: ['strength', 'mobility'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight' },
    animationType: 'cossack-squat',
    active: true,
    steps: [
      'Take an extra-wide stance with toes angled slightly outward and arms ready in front for balance.',
      'Sink your hips deep over one heel while reaching both arms forward and keeping the opposite leg straight.',
      'Drive powerfully through your planted heel to rise smoothly back to the wide starting stance.',
    ],
    tip: 'Keep the working heel flat on the floor and stay tall through your chest at the bottom of the squat.',
  },
];
