/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-sprawl',
    name: 'Sprawls',
    muscleGroup: 'Full-Body Conditioning • Hips',
    muscleGroups: ['lower', 'abs'],
    durations: [10, 15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight • Floor' },
    animationType: 'sprawl',
    active: true,
    steps: [
      'Start in an athletic quarter-squat stance with knees soft and hands ready in front of your torso.',
      'Drop your hands firmly to the mat and kick both legs back into a tall, braced high plank.',
      'Snap both feet back outside your hands and rise cleanly into the athletic stance without jumping.',
    ],
    tip: 'Keep your arms locked straight in the high plank and brace your abs so your hips stay controlled.',
  },
];
