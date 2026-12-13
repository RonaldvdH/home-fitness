/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-squat-jump',
    name: 'Squat Jumps',
    muscleGroup: 'Explosive Quads • Glutes • Calves',
    muscleGroups: ['lower'],
    durations: [10, 15, 20],
    requiredEquipment: [],
    styles: ['strength'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight' },
    animationType: 'squat-jump',
    active: true,
    steps: [
      'Stand shoulder-width apart and drop into a strong athletic squat while swinging your arms back.',
      'Drive powerfully through your midfoot and swing both arms upward into full triple extension.',
      'Absorb the landing softly through bent knees straight into the next loaded squat.',
    ],
    tip: 'Land quietly toe-to-heel with knees tracking over your middle toes to protect your joints.',
  },
];
