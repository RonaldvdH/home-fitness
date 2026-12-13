/**
 * Expanded Bodyweight & Floor / Mat exercises from the Exercise Catalog Roadmap.
 * Pure domain data with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-bear-crawl',
    name: 'Bear Crawl / Bear Hold',
    muscleGroup: 'Full-Body Core • Shoulders • Quads',
    muscleGroups: ['abs', 'upper', 'lower'],
    durations: [10, 15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight (Floor / Mat)' },
    animationType: 'bear-crawl',
    active: true,
    steps: [
      'Start on all fours with hands stacked beneath your shoulders and knees directly under your hips.',
      'Press into your palms and toes to hover both knees a couple of inches above the mat with a flat back.',
      'Take small, controlled opposite-hand and opposite-foot steps while keeping your hips low and level.',
    ],
    tip: 'Imagine balancing a glass of water on your lower back so your hips stay quiet and steady.',
  },
];
