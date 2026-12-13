/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-flutter-kicks',
    name: 'Flutter Kicks',
    muscleGroup: 'Lower Abs • Hip Flexors',
    muscleGroups: ['abs'],
    durations: [10, 15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength', 'pilates'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight • Floor' },
    animationType: 'flutter-kicks',
    active: true,
    steps: [
      'Lie flat on your back with palms resting beside your hips and lower back pressed into the mat.',
      'Lift both straight legs slightly off the floor with toes pointed and core braced.',
      'Alternate crisp, controlled scissor kicks up and down without letting your heels touch the mat.',
    ],
    tip: 'Keep your lower back glued to the mat; raise your leg range slightly higher if your spine starts to arch.',
  },
];
