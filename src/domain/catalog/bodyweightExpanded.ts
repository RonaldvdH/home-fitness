/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-single-leg-bridge',
    name: 'Shoulder Bridge Leg Raises',
    muscleGroup: 'Glutes • Hamstrings • Stability',
    muscleGroups: ['lower', 'abs'],
    durations: [10, 15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength', 'pilates'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight • Floor' },
    animationType: 'single-leg-bridge',
    active: true,
    steps: [
      'Lie on your back with knees bent, feet hip-width apart, and arms relaxed along your sides.',
      'Press through one heel to lift your hips into a strong shoulder bridge while extending the opposite leg.',
      'Lower your hips and leg together with control, keeping your pelvis level throughout the movement.',
    ],
    tip: 'Squeeze the working glute at the top and avoid letting the unsupported hip drop toward the mat.',
  },
];
