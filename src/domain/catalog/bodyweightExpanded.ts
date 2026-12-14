/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-jumping-jacks',
    name: 'Jumping Jacks',
    muscleGroup: 'Cardio • Calves • Shoulders',
    muscleGroups: ['lower', 'upper'],
    durations: [10, 15, 20],
    requiredEquipment: [],
    styles: ['strength', 'mobility'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight' },
    animationType: 'jumping-jacks',
    active: true,
    steps: [
      'Stand tall with feet together, knees soft, and arms relaxed along your sides.',
      'Hop your feet out wide while sweeping both arms smoothly in a wide arc overhead.',
      'Spring your feet back together as you lower your arms with control to your sides.',
    ],
    tip: 'Land lightly on the balls of your feet with soft knees to keep the rhythm brisk and joint-friendly.',
  },
  {
    id: 'ex-forearm-plank',
    name: 'Forearm Plank Hold',
    muscleGroup: 'Deep Core • Isometric Stability',
    muscleGroups: ['abs'],
    durations: [10, 15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength', 'pilates'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight (Floor / Mat)' },
    animationType: 'forearm-plank',
    active: true,
    steps: [
      'Place forearms parallel on the mat with elbows directly beneath your shoulders and palms grounded.',
      'Extend your legs back onto the balls of your feet and form a straight line from head to heels.',
      'Brace your abs, squeeze your glutes, and hold steadily while breathing evenly through the nose.',
    ],
    tip: 'Press your forearms firmly into the mat and keep your hips level without sagging or piking.',
  },
  {
    id: 'ex-side-plank',
    name: 'Side Plank Hold',
    muscleGroup: 'Obliques • Lateral Core',
    muscleGroups: ['abs'],
    durations: [10, 15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength', 'pilates'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight (Floor / Mat)' },
    animationType: 'side-plank',
    active: true,
    steps: [
      'Lie on your right side with your bottom elbow stacked directly beneath your shoulder and forearm pointing forward.',
      'Stack your feet and lift your hips off the mat until your body forms a straight diagonal line from head to heels.',
      'Extend your top arm toward the ceiling, brace your obliques, and hold steadily while breathing evenly.',
    ],
    tip: 'Drive your bottom forearm down into the mat and lift your underside waist so your hips never sag.',
  },
];
