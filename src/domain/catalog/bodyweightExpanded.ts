/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-archer-pushup',
    name: 'Archer Pushups',
    muscleGroup: 'Unilateral Chest • Shoulders',
    muscleGroups: ['upper'],
    durations: [15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight • Floor' },
    animationType: 'archer-pushup',
    active: true,
    steps: [
      'Start in a high plank with hands set wider than shoulder-width and fingers turned slightly outward.',
      'Shift your chest toward one hand while bending that elbow, keeping the opposite arm straight for assistance.',
      'Press powerfully back to center while maintaining a rigid, braced plank line from head to heels.',
    ],
    tip: 'Keep your hips square to the floor as you shift laterally so the working chest and shoulder carry the load.',
  },
];
