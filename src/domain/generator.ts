/**
 * Tag-driven workout circuit generator with Space equipment filtering,
 * dumbbell weight substitution, and shuffle variation.
 * Pure domain module with zero DOM or UI dependencies.
 */

import { buildExercisePool } from './catalog';
import {
  applySpaceToExercise,
  isExerciseEligibleForSpace,
  WORKOUT_STYLE_LABELS,
  type Exercise,
  type MuscleGroupTag,
  type TargetMuscleGroup,
  type WorkoutDurationMin,
  type WorkoutSettings,
  type WorkoutSpace,
  type WorkoutStyle,
} from './schema';
import { buildCircuitTimeline, computeTotalDuration } from './timeline';

export interface TargetMuscleGroupOption {
  id: TargetMuscleGroup;
  label: string;
  subtitle: string;
}

export const TARGET_MUSCLE_GROUP_OPTIONS: readonly TargetMuscleGroupOption[] = [
  {
    id: 'upper',
    label: 'Upper Body',
    subtitle: 'Shoulders • Back • Chest • Arms',
  },
  {
    id: 'lower',
    label: 'Lower Body',
    subtitle: 'Quads • Glutes • Hamstrings',
  },
  {
    id: 'abs',
    label: 'Abs & Core',
    subtitle: 'Upper/Lower Abs • Obliques • Stability',
  },
  {
    id: 'full',
    label: 'Full Body',
    subtitle: 'Legs • Push • Pull • Core',
  },
];

function shuffleArray<T>(items: readonly T[], random: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const tmp = copy[i]!;
    copy[i] = copy[j]!;
    copy[j] = tmp;
  }
  return copy;
}

/**
 * Pick `count` varied exercises, prioritizing ones not used in `previousIds` first.
 */
function pickWithVariation(
  candidates: readonly Exercise[],
  count: number,
  previousIds: ReadonlySet<string>,
  random: () => number,
): Exercise[] {
  const fresh = shuffleArray(
    candidates.filter((ex) => !previousIds.has(ex.id)),
    random,
  );
  const repeated = shuffleArray(
    candidates.filter((ex) => previousIds.has(ex.id)),
    random,
  );
  return [...fresh, ...repeated].slice(0, count);
}

function getPrimaryMuscleTag(exercise: Exercise): MuscleGroupTag {
  return exercise.muscleGroups[0] ?? 'upper';
}

function getPrimarySubMuscle(exercise: Exercise): string {
  const first = exercise.muscleGroup.split('•')[0] ?? exercise.muscleGroup;
  return first.trim().toLowerCase();
}

function hasMuscleTagOverlap(a: Exercise, b: Exercise): boolean {
  return a.muscleGroups.some((tag) => b.muscleGroups.includes(tag));
}

/**
 * Reorder selected exercises to maximize recovery between sets by alternating
 * primary muscle groups (`lower` / `upper` / `abs`) and fine-grained sub-muscles
 * (e.g. `Shoulders`, `Chest`, `Back`, `Glutes`).
 *
 * Uses largest-remaining-bucket selection (provably zero adjacent primary-tag
 * repeats whenever maxBucket <= ceil(N / 2)) with least-recently-used tie-breaking
 * for smooth rotation and wrap-around avoidance in multi-round circuits.
 */
export function orderExercisesForRecovery(
  exercises: readonly Exercise[],
  isMultiRound = false,
): Exercise[] {
  if (exercises.length <= 2) return [...exercises];

  const remaining = [...exercises];
  const remainingByTag = new Map<MuscleGroupTag, number>();
  for (const ex of remaining) {
    const tag = getPrimaryMuscleTag(ex);
    remainingByTag.set(tag, (remainingByTag.get(tag) ?? 0) + 1);
  }

  const lastUsedTagAt = new Map<MuscleGroupTag, number>();
  const lastUsedSubAt = new Map<string, number>();
  const ordered: Exercise[] = [];
  const total = remaining.length;

  for (let slot = 0; slot < total; slot++) {
    const prev = slot > 0 ? ordered[slot - 1]! : null;
    const prevTag = prev ? getPrimaryMuscleTag(prev) : null;
    const prevSub = prev ? getPrimarySubMuscle(prev) : null;
    const avoidWrapTag =
      isMultiRound && slot === total - 1 && ordered.length > 1
        ? getPrimaryMuscleTag(ordered[0]!)
        : null;

    let bestIdx = 0;
    let bestScore = -Infinity;

    for (let i = 0; i < remaining.length; i++) {
      const candidate = remaining[i]!;
      const tag = getPrimaryMuscleTag(candidate);
      const sub = getPrimarySubMuscle(candidate);
      const tagRemaining = remainingByTag.get(tag) ?? 0;
      const lastTagIdx = lastUsedTagAt.get(tag) ?? -100;
      const lastSubIdx = lastUsedSubAt.get(sub) ?? -100;

      // Lexicographic priority weights:
      // 1. Different primary muscle group from previous exercise (hardest priority)
      // 2. Critical-bucket guard: when one tag holds > half of remaining slots, pick it now
      //    to mathematically guarantee zero adjacent primary-tag repeats
      // 3. Zero secondary muscle-tag overlap with previous exercise
      // 4. Different fine-grained sub-muscle from previous exercise
      // 5. For multi-round circuits, final slot avoids matching round-start primary group
      // 6. Largest remaining primary-tag bucket + least-recently-used primary tag & sub-muscle
      let score = 0;
      if (prevTag === null || tag !== prevTag) score += 10_000_000;
      if (tagRemaining * 2 > remaining.length) score += 1_000_000;
      if (prev === null || !hasMuscleTagOverlap(candidate, prev)) score += 100_000;
      if (prevSub === null || sub !== prevSub) score += 10_000;
      if (avoidWrapTag !== null && tag !== avoidWrapTag) score += 5_000;
      score += tagRemaining * 500;
      score += (slot - lastTagIdx) * 10;
      score += slot - lastSubIdx;

      if (score > bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }

    const [picked] = remaining.splice(bestIdx, 1);
    if (!picked) break;
    const pickedTag = getPrimaryMuscleTag(picked);
    const pickedSub = getPrimarySubMuscle(picked);
    remainingByTag.set(pickedTag, Math.max(0, (remainingByTag.get(pickedTag) ?? 1) - 1));
    lastUsedTagAt.set(pickedTag, slot);
    lastUsedSubAt.set(pickedSub, slot);
    ordered.push(picked);
  }

  return ordered;
}

function selectFullBodyExercises(
  durationCandidates: readonly Exercise[],
  count: number,
  previousIds: ReadonlySet<string>,
  random: () => number,
): Exercise[] {
  const tagOrder = shuffleArray<MuscleGroupTag>(['lower', 'upper', 'abs'], random);
  const buckets = new Map<MuscleGroupTag, Exercise[]>();
  for (const tag of tagOrder) {
    const pool = durationCandidates.filter((ex) => getPrimaryMuscleTag(ex) === tag);
    buckets.set(tag, pickWithVariation(pool, pool.length, previousIds, random));
  }

  const chosen: Exercise[] = [];
  const chosenIds = new Set<string>();

  // Balanced round-robin across lower, upper, and abs so no single muscle group dominates.
  let progress = true;
  while (chosen.length < count && progress) {
    progress = false;
    for (const tag of tagOrder) {
      if (chosen.length >= count) break;
      const bucket = buckets.get(tag);
      if (!bucket) continue;
      while (bucket.length > 0) {
        const next = bucket.shift()!;
        if (!chosenIds.has(next.id)) {
          chosen.push(next);
          chosenIds.add(next.id);
          progress = true;
          break;
        }
      }
    }
  }

  return chosen;
}

function computeStyleTiming(
  style: WorkoutStyle,
  durationMin: WorkoutDurationMin,
  selectedCount: number,
): Pick<WorkoutSettings, 'workSec' | 'restSec' | 'rounds'> & { demoSpeed?: number } {
  if (style === 'pilates') {
    if (durationMin === 10) return { workSec: 45, restSec: 15, rounds: 2, demoSpeed: 0.7 };
    if (durationMin === 15) {
      return selectedCount >= 5
        ? { workSec: 45, restSec: 10, rounds: 3, demoSpeed: 0.7 }
        : { workSec: 50, restSec: 15, rounds: 3, demoSpeed: 0.7 };
    }
    return selectedCount >= 6
      ? { workSec: 45, restSec: 10, rounds: 3, demoSpeed: 0.7 }
      : { workSec: 50, restSec: 10, rounds: 4, demoSpeed: 0.7 };
  }

  if (style === 'mobility') {
    if (durationMin === 10) return { workSec: 45, restSec: 10, rounds: 2, demoSpeed: 0.65 };
    if (durationMin === 15) return { workSec: 50, restSec: 10, rounds: 3, demoSpeed: 0.65 };
    return { workSec: 60, restSec: 10, rounds: 3, demoSpeed: 0.65 };
  }

  if (durationMin === 10) return { workSec: 35, restSec: 20, rounds: 2 };
  if (durationMin === 15) {
    return selectedCount >= 5
      ? { workSec: 35, restSec: 15, rounds: 3 }
      : { workSec: 40, restSec: 20, rounds: 3 };
  }
  return selectedCount >= 6
    ? { workSec: 40, restSec: 15, rounds: 3 }
    : selectedCount === 5
      ? { workSec: 35, restSec: 15, rounds: 4 }
      : { workSec: 45, restSec: 20, rounds: 4 };
}

export type WorkoutFormatMode = 'circuit' | 'single-round';

function computeSingleRoundPlan(
  style: WorkoutStyle,
  durationMin: WorkoutDurationMin,
): { desiredCount: number; baseWorkSec: number; baseRestSec: number; demoSpeed?: number } {
  const baseWorkSec = style === 'strength' ? 40 : 45;
  const baseRestSec = style === 'strength' ? 15 : 10;
  const demoSpeed = style === 'pilates' ? 0.7 : style === 'mobility' ? 0.65 : undefined;
  const overheadSec = 180 + baseRestSec; // 2m warm-up + prep rest + 1m cool-down
  const budgetSec = Math.max(durationMin * 60 - overheadSec, durationMin * 60 * 0.65);
  const desiredCount = Math.max(
    4,
    Math.round((budgetSec + baseRestSec) / (baseWorkSec + baseRestSec)),
  );
  return {
    desiredCount,
    baseWorkSec,
    baseRestSec,
    ...(demoSpeed !== undefined ? { demoSpeed } : {}),
  };
}

export interface GenerateWorkoutOptions {
  durationMin: WorkoutDurationMin;
  target: TargetMuscleGroup;
  style?: WorkoutStyle;
  /** 'circuit' repeats 4-6 moves across 2-4 rounds; 'single-round' fills 1 round with all unique moves. */
  formatMode?: WorkoutFormatMode;
  currentSettings: WorkoutSettings;
  space?: WorkoutSpace;
  userExercises?: readonly Exercise[];
  previousExerciseIds?: readonly string[];
  random?: () => number;
}

export interface GeneratedWorkoutPreset {
  routineName: string;
  durationMin: WorkoutDurationMin;
  target: TargetMuscleGroup;
  style: WorkoutStyle;
  formatMode: WorkoutFormatMode;
  spaceId?: string;
  spaceName?: string;
  exercises: Exercise[];
  settings: WorkoutSettings;
  estimatedDurationSec: number;
  matchingPoolSize: number;
}

export function generateWorkoutPreset(options: GenerateWorkoutOptions): GeneratedWorkoutPreset {
  const {
    durationMin,
    target,
    style = 'strength',
    currentSettings,
    formatMode = currentSettings.rounds === 1 ? 'single-round' : 'circuit',
    space,
    userExercises = [],
    previousExerciseIds = [],
    random = Math.random,
  } = options;

  const fullPool = buildExercisePool(userExercises);
  const spacePool = space
    ? fullPool.filter((ex) => isExerciseEligibleForSpace(ex, space))
    : fullPool;
  const stylePool = spacePool.filter((ex) => ex.styles.includes(style));

  const durationTagged = stylePool.filter((ex) => ex.durations.includes(durationMin));
  const durationPool = durationTagged.length >= 4 ? durationTagged : stylePool;
  // Single-round mode draws from the full stylePool to maximize unique exercises without repeats.
  const activePool = formatMode === 'single-round' ? stylePool : durationPool;

  const previousSet = new Set(previousExerciseIds);
  const targetMeta =
    TARGET_MUSCLE_GROUP_OPTIONS.find((opt) => opt.id === target) ?? TARGET_MUSCLE_GROUP_OPTIONS[0]!;

  const singleRoundPlan =
    formatMode === 'single-round' ? computeSingleRoundPlan(style, durationMin) : null;

  const desiredCount = singleRoundPlan
    ? singleRoundPlan.desiredCount
    : target === 'full'
      ? durationMin === 10
        ? 4
        : durationMin === 15
          ? 5
          : 6
      : durationMin === 20
        ? 5
        : 4;

  let matchingPool: Exercise[];
  let rawSelected: Exercise[];

  if (target === 'full') {
    matchingPool = activePool;
    rawSelected = selectFullBodyExercises(activePool, desiredCount, previousSet, random);
  } else {
    matchingPool = activePool.filter((ex) => ex.muscleGroups.includes(target));
    const fallbackPool =
      matchingPool.length > 0
        ? matchingPool
        : stylePool.filter((ex) => ex.muscleGroups.includes(target));
    rawSelected = pickWithVariation(fallbackPool, desiredCount, previousSet, random);
  }

  const orderedSelected = orderExercisesForRecovery(rawSelected, formatMode === 'circuit');

  const selected = space
    ? orderedSelected.map((ex) => applySpaceToExercise(ex, space))
    : (structuredClone(orderedSelected) as Exercise[]);

  let timing: Pick<WorkoutSettings, 'workSec' | 'restSec' | 'rounds'> & { demoSpeed?: number };
  if (singleRoundPlan) {
    const overheadSec = 180 + singleRoundPlan.baseRestSec;
    const budgetSec = Math.max(durationMin * 60 - overheadSec, 240);
    const count = Math.max(1, selected.length);
    const fittedWorkSec =
      Math.round((budgetSec - Math.max(0, count - 1) * singleRoundPlan.baseRestSec) / count / 5) *
      5;
    const workSec = Math.min(60, Math.max(35, fittedWorkSec || singleRoundPlan.baseWorkSec));
    timing = {
      workSec,
      restSec: singleRoundPlan.baseRestSec,
      rounds: 1,
      ...(singleRoundPlan.demoSpeed !== undefined ? { demoSpeed: singleRoundPlan.demoSpeed } : {}),
    };
  } else {
    timing = computeStyleTiming(style, durationMin, selected.length);
  }

  const settings: WorkoutSettings = {
    ...currentSettings,
    ...timing,
    includeWarmup: true,
    includeCooldown: true,
  };

  const estimatedDurationSec =
    selected.length > 0
      ? computeTotalDuration(buildCircuitTimeline(selected, settings, space?.availableEquipment))
      : 0;

  const routineName =
    style === 'strength'
      ? `${durationMin} min • ${targetMeta.label}`
      : `${durationMin} min • ${WORKOUT_STYLE_LABELS[style]} • ${targetMeta.label}`;

  return {
    routineName,
    durationMin,
    target,
    style,
    formatMode,
    ...(space ? { spaceId: space.id, spaceName: space.name } : {}),
    exercises: selected,
    settings,
    estimatedDurationSec,
    matchingPoolSize: matchingPool.length,
  };
}
