/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-mountain-climber',
    name: 'Climbers / Mountain Climbers',
    muscleGroup: 'Core • Hip Flexors • Cardio',
    muscleGroups: ['abs', 'lower'],
    durations: [10, 15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight • Floor' },
    animationType: 'mountain-climber',
    active: true,
    steps: [
      'Start in a strong high plank with shoulders stacked directly above your wrists and core tight.',
      'Drive one knee briskly forward toward your chest while keeping your hips low and level.',
      'Extend the leg back to plank and repeat with crisp, controlled cardio rhythm.',
    ],
    tip: 'Press firmly through the floor to keep your shoulders stable and avoid piking your hips upward.',
  },
];
