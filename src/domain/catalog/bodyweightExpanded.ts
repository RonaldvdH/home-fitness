/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-standup',
    name: 'Standups',
    muscleGroup: 'Explosive Core • Hips • Legs',
    muscleGroups: ['lower', 'abs'],
    durations: [15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight • Floor' },
    animationType: 'standup',
    active: true,
    steps: [
      'Lie back on the mat with knees bent, feet planted close to your hips, and arms extended.',
      'Swing your arms forward and roll smoothly onto your planted feet into a low squat.',
      'Drive through both heels to stand tall, then lower back down to the mat with control.',
    ],
    tip: 'Keep your heels tucked close to your glutes and use a crisp forward arm reach to rise without hands.',
  },
];
