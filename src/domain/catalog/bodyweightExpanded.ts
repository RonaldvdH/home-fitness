/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-sphinx-pushup',
    name: 'Sphinx Pushups',
    muscleGroup: 'Triceps • Shoulders • Core',
    muscleGroups: ['upper'],
    durations: [15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight • Floor' },
    animationType: 'sphinx-pushup',
    active: true,
    steps: [
      'Begin in a forearm plank with elbows stacked under shoulders and palms planted flat ahead.',
      'Drive through both palms to lift your elbows off the mat until your arms straighten.',
      'Lower both elbows back toward the mat with control while keeping your core braced and hips still.',
    ],
    tip: 'Keep elbows tucked shoulder-width apart rather than flaring outward to maximize tricep engagement.',
  },
];
