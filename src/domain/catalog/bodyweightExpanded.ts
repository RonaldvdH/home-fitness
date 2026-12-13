/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-spiderman-pushup',
    name: 'Spiderman Pushups',
    muscleGroup: 'Chest • Obliques • Hip Mobility',
    muscleGroups: ['upper', 'abs'],
    durations: [15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight • Floor' },
    animationType: 'spiderman-pushup',
    active: true,
    steps: [
      'Start in a strong high plank with hands directly beneath your shoulders and core braced.',
      'As you lower your chest toward the mat, sweep one knee out wide toward the same-side elbow.',
      'Press back up to full arm extension while returning the foot smoothly to the starting plank.',
    ],
    tip: 'Keep your hips level and crunch your side oblique as the knee drives forward instead of letting the lower back sag.',
  },
];
