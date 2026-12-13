/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-jackknife',
    name: 'Jackknives (V-Ups)',
    muscleGroup: 'Upper & Lower Abs • Coordination',
    muscleGroups: ['abs'],
    durations: [10, 15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight • Floor' },
    animationType: 'jackknife',
    active: true,
    steps: [
      'Lie long on the mat with arms extended overhead, legs straight, and lower back braced.',
      'Simultaneously lift your straight legs and torso into a V-shape while reaching your hands toward your shins.',
      'Lower arms, torso, and legs back to the extended hollow hover with smooth abdominal control.',
    ],
    tip: 'Exhale as you fold into the V and avoid letting your lower back arch as your legs lower.',
  },
];
