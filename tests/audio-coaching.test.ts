import { describe, expect, it, vi } from 'vitest';
import { DEFAULT_EXERCISES, WARMUP_ITEMS } from '../src/domain/defaults';
import type { TimelineStep } from '../src/domain/schema';
import {
  buildStepAnnouncement,
  resolveBreathCueAtSecond,
  resolveHalfwayCue,
  resolveTenSecondCue,
  selectPreferredVoice,
  shouldPlayTempoTick,
} from '../src/engine/audioCoaching';
import { createWorkoutTimer, type TimerClock } from '../src/engine/timer';

function makeStep(overrides: Partial<TimelineStep> = {}): TimelineStep {
  return {
    phase: 'WORK',
    duration: 40,
    round: 1,
    totalRounds: 3,
    exercise: DEFAULT_EXERCISES[0]!,
    ...overrides,
  };
}

describe('Eyes-free Audio & Voice Coaching Engine', () => {
  it('reads form tips during Rest / Get Ready and setup instructions at Work start without redundant prefixes', () => {
    const getReadyStep = makeStep({
      phase: 'REST',
      duration: 20,
      exercise: {
        ...DEFAULT_EXERCISES[0]!,
        name: 'Get Ready: Dumbbell Overhead Shoulder Press',
        tip: 'Keep ribs stacked over hips and avoid arching your lower back.',
      },
    });
    const restCue = buildStepAnnouncement(getReadyStep);
    expect(restCue.text).toContain('Get ready. Dumbbell Overhead Shoulder Press.');
    expect(restCue.text).toContain('Keep ribs stacked over hips');
    expect(restCue.text).not.toContain('Get Ready:');

    const workCue = buildStepAnnouncement(makeStep());
    expect(workCue.text).toContain(`Work. ${DEFAULT_EXERCISES[0]!.name}.`);
    expect(workCue.text).toContain(DEFAULT_EXERCISES[0]!.steps[0]!.slice(0, 25));
  });

  it('emits smart halfway cues (Switch sides / Reverse direction / Halfway there) only at the midpoint of >=20s steps', () => {
    const standardStep = makeStep({ duration: 40 });
    expect(resolveHalfwayCue(standardStep, 21)).toBeNull();
    expect(resolveHalfwayCue(standardStep, 20)?.text).toBe('Halfway there!');
    expect(resolveHalfwayCue(standardStep, 19)).toBeNull();

    // Unilateral / split exercise -> "Switch sides."
    const splitStep = makeStep({
      duration: 40,
      exercise: {
        ...DEFAULT_EXERCISES[0]!,
        name: 'Side-Lying Leg Lifts',
        animationType: 'side-leg-lift',
        styles: ['pilates'],
      },
    });
    expect(resolveHalfwayCue(splitStep, 20)?.text).toBe('Halfway! Switch sides.');

    // Arm Circles warm-up -> "Reverse direction."
    const armCirclesStep = makeStep({
      phase: 'WARM-UP',
      duration: 40,
      exercise: WARMUP_ITEMS[0]!,
    });
    expect(resolveHalfwayCue(armCirclesStep, 20)?.text).toBe('Halfway! Reverse direction.');

    // Never fires during REST or short steps
    expect(resolveHalfwayCue(makeStep({ phase: 'REST', duration: 20 }), 10)).toBeNull();
    expect(resolveHalfwayCue(makeStep({ duration: 15 }), 7)).toBeNull();

    // 10-second finish cue fires at 10s remaining on WORK steps >= 25s
    expect(resolveTenSecondCue(standardStep, 10)?.text).toBe('Ten seconds left, keep going!');
    expect(resolveTenSecondCue(splitStep, 10)?.text).toBe('Ten seconds left.');
    expect(resolveTenSecondCue(makeStep({ phase: 'REST', duration: 30 }), 10)).toBeNull();
    expect(resolveTenSecondCue(makeStep({ duration: 20 }), 10)).toBeNull();
  });

  it('spaces calm Pilates/Mobility breath cues cleanly away from intro, halfway, and countdown', () => {
    const pilatesStep = makeStep({
      duration: 45,
      exercise: {
        ...DEFAULT_EXERCISES[0]!,
        name: 'The Hundred',
        styles: ['pilates'],
      },
    });

    // At 9s elapsed (36s remaining) -> Inhale; at 14s elapsed (31s remaining) -> Exhale
    expect(resolveBreathCueAtSecond(pilatesStep, 36)?.text).toContain('Inhale');
    expect(resolveBreathCueAtSecond(pilatesStep, 31)?.text).toContain('Exhale');

    // Within +/- 2s of midpoint (22s) -> suppressed so it never collides with halfway cue
    expect(resolveBreathCueAtSecond(pilatesStep, 22)).toBeNull();
    expect(resolveBreathCueAtSecond(pilatesStep, 21)).toBeNull();

    // Suppressed during final 5 seconds and for Strength exercises
    expect(resolveBreathCueAtSecond(pilatesStep, 4)).toBeNull();
    expect(resolveBreathCueAtSecond(makeStep({ duration: 45 }), 36)).toBeNull();
  });

  it('fires gentle rep-tempo metronome ticks every 2s during WORK and pauses for the 3-2-1 countdown', () => {
    const workStep = makeStep({ duration: 40 });
    expect(shouldPlayTempoTick(workStep, 38, false)).toBe(false);
    expect(shouldPlayTempoTick(workStep, 40, true)).toBe(false);
    expect(shouldPlayTempoTick(workStep, 39, true)).toBe(false);
    expect(shouldPlayTempoTick(workStep, 38, true)).toBe(true);
    expect(shouldPlayTempoTick(workStep, 36, true)).toBe(true);
    expect(shouldPlayTempoTick(workStep, 4, true)).toBe(true);
    expect(shouldPlayTempoTick(workStep, 3, true)).toBe(false);
    expect(shouldPlayTempoTick(workStep, 2, true)).toBe(false);
    expect(shouldPlayTempoTick(makeStep({ phase: 'REST', duration: 20 }), 16, true)).toBe(false);
  });

  it('auto-selects the highest quality natural local English voice', () => {
    const chosen = selectPreferredVoice([
      { name: 'eSpeak English', lang: 'en-US', localService: true },
      { name: 'French Default', lang: 'fr-FR', localService: true, default: true },
      { name: 'Microsoft Aria Online (Natural)', lang: 'en-US', localService: false },
      { name: 'Samantha (Enhanced)', lang: 'en-US', localService: true },
    ]);
    expect(chosen?.name).toBe('Samantha (Enhanced)');
  });

  it('invokes timer onSecondTick exactly once per integer second while running', () => {
    let nowMs = 1000;
    const tickRef: { fn: (() => void) | null } = { fn: null };
    const clock: TimerClock = {
      now: () => nowMs,
      setInterval: (fn) => {
        tickRef.fn = fn;
        return 1 as unknown as ReturnType<typeof setInterval>;
      },
      clearInterval: () => {
        tickRef.fn = null;
      },
    };

    const onSecondTick = vi.fn();
    const timer = createWorkoutTimer(
      [makeStep({ duration: 40 })],
      { onChange: () => {}, onSecondTick },
      clock,
    );

    timer.start();
    // Multiple 200ms polls within the same second only trigger onSecondTick once
    nowMs += 200;
    tickRef.fn?.();
    nowMs += 200;
    tickRef.fn?.();
    expect(onSecondTick).not.toHaveBeenCalled(); // still at 40s (initial second)

    nowMs += 800; // 1200ms elapsed -> 39s remaining
    tickRef.fn?.();
    nowMs += 200; // 1400ms elapsed -> still 39s remaining
    tickRef.fn?.();
    expect(onSecondTick).toHaveBeenCalledTimes(1);
    expect(onSecondTick).toHaveBeenCalledWith(39, expect.objectContaining({ phase: 'WORK' }));

    timer.destroy();
  });
});
