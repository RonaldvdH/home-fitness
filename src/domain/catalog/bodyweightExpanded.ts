/**
 * Expanded Bodyweight & Floor / Mat exercises from the Exercise Catalog Roadmap.
 * Pure domain data with zero DOM or UI dependencies.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-crab-reach',
    name: 'Crab Walk / Crab Reach',
    muscleGroup: 'Triceps • Glutes • Shoulder Mobility',
    muscleGroups: ['upper', 'lower', 'abs'],
    durations: [15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength', 'mobility'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight (Floor / Mat)' },
    animationType: 'crab-reach',
    active: true,
    steps: [
      'Sit on the mat with knees bent, feet planted hip-width apart, and hands behind your hips to hover in a crab position.',
      'Press through your heels and supporting palm to drive your hips up into a high reverse tabletop bridge.',
      'Reach your free arm overhead and across your chest while opening your shoulders, then lower with control.',
    ],
    tip: 'Squeeze your glutes at the top of the bridge and push the floor away with your supporting shoulder.',
  },
];
