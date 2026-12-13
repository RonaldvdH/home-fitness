/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-split-lunge',
    name: 'Split Lunges (Jump Lunges)',
    muscleGroup: 'Explosive Quads • Glutes',
    muscleGroups: ['lower'],
    durations: [15, 20],
    requiredEquipment: [],
    styles: ['strength'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight' },
    animationType: 'split-lunge',
    active: true,
    steps: [
      'Drop into an athletic split lunge with both knees bent near ninety degrees and torso tall.',
      'Drive explosively through your front midfoot while pumping your opposite arm upward.',
      'Absorb the landing softly through bent knees and maintain balance before the next explosive drive.',
    ],
    tip: 'Keep your chest upright and use your arms rhythmically to stabilize every landing.',
  },
];
