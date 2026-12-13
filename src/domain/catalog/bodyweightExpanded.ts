/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-situp',
    name: 'Situps',
    muscleGroup: 'Full Rectus Abdominis • Hip Flexors',
    muscleGroups: ['abs'],
    durations: [10, 15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight • Floor' },
    animationType: 'situp',
    active: true,
    steps: [
      'Lie back on the mat with knees bent, feet planted hip-width apart, and arms reaching forward.',
      'Exhale as you curl your spine smoothly off the mat all the way up to a tall seated position.',
      'Lower back down vertebra by vertebra with full abdominal control instead of dropping rapidly.',
    ],
    tip: 'Keep both feet anchored to the mat and lead with your ribs rather than jerking your neck.',
  },
];
