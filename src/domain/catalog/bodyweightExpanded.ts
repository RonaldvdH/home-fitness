/**
 * Expanded Bodyweight & Floor / Mat exercises from the Exercise Catalog Roadmap.
 * Pure domain data with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-side-plank-twist',
    name: 'Side Plank Twists',
    muscleGroup: 'Obliques • Thoracic Rotation',
    muscleGroups: ['abs', 'upper'],
    durations: [15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength', 'pilates'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight (Floor / Mat)' },
    animationType: 'side-plank-twist',
    active: true,
    steps: [
      'Hold a strong forearm side plank with your hips lifted, feet staggered, and top arm reaching straight up.',
      'Exhale as you rotate your upper torso toward the mat and thread your top arm smoothly underneath your waist.',
      'Inhale to unwind with control back to the stacked side plank with your top hand reaching toward the ceiling.',
    ],
    tip: 'Keep your hips lifted and steady while initiating the twist from your upper back and obliques.',
  },
];
