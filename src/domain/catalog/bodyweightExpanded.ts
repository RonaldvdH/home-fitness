/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-inchworm',
    name: 'Inchworm Pushups',
    muscleGroup: 'Chest • Core • Hamstring Mobility',
    muscleGroups: ['upper', 'abs'],
    durations: [10, 15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength', 'mobility'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight • Floor' },
    animationType: 'inchworm',
    active: true,
    steps: [
      'Hinge at the hips with soft knees and place both palms flat on the mat near your feet.',
      'Walk your hands forward smoothly into a strong high plank and lower into a controlled push-up.',
      'Press back up and walk your hands back toward your feet while lifting your hips into a hamstring stretch.',
    ],
    tip: 'Keep your core braced as you walk out so your hips stay level rather than sagging into the plank.',
  },
];
