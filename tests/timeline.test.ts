import { describe, expect, it } from 'vitest';
import { DEFAULT_EXERCISES } from '../src/domain/defaults';
import { DEFAULT_SETTINGS } from '../src/domain/schema';
import { buildCircuitTimeline, computeTotalDuration, formatMMSS } from '../src/domain/timeline';

describe('formatMMSS', () => {
  it('formats zero and positive seconds with leading zeros', () => {
    expect(formatMMSS(0)).toBe('00:00');
    expect(formatMMSS(5)).toBe('00:05');
    expect(formatMMSS(65)).toBe('01:05');
    expect(formatMMSS(900)).toBe('15:00');
  });

  it('clamps negative values to 00:00', () => {
    expect(formatMMSS(-12)).toBe('00:00');
  });
});

describe('buildCircuitTimeline', () => {
  it('builds warm-up, alternating work/rest rounds, and cool-down', () => {
    const timeline = buildCircuitTimeline(DEFAULT_EXERCISES, {
      ...DEFAULT_SETTINGS,
      workSec: 40,
      restSec: 20,
      rounds: 2,
      includeWarmup: true,
      includeCooldown: true,
    });

    const warmupSteps = timeline.filter((s) => s.phase === 'WARM-UP');
    expect(warmupSteps).toHaveLength(3);
    expect(warmupSteps.map((s) => s.duration)).toEqual([40, 40, 40]);
    expect(warmupSteps.map((s) => s.exercise.animationType)).toEqual([
      'arm-circles',
      'torso-twist',
      'overhead-reach',
    ]);
    expect(warmupSteps.every((s) => s.exercise.equipment.kind === 'bodyweight')).toBe(true);
    const cooldownSteps = timeline.filter((s) => s.phase === 'COOL-DOWN');
    expect(cooldownSteps).toHaveLength(2);
    expect(cooldownSteps.map((s) => s.duration)).toEqual([30, 30]);
    expect(cooldownSteps.map((s) => s.exercise.animationType)).toEqual([
      'cross-body-stretch',
      'tricep-stretch',
    ]);
    expect(cooldownSteps.every((s) => s.exercise.equipment.kind === 'bodyweight')).toBe(true);

    const workSteps = timeline.filter((s) => s.phase === 'WORK');
    const restSteps = timeline.filter((s) => s.phase === 'REST');
    expect(workSteps).toHaveLength(8);
    expect(restSteps).toHaveLength(8);
    // Step right after the 3 warm-up drills is a Get Ready prep transition for exercise 1
    expect(timeline[3]?.phase).toBe('REST');
    expect(timeline[3]?.duration).toBe(20);
    expect(timeline[3]?.exercise.name).toBe(`Get Ready: ${DEFAULT_EXERCISES[0]!.name}`);
    expect(timeline[4]?.phase).toBe('WORK');
    expect(timeline[4]?.exercise.id).toBe(DEFAULT_EXERCISES[0]!.id);
  });

  it('adapts warm-up and cool-down to lower-body, abs, and full-body workouts while respecting Space equipment', () => {
    const baseSettings = {
      ...DEFAULT_SETTINGS,
      rounds: 1,
      includeWarmup: true,
      includeCooldown: true,
    };
    const lowerEx = { ...DEFAULT_EXERCISES[0]!, id: 'ex-lower', muscleGroups: ['lower' as const] };
    const absEx = { ...DEFAULT_EXERCISES[0]!, id: 'ex-abs', muscleGroups: ['abs' as const] };

    // Lower body with floor available
    const lowerTimeline = buildCircuitTimeline([lowerEx], baseSettings, ['dumbbells', 'floor']);
    expect(
      lowerTimeline.filter((s) => s.phase === 'WARM-UP').map((s) => s.exercise.animationType),
    ).toEqual(['hip-circles', 'knee-hug-march', 'worlds-greatest-stretch']);
    expect(
      lowerTimeline.filter((s) => s.phase === 'COOL-DOWN').map((s) => s.exercise.animationType),
    ).toEqual(['quad-stretch', 'hamstring-fold']);

    // Lower body without floor available -> swaps World's Greatest Stretch to standing Torso Twists
    const lowerNoFloor = buildCircuitTimeline([lowerEx], baseSettings, ['dumbbells']);
    expect(
      lowerNoFloor.filter((s) => s.phase === 'WARM-UP').map((s) => s.exercise.animationType),
    ).toEqual(['hip-circles', 'knee-hug-march', 'torso-twist']);

    // Abs & Core with floor vs without floor
    const absTimeline = buildCircuitTimeline([absEx], baseSettings, ['floor']);
    expect(
      absTimeline.filter((s) => s.phase === 'WARM-UP').map((s) => s.exercise.animationType),
    ).toEqual(['cat-cow', 'torso-twist', 'hip-circles']);
    expect(
      absTimeline.filter((s) => s.phase === 'COOL-DOWN').map((s) => s.exercise.animationType),
    ).toEqual(['cobra-stretch', 'childs-pose']);

    const absNoFloor = buildCircuitTimeline([absEx], baseSettings, ['wall']);
    expect(
      absNoFloor.filter((s) => s.phase === 'WARM-UP').map((s) => s.exercise.animationType),
    ).toEqual(['overhead-reach', 'torso-twist', 'hip-circles']);
    expect(
      absNoFloor.filter((s) => s.phase === 'COOL-DOWN').map((s) => s.exercise.animationType),
    ).toEqual(['chest-opener', 'hamstring-fold']);

    // Full Body (mixed upper + lower + abs)
    const fullTimeline = buildCircuitTimeline(
      [DEFAULT_EXERCISES[0]!, lowerEx, absEx],
      baseSettings,
      ['floor'],
    );
    expect(
      fullTimeline.filter((s) => s.phase === 'WARM-UP').map((s) => s.exercise.animationType),
    ).toEqual(['arm-circles', 'hip-circles', 'worlds-greatest-stretch']);
    expect(
      fullTimeline.filter((s) => s.phase === 'COOL-DOWN').map((s) => s.exercise.animationType),
    ).toEqual(['hamstring-fold', 'chest-opener']);
  });

  it('honors per-exercise workSecOverride when present', () => {
    const custom = [{ ...DEFAULT_EXERCISES[0]!, workSecOverride: 55 }, DEFAULT_EXERCISES[1]!];

    const timeline = buildCircuitTimeline(custom, {
      ...DEFAULT_SETTINGS,
      workSec: 30,
      restSec: 15,
      rounds: 1,
      includeWarmup: false,
      includeCooldown: false,
    });

    expect(timeline[0]?.duration).toBe(55);
    expect(timeline[1]?.duration).toBe(15);
    expect(timeline[2]?.duration).toBe(30);
    expect(computeTotalDuration(timeline)).toBe(100);
  });

  it('skips inactive exercises and falls back if none are active', () => {
    const inactive = DEFAULT_EXERCISES.map((ex) => ({ ...ex, active: false }));
    const timeline = buildCircuitTimeline(inactive, {
      ...DEFAULT_SETTINGS,
      workSec: 40,
      restSec: 20,
      rounds: 1,
      includeWarmup: false,
      includeCooldown: false,
    });

    expect(timeline).toHaveLength(1);
    expect(timeline[0]?.phase).toBe('WORK');
  });
});
