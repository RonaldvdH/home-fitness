/**
 * Expanded built-in Bodyweight & Floor / Mat exercise catalog.
 */

import type { Exercise } from '../schema';

export const EXPANDED_BODYWEIGHT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-commando-plank',
    name: 'Plank Switches (Commando Plank)',
    muscleGroup: 'Triceps • Shoulders • Core',
    muscleGroups: ['upper', 'abs'],
    durations: [10, 15, 20],
    requiredEquipment: ['floor'],
    styles: ['strength'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight • Floor' },
    animationType: 'commando-plank',
    active: true,
    steps: [
      'Start in a strong high plank with hands under shoulders, glutes squeezed, and feet slightly wider for stability.',
      'Lower down onto one forearm and then the other into a low forearm plank without letting your hips sway.',
      'Place each palm back under your shoulder one at a time and press smoothly back up to a high plank.',
    ],
    tip: 'Widen your stance slightly and brace your abs hard to keep your pelvis level as you transition up and down.',
  },
];
