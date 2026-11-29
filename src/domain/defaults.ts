import {
  DEFAULT_SETTINGS,
  SCHEMA_VERSION,
  type AppDataV4,
  type Exercise,
  type Routine,
  type WorkoutSpace,
} from './schema';

export const DEFAULT_ROUTINE_ID = 'routine-dumbbell-upper';
export const DEFAULT_ROUTINE_NAME = '5kg Dumbbell Upper Circuit';
export const DEFAULT_SPACE_ID = 'space-home-gym';

export const DEFAULT_SPACES: readonly WorkoutSpace[] = [
  {
    id: 'space-home-gym',
    name: 'Home Gym',
    availableEquipment: ['dumbbells', 'bands', 'wall', 'floor', 'foam-roller'],
    dumbbellWeightKg: 5,
  },
  {
    id: 'space-living-room',
    name: 'Living Room',
    availableEquipment: ['bands', 'wall', 'floor', 'foam-roller'],
    dumbbellWeightKg: 5,
  },
  {
    id: 'space-travel',
    name: 'Travel',
    availableEquipment: ['wall', 'floor'],
    dumbbellWeightKg: 5,
  },
];

export const DEFAULT_EXERCISES: readonly Exercise[] = [
  {
    id: 'ex-overhead-press',
    name: 'Dumbbell Overhead Shoulder Press',
    muscleGroup: 'Shoulders (Deltoids) • Triceps',
    muscleGroups: ['upper'],
    durations: [10, 15, 20],
    requiredEquipment: ['dumbbells'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 5,
      count: 2,
      label: '2x 5kg Dumbbells • Standing',
    },
    animationType: 'overhead-press',
    active: true,
    steps: [
      'Stand tall with feet shoulder-width apart and hold the 5kg dumbbells at shoulder height, palms facing forward.',
      'Brace your core so your lower back stays neutral, then press both dumbbells smoothly overhead until arms extend.',
      'Lower the weights back down to shoulder rack position with a controlled 2-second tempo.',
    ],
    tip: 'Keep your ribs tucked down and avoid flaring your elbows completely flat to protect your shoulder joints.',
  },
  {
    id: 'ex-bent-row',
    name: 'Bent-Over Dumbbell Rows',
    muscleGroup: 'Upper & Mid-Back • Rear Delts',
    muscleGroups: ['upper'],
    durations: [10, 15, 20],
    requiredEquipment: ['dumbbells'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 5,
      count: 2,
      label: '2x 5kg Dumbbells • Standing Hinge',
    },
    animationType: 'bent-row',
    active: true,
    steps: [
      'Hinge forward at your hips about 45 degrees with knees softly bent, spine flat, and arms hanging straight down.',
      'Pull both 5kg dumbbells up toward your ribcage by driving your elbows back and squeezing your shoulder blades.',
      'Lower the dumbbells smoothly back to full arm hang without rounding your upper back.',
    ],
    tip: 'Imagine pulling with your elbows rather than your hands to engage your lats and upper back.',
  },
  {
    id: 'ex-floor-press',
    name: 'Dumbbell Floor Chest Press',
    muscleGroup: 'Chest (Pectorals) • Triceps',
    muscleGroups: ['upper'],
    durations: [10, 15, 20],
    requiredEquipment: ['dumbbells', 'floor'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 5,
      count: 2,
      label: '2x 5kg Dumbbells • Floor / Mat',
    },
    animationType: 'floor-press',
    active: true,
    steps: [
      'Lie flat on your back with knees bent, feet planted, and upper arms resting on the floor at a 45° angle from your torso.',
      'Press both 5kg dumbbells straight up over your chest until your arms are extended.',
      'Lower slowly until the backs of your upper arms gently touch the floor, pause briefly, and press again.',
    ],
    tip: 'The floor naturally protects your shoulders from over-stretching at the bottom—pause 1 second on each rep.',
  },
  {
    id: 'ex-bicep-curl',
    name: 'Standing Bicep Curls',
    muscleGroup: 'Biceps • Forearms',
    muscleGroups: ['upper'],
    durations: [10, 15, 20],
    requiredEquipment: ['dumbbells'],
    styles: ['strength'],
    equipment: {
      kind: 'dumbbells',
      weightKg: 5,
      count: 2,
      label: '2x 5kg Dumbbells • Standing',
    },
    animationType: 'bicep-curl',
    active: true,
    steps: [
      'Stand tall with the 5kg dumbbells hanging naturally at your sides in a neutral grip (palms facing your thighs) and elbows pinned close to your ribs.',
      'Curl both weights smoothly upward—rotating your wrists halfway up so your palms turn to face your shoulders without swinging your torso.',
      'Lower the dumbbells under steady tension, rotating your wrists back to a neutral grip beside your thighs.',
    ],
    tip: 'Squeeze your biceps with palms facing up at the top for half a second before rotating smoothly back down.',
  },
];

export const WARMUP_ITEMS: readonly Exercise[] = [
  {
    id: 'phase-warmup-arm-circles',
    name: 'Warm-Up: Arm Circles',
    muscleGroup: 'Shoulders • Rotator Cuff • Upper Back',
    muscleGroups: ['upper', 'lower', 'abs'],
    durations: [10, 15, 20],
    requiredEquipment: [],
    styles: ['mobility'],
    equipment: {
      kind: 'bodyweight',
      label: 'Bodyweight Mobility',
    },
    animationType: 'arm-circles',
    active: true,
    steps: [
      'Stand tall with feet hip-width apart and extend both arms straight out to your sides at shoulder height.',
      'Draw large, smooth forward circles through your full pain-free shoulder range for 20 seconds.',
      'Reverse direction cleanly for the final 20 seconds while keeping your ribs stacked over your hips.',
    ],
    tip: 'Keep your neck relaxed and shoulders down away from your ears as the circles open up.',
  },
  {
    id: 'phase-warmup-torso-twist',
    name: 'Warm-Up: Torso Twists & Scapular Squeezes',
    muscleGroup: 'Thoracic Spine • Obliques • Upper Back',
    muscleGroups: ['upper', 'lower', 'abs'],
    durations: [10, 15, 20],
    requiredEquipment: [],
    styles: ['mobility'],
    equipment: {
      kind: 'bodyweight',
      label: 'Bodyweight Mobility',
    },
    animationType: 'torso-twist',
    active: true,
    steps: [
      'Stand tall with elbows bent at 90 degrees near shoulder height and hips squared gently forward.',
      'Exhale to rotate your ribcage smoothly to one side while drawing your shoulder blades gently together.',
      'Flow smoothly through center to the opposite side without forcing your lower back.',
    ],
    tip: 'Lead each rotation from your mid-back and chest rather than swinging your hips.',
  },
  {
    id: 'phase-warmup-overhead-reach',
    name: 'Warm-Up: Overhead Reaches',
    muscleGroup: 'Shoulders • Lats • Thoracic Extension',
    muscleGroups: ['upper', 'lower', 'abs'],
    durations: [10, 15, 20],
    requiredEquipment: [],
    styles: ['mobility'],
    equipment: {
      kind: 'bodyweight',
      label: 'Bodyweight Mobility',
    },
    animationType: 'overhead-reach',
    active: true,
    steps: [
      'Start standing tall with arms relaxed at your sides and core lightly braced.',
      'Inhale to sweep both arms out and overhead until your fingertips reach tall toward the ceiling.',
      'Exhale to lower your arms smoothly back down to your sides with controlled shoulder rhythm.',
    ],
    tip: 'Reach tall through your fingertips without flaring your lower ribs forward.',
  },
];

export const WARMUP_ITEM: Exercise = WARMUP_ITEMS[0]!;

export const COOLDOWN_ITEMS: readonly Exercise[] = [
  {
    id: 'phase-cooldown-shoulder',
    name: 'Cool-Down: Cross-Body Shoulder Stretch',
    muscleGroup: 'Deltoids • Rear Shoulders • Upper Back',
    muscleGroups: ['upper', 'lower', 'abs'],
    durations: [10, 15, 20],
    requiredEquipment: [],
    styles: ['mobility'],
    equipment: {
      kind: 'bodyweight',
      label: 'Recovery Stretch',
    },
    animationType: 'cross-body-stretch',
    active: true,
    steps: [
      'Stand tall and draw one straight arm gently across your chest at shoulder height.',
      'Cradle your forearm with your opposite hand to feel a smooth stretch across the back of your shoulder.',
      'Hold with slow, steady breaths for 15 seconds, then release and switch smoothly to the other side.',
    ],
    tip: 'Keep the stretching shoulder relaxed down away from your ear rather than shrugging upward.',
  },
  {
    id: 'phase-cooldown-chest',
    name: 'Cool-Down: Chest Opener Breathing',
    muscleGroup: 'Chest • Biceps • Front Shoulders',
    muscleGroups: ['upper', 'lower', 'abs'],
    durations: [10, 15, 20],
    requiredEquipment: [],
    styles: ['mobility'],
    equipment: {
      kind: 'bodyweight',
      label: 'Recovery Stretch',
    },
    animationType: 'chest-opener',
    active: true,
    steps: [
      'Clasp both hands gently behind your lower back with soft elbows and tall posture.',
      'Inhale deeply to roll your shoulders back, broaden your collarbones, and lift your chest gently.',
      'Exhale slowly through your mouth while letting any remaining tension melt out of your neck and arms.',
    ],
    tip: 'Slow breathing signals your nervous system to shift smoothly into recovery.',
  },
];

export const COOLDOWN_ITEM: Exercise = COOLDOWN_ITEMS[0]!;

export function cloneDefaultExercises(): Exercise[] {
  return structuredClone(DEFAULT_EXERCISES) as Exercise[];
}

export function cloneDefaultSpaces(): WorkoutSpace[] {
  return structuredClone(DEFAULT_SPACES) as WorkoutSpace[];
}

export function createDefaultRoutine(nowIso = new Date().toISOString()): Routine {
  return {
    id: DEFAULT_ROUTINE_ID,
    name: DEFAULT_ROUTINE_NAME,
    exercises: cloneDefaultExercises(),
    settings: { ...DEFAULT_SETTINGS },
    updatedAt: nowIso,
  };
}

export function createDefaultAppData(nowIso = new Date().toISOString()): AppDataV4 {
  const routine = createDefaultRoutine(nowIso);
  const spaces = cloneDefaultSpaces();
  return {
    schemaVersion: SCHEMA_VERSION,
    activeRoutineId: routine.id,
    routines: [routine],
    spaces,
    activeSpaceId: DEFAULT_SPACE_ID,
    preferredStyle: 'strength',
    history: [],
  };
}
