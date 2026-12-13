/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-burpee',
    name: 'Burpees',
    muscleGroup: 'Full-Body Conditioning • Cardio',
    muscleGroups: ['lower', 'upper', 'abs'],
    durations: [10, 15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight • Floor' },
    animationType: 'burpee',
    active: true,
    steps: [
      'Start standing tall, then drop into a squat and plant both palms shoulder-width on the mat.',
      'Kick both feet back into a tight high plank and lower your chest with control.',
      'Drive your feet back toward your hands and explode upward, reaching both arms overhead.',
    ],
    tip: 'Land softly through your midfoot and brace your core in the plank so your lower back never sags.',
  },
];
