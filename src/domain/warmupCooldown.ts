/**
 * Context-aware Warm-Up & Cool-Down exercise catalog and deterministic matcher (Phase 11).
 * Pure domain module with zero DOM or UI dependencies.
 */

import type { EquipmentTag, Exercise, MuscleGroupTag, TargetMuscleGroup } from './schema';

const BASE_META = {
  durations: [10, 15, 20] as const,
  styles: ['mobility'] as const,
  active: true,
};

function makePhaseExercise(
  spec: Pick<
    Exercise,
    | 'id'
    | 'name'
    | 'muscleGroup'
    | 'muscleGroups'
    | 'requiredEquipment'
    | 'animationType'
    | 'steps'
    | 'tip'
  > & { label: string },
): Exercise {
  return {
    id: spec.id,
    name: spec.name,
    muscleGroup: spec.muscleGroup,
    muscleGroups: [...spec.muscleGroups],
    durations: [...BASE_META.durations],
    requiredEquipment: [...spec.requiredEquipment],
    styles: [...BASE_META.styles],
    equipment: {
      kind: 'bodyweight',
      label: spec.label,
    },
    animationType: spec.animationType,
    active: true,
    steps: [...spec.steps],
    tip: spec.tip,
  };
}

export const WARMUP_EXERCISES = {
  armCircles: makePhaseExercise({
    id: 'phase-warmup-arm-circles',
    name: 'Warm-Up: Arm Circles',
    muscleGroup: 'Shoulders • Rotator Cuff • Upper Back',
    muscleGroups: ['upper'],
    requiredEquipment: [],
    animationType: 'arm-circles',
    label: 'Bodyweight Mobility',
    steps: [
      'Stand tall with feet hip-width apart and extend both arms straight out to your sides at shoulder height.',
      'Draw large, smooth forward circles through your full pain-free shoulder range for 20 seconds.',
      'Reverse direction cleanly for the final 20 seconds while keeping your ribs stacked over your hips.',
    ],
    tip: 'Keep your neck relaxed and shoulders down away from your ears as the circles open up.',
  }),
  torsoTwist: makePhaseExercise({
    id: 'phase-warmup-torso-twist',
    name: 'Warm-Up: Torso Twists & Scapular Squeezes',
    muscleGroup: 'Thoracic Spine • Obliques • Upper Back',
    muscleGroups: ['upper', 'abs'],
    requiredEquipment: [],
    animationType: 'torso-twist',
    label: 'Bodyweight Mobility',
    steps: [
      'Stand tall with elbows bent at 90 degrees near shoulder height and hips squared gently forward.',
      'Exhale to rotate your ribcage smoothly to one side while drawing your shoulder blades gently together.',
      'Flow smoothly through center to the opposite side without forcing your lower back.',
    ],
    tip: 'Lead each rotation from your mid-back and chest rather than swinging your hips.',
  }),
  overheadReach: makePhaseExercise({
    id: 'phase-warmup-overhead-reach',
    name: 'Warm-Up: Overhead Reaches',
    muscleGroup: 'Shoulders • Lats • Thoracic Extension',
    muscleGroups: ['upper'],
    requiredEquipment: [],
    animationType: 'overhead-reach',
    label: 'Bodyweight Mobility',
    steps: [
      'Start standing tall with arms relaxed at your sides and core lightly braced.',
      'Inhale to sweep both arms out and overhead until your fingertips reach tall toward the ceiling.',
      'Exhale to lower your arms smoothly back down to your sides with controlled shoulder rhythm.',
    ],
    tip: 'Reach tall through your fingertips without flaring your lower ribs forward.',
  }),
  hipCircles: makePhaseExercise({
    id: 'phase-warmup-hip-circles',
    name: 'Warm-Up: Hip Openers & Circles',
    muscleGroup: 'Hips • Glutes • Lower Back',
    muscleGroups: ['lower', 'abs'],
    requiredEquipment: [],
    animationType: 'hip-circles',
    label: 'Bodyweight Mobility',
    steps: [
      'Stand with feet slightly wider than shoulder-width, knees soft, and hands resting comfortably on your hips.',
      'Draw large, smooth horizontal circles with your hips for 20 seconds while keeping both feet flat.',
      'Reverse direction for the final 20 seconds to lubricate both hip joints evenly.',
    ],
    tip: 'Keep your upper torso steady so the motion comes cleanly from your hips and pelvis.',
  }),
  kneeHugMarch: makePhaseExercise({
    id: 'phase-warmup-knee-hug-march',
    name: 'Warm-Up: Knee-Hug March',
    muscleGroup: 'Glutes • Hip Flexors • Core Balance',
    muscleGroups: ['lower'],
    requiredEquipment: [],
    animationType: 'knee-hug-march',
    label: 'Bodyweight Mobility',
    steps: [
      'Stand tall and drive one knee smoothly up toward your chest while staying strong through your standing leg.',
      'Wrap both hands lightly around your shin to hug the knee in for 1 second without rounding your back.',
      'Lower your foot with control and alternate smoothly to the opposite leg.',
    ],
    tip: 'Squeeze the glute of your standing leg at the top of each hug to keep your pelvis level.',
  }),
  catCow: makePhaseExercise({
    id: 'phase-warmup-cat-cow',
    name: 'Warm-Up: Cat-Cow Spine Flow',
    muscleGroup: 'Core • Spine • Shoulders',
    muscleGroups: ['abs'],
    requiredEquipment: ['floor'],
    animationType: 'cat-cow',
    label: 'Floor Mobility',
    steps: [
      'Start on hands and knees with wrists stacked directly beneath shoulders and knees beneath hips.',
      'Exhale to press the mat away, tuck your tailbone, and gently round your spine toward the ceiling (Cat).',
      'Inhale to soften your belly down, broaden your collarbones, and lift your gaze slightly forward (Cow).',
    ],
    tip: 'Move one vertebra at a time in sync with slow, steady nasal breaths.',
  }),
  worldsGreatest: makePhaseExercise({
    id: 'phase-warmup-worlds-greatest',
    name: "Warm-Up: World's Greatest Stretch",
    muscleGroup: 'Hips • Hamstrings • Thoracic Spine',
    muscleGroups: ['lower', 'upper'],
    requiredEquipment: ['floor'],
    animationType: 'worlds-greatest-stretch',
    label: 'Floor Mobility',
    steps: [
      'Step into a long runner’s lunge with your back knee hovering or resting softly and inside hand planted.',
      'Exhale to rotate your chest open toward your front thigh, reaching your top arm smoothly skyward.',
      'Return your hand to the mat, reset smoothly, and alternate sides halfway through.',
    ],
    tip: 'Press gently through your back heel to deepen the hip-flexor opening as you rotate.',
  }),
} as const;

export const COOLDOWN_EXERCISES = {
  crossBodyShoulder: makePhaseExercise({
    id: 'phase-cooldown-shoulder',
    name: 'Cool-Down: Cross-Body Shoulder Stretch',
    muscleGroup: 'Deltoids • Rear Shoulders • Upper Back',
    muscleGroups: ['upper'],
    requiredEquipment: [],
    animationType: 'cross-body-stretch',
    label: 'Recovery Stretch',
    steps: [
      'Stand tall and draw one straight arm gently across your chest at shoulder height.',
      'Cradle your forearm with your opposite hand to feel a smooth stretch across the back of your shoulder.',
      'Hold with slow, steady breaths for 15 seconds, then release and switch smoothly to the other side.',
    ],
    tip: 'Keep the stretching shoulder relaxed down away from your ear rather than shrugging upward.',
  }),
  tricepStretch: makePhaseExercise({
    id: 'phase-cooldown-tricep',
    name: 'Cool-Down: Overhead Tricep & Lat Stretch',
    muscleGroup: 'Triceps • Lats • Shoulders',
    muscleGroups: ['upper'],
    requiredEquipment: [],
    animationType: 'tricep-stretch',
    label: 'Recovery Stretch',
    steps: [
      'Stand tall, lift one arm overhead, and bend your elbow so your hand rests gently between your shoulder blades.',
      'Use your opposite hand to lightly guide the lifted elbow inward until you feel a clean stretch along your tricep.',
      'Hold with calm breaths for 15 seconds, then switch smoothly to the other arm.',
    ],
    tip: 'Keep your chin level and ribs stacked down so your lower back stays neutral.',
  }),
  chestOpener: makePhaseExercise({
    id: 'phase-cooldown-chest',
    name: 'Cool-Down: Chest Opener Breathing',
    muscleGroup: 'Chest • Biceps • Front Shoulders',
    muscleGroups: ['upper'],
    requiredEquipment: [],
    animationType: 'chest-opener',
    label: 'Recovery Stretch',
    steps: [
      'Clasp both hands gently behind your lower back with soft elbows and tall posture.',
      'Inhale deeply to roll your shoulders back, broaden your collarbones, and lift your chest gently.',
      'Exhale slowly through your mouth while letting any remaining tension melt out of your neck and arms.',
    ],
    tip: 'Slow breathing signals your nervous system to shift smoothly into recovery.',
  }),
  quadStretch: makePhaseExercise({
    id: 'phase-cooldown-quad',
    name: 'Cool-Down: Standing Quad Stretch',
    muscleGroup: 'Quadriceps • Hip Flexors',
    muscleGroups: ['lower'],
    requiredEquipment: [],
    animationType: 'quad-stretch',
    label: 'Recovery Stretch',
    steps: [
      'Stand tall on one leg (use a wall or chair for light balance if needed) and bend your opposite knee.',
      'Hold your ankle behind you and gently draw your heel toward your glute while keeping both knees close.',
      'Hold for 15 seconds with steady breaths, then switch smoothly to the opposite leg.',
    ],
    tip: 'Gently tuck your tailbone under to deepen the front-thigh stretch without arching your lower back.',
  }),
  hamstringFold: makePhaseExercise({
    id: 'phase-cooldown-hamstring',
    name: 'Cool-Down: Standing Hamstring Fold',
    muscleGroup: 'Hamstrings • Calves • Lower Back',
    muscleGroups: ['lower'],
    requiredEquipment: [],
    animationType: 'hamstring-fold',
    label: 'Recovery Stretch',
    steps: [
      'Stand with feet hip-width apart and a soft micro-bend in both knees.',
      'Exhale to hinge smoothly forward from your hips, letting your arms and head hang relaxed toward your shins.',
      'Breathe deeply into the backs of your legs, then slowly roll back up on the final countdown.',
    ],
    tip: 'Keep your knees softly unlocked so the stretch stays in your hamstrings rather than your lower back.',
  }),
  cobraStretch: makePhaseExercise({
    id: 'phase-cooldown-cobra',
    name: 'Cool-Down: Cobra Ab Stretch',
    muscleGroup: 'Abs • Hip Flexors • Chest',
    muscleGroups: ['abs'],
    requiredEquipment: ['floor'],
    animationType: 'cobra-stretch',
    label: 'Recovery Stretch',
    steps: [
      'Lie face down on your mat with palms planted softly under your shoulders and legs relaxed behind you.',
      'Inhale to press gently through your hands and lift your chest into a comfortable, pain-free arch.',
      'Keep your shoulders down away from your ears and breathe slowly into your belly.',
    ],
    tip: 'Keep your hips heavy on the mat—only lift as high as feels gentle and decompressing.',
  }),
  childsPose: makePhaseExercise({
    id: 'phase-cooldown-childs-pose',
    name: "Cool-Down: Child's Pose Decompression",
    muscleGroup: 'Lower Back • Lats • Hips',
    muscleGroups: ['abs', 'upper', 'lower'],
    requiredEquipment: ['floor'],
    animationType: 'childs-pose',
    label: 'Recovery Stretch',
    steps: [
      'Kneel on your mat, sink your hips back toward your heels, and reach both arms long in front of you.',
      'Rest your forehead gently toward the mat and let your shoulders widen and soften.',
      'Take slow, deep belly breaths into your lower back and ribcage until the timer finishes.',
    ],
    tip: 'Walk your fingertips a few centimeters further forward on each exhale to lengthen your lats.',
  }),
} as const;

export const DEFAULT_WARMUP_ITEMS: readonly Exercise[] = [
  WARMUP_EXERCISES.armCircles,
  WARMUP_EXERCISES.torsoTwist,
  WARMUP_EXERCISES.overheadReach,
];

export const DEFAULT_COOLDOWN_ITEMS: readonly Exercise[] = [
  COOLDOWN_EXERCISES.crossBodyShoulder,
  COOLDOWN_EXERCISES.chestOpener,
];

/**
 * Determine the dominant training focus (`upper`, `lower`, `abs`, or `full`)
 * from the active exercises in a routine.
 */
export function detectWorkoutFocus(activeExercises: readonly Exercise[]): TargetMuscleGroup {
  if (activeExercises.length === 0) return 'upper';

  const counts: Record<MuscleGroupTag, number> = { upper: 0, lower: 0, abs: 0 };
  for (const ex of activeExercises) {
    for (const tag of ex.muscleGroups) {
      counts[tag] += 1;
    }
  }

  const total = counts.upper + counts.lower + counts.abs;
  if (total === 0) return 'upper';

  const entries = (Object.entries(counts) as [MuscleGroupTag, number][]).toSorted(
    (a, b) => b[1] - a[1],
  );
  const [topTag, topCount] = entries[0]!;
  const nonZeroGroups = entries.filter(([, count]) => count > 0).length;

  // Mixed routine with balanced coverage -> Full Body
  if (nonZeroGroups >= 2 && topCount / total < 0.65) {
    return 'full';
  }
  return topTag;
}

/**
 * Deterministically select 3 context-aware warm-up exercises matching the active workout's
 * muscle focus while respecting Space equipment (swapping floor moves when `floor` is unavailable).
 */
export function selectWarmupItems(
  activeExercises: readonly Exercise[],
  availableEquipment?: readonly EquipmentTag[],
): Exercise[] {
  const focus = detectWorkoutFocus(activeExercises);
  const hasFloor = availableEquipment ? availableEquipment.includes('floor') : true;

  switch (focus) {
    case 'lower':
      return [
        WARMUP_EXERCISES.hipCircles,
        WARMUP_EXERCISES.kneeHugMarch,
        hasFloor ? WARMUP_EXERCISES.worldsGreatest : WARMUP_EXERCISES.torsoTwist,
      ];
    case 'abs':
      return [
        hasFloor ? WARMUP_EXERCISES.catCow : WARMUP_EXERCISES.overheadReach,
        WARMUP_EXERCISES.torsoTwist,
        WARMUP_EXERCISES.hipCircles,
      ];
    case 'full':
      return [
        WARMUP_EXERCISES.armCircles,
        WARMUP_EXERCISES.hipCircles,
        hasFloor ? WARMUP_EXERCISES.worldsGreatest : WARMUP_EXERCISES.torsoTwist,
      ];
    case 'upper':
    default:
      return [
        WARMUP_EXERCISES.armCircles,
        WARMUP_EXERCISES.torsoTwist,
        WARMUP_EXERCISES.overheadReach,
      ];
  }
}

/**
 * Deterministically select 2 context-aware cool-down stretches matching the active workout's
 * muscle focus while respecting Space equipment (swapping floor moves when `floor` is unavailable).
 */
export function selectCooldownItems(
  activeExercises: readonly Exercise[],
  availableEquipment?: readonly EquipmentTag[],
): Exercise[] {
  const focus = detectWorkoutFocus(activeExercises);
  const hasFloor = availableEquipment ? availableEquipment.includes('floor') : true;

  switch (focus) {
    case 'lower':
      return [COOLDOWN_EXERCISES.quadStretch, COOLDOWN_EXERCISES.hamstringFold];
    case 'abs':
      return [
        hasFloor ? COOLDOWN_EXERCISES.cobraStretch : COOLDOWN_EXERCISES.chestOpener,
        hasFloor ? COOLDOWN_EXERCISES.childsPose : COOLDOWN_EXERCISES.hamstringFold,
      ];
    case 'full':
      return [COOLDOWN_EXERCISES.hamstringFold, COOLDOWN_EXERCISES.chestOpener];
    case 'upper':
    default:
      return [COOLDOWN_EXERCISES.crossBodyShoulder, COOLDOWN_EXERCISES.tricepStretch];
  }
}
