/**
 * Expanded Bodyweight & Floor / Mat exercises from the Exercise Catalog Roadmap.
 * Pure domain data with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-hollow-hold',
    name: 'Hollow Body Hold',
    muscleGroup: 'Deep Core • Anti-Extension',
    muscleGroups: ['abs'],
    durations: [10, 15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength', 'pilates'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight (Floor / Mat)' },
    animationType: 'hollow-hold',
    active: true,
    steps: [
      'Lie flat on your back and press your lower back firmly into the mat by tucking your pelvis.',
      'Extend your arms overhead past your ears and straighten your legs a few inches above the floor.',
      'Lift your shoulder blades slightly off the mat and hold the rigid banana shape while breathing steadily.',
    ],
    tip: 'If your lower back starts to arch off the mat, raise your legs slightly higher to keep your core locked in.',
  },
];
