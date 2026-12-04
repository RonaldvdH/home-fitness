import { COOLDOWN_ITEMS, DEFAULT_EXERCISES, WARMUP_ITEMS } from './defaults';
import type { EquipmentTag, Exercise, TimelineStep, WorkoutSettings } from './schema';
import { selectCooldownItems, selectWarmupItems } from './warmupCooldown';

export const WARMUP_STEP_DURATION_SEC = 40;
export const WARMUP_DURATION_SEC = WARMUP_ITEMS.length * WARMUP_STEP_DURATION_SEC;
export const COOLDOWN_STEP_DURATION_SEC = 30;
export const COOLDOWN_DURATION_SEC = COOLDOWN_ITEMS.length * COOLDOWN_STEP_DURATION_SEC;

/**
 * Format seconds as MM:SS, clamping negative values to 00:00.
 */
export function formatMMSS(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * Compute total duration of a circuit timeline in seconds.
 */
export function computeTotalDuration(timeline: readonly TimelineStep[]): number {
  return timeline.reduce((acc, item) => acc + Math.max(0, item.duration || 0), 0);
}

function buildRestStep(
  nextEx: Exercise,
  settings: WorkoutSettings,
  round: number,
  id: string,
  prefix: 'Get Ready' | 'Rest & Prep',
): TimelineStep {
  const isWeighted =
    nextEx.equipment.kind === 'dumbbells' || nextEx.equipment.kind === 'kettlebell';
  return {
    phase: 'REST',
    duration: settings.restSec,
    round,
    totalRounds: settings.rounds,
    exercise: {
      id,
      name: `${prefix}: ${nextEx.name}`,
      muscleGroup: `Next: ${nextEx.muscleGroup}`,
      muscleGroups: [...nextEx.muscleGroups],
      durations: [...nextEx.durations],
      requiredEquipment: [...nextEx.requiredEquipment],
      styles: [...nextEx.styles],
      equipment: nextEx.equipment,
      animationType: nextEx.animationType,
      active: true,
      steps: [
        prefix === 'Get Ready'
          ? isWeighted
            ? 'Warm-up complete — grab your weights and get set for the first exercise.'
            : 'Warm-up complete — get into starting position on your mat or floor.'
          : isWeighted
            ? 'Set your weights down safely and shake out your forearms and shoulders.'
            : 'Shake out your arms and shoulders and catch your breath.',
        `Preview the form guide for ${nextEx.name}.`,
        isWeighted
          ? 'Take 3 deep breaths and pick up your weights on the 3-2-1 countdown.'
          : 'Take 3 deep breaths and get into position on the 3-2-1 countdown.',
      ],
      tip: nextEx.tip || 'Stay loose and keep your posture tall during rest.',
    },
  };
}

/**
 * Build the ordered list of WARM-UP, WORK, REST, and COOL-DOWN steps.
 * Warm-up and cool-down moves adapt deterministically to the active exercises' muscle focus
 * and available Space equipment. Pure function with no global state or DOM dependencies.
 */
export function buildCircuitTimeline(
  exercises: readonly Exercise[],
  settings: WorkoutSettings,
  availableEquipment?: readonly EquipmentTag[],
): TimelineStep[] {
  const activeExercises = exercises.filter((ex) => ex.active);
  const list: TimelineStep[] = [];

  if (settings.includeWarmup) {
    const warmupItems = selectWarmupItems(activeExercises, availableEquipment);
    for (const warmupExercise of warmupItems) {
      list.push({
        phase: 'WARM-UP',
        duration: WARMUP_STEP_DURATION_SEC,
        round: 0,
        totalRounds: settings.rounds,
        exercise: warmupExercise,
      });
    }
    if (activeExercises.length > 0 && settings.restSec > 0) {
      const firstEx = activeExercises[0]!;
      list.push(
        buildRestStep(firstEx, settings, 0, `rest-after-warmup-${firstEx.id}`, 'Get Ready'),
      );
    }
  }

  for (let r = 1; r <= settings.rounds; r++) {
    activeExercises.forEach((ex, idx) => {
      list.push({
        phase: 'WORK',
        duration: ex.workSecOverride ?? settings.workSec,
        round: r,
        totalRounds: settings.rounds,
        exercise: ex,
      });

      const isLastOfFinalRound = r === settings.rounds && idx === activeExercises.length - 1;

      if (!isLastOfFinalRound) {
        const nextEx =
          idx + 1 < activeExercises.length ? activeExercises[idx + 1]! : activeExercises[0]!;
        list.push(
          buildRestStep(
            nextEx,
            settings,
            r,
            `rest-before-${nextEx.id}-r${r}-${idx}`,
            'Rest & Prep',
          ),
        );
      }
    });
  }

  if (settings.includeCooldown) {
    const cooldownItems = selectCooldownItems(activeExercises, availableEquipment);
    for (const cooldownExercise of cooldownItems) {
      list.push({
        phase: 'COOL-DOWN',
        duration: COOLDOWN_STEP_DURATION_SEC,
        round: settings.rounds,
        totalRounds: settings.rounds,
        exercise: cooldownExercise,
      });
    }
  }

  if (list.length === 0) {
    const fallbackEx = DEFAULT_EXERCISES[0]!;
    list.push({
      phase: 'WORK',
      duration: settings.workSec || 40,
      round: 1,
      totalRounds: 1,
      exercise: fallbackEx,
    });
  }

  return list;
}
