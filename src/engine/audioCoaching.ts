/**
 * Pure eyes-free audio & voice coaching planner.
 * Uses short, plain American English cues tailored for non-native speakers:
 * - Rest / Get Ready: exercise name + concise form tip only (fits easily in rest time).
 * - Work start: exercise name (+ one calm breath cue for Pilates/Mobility, no endless repeats).
 * - Midpoint: "Halfway." / "Halfway. Switch sides." / "Halfway. Change direction."
 * - 10 seconds left: "10 seconds left."
 * Zero DOM, Web Speech, or UI dependencies.
 */

import type { AnimationId, TimelineStep } from '../domain/schema';

export interface VoiceCandidate {
  name: string;
  lang: string;
  localService?: boolean;
  default?: boolean;
}

export interface SpokenCue {
  text: string;
  rate: number;
}

const UNILATERAL_ANIMATIONS: ReadonlySet<AnimationId> = new Set<AnimationId>([
  'side-leg-lift',
  'clam-shell',
  'single-leg-stretch',
  'reverse-lunge',
  'bird-dog',
  'dead-bug',
  'worlds-greatest-stretch',
  'cross-body-stretch',
]);

export function isCalmCoachingStep(step: TimelineStep): boolean {
  const { styles } = step.exercise;
  return (
    !styles.includes('strength') && (styles.includes('pilates') || styles.includes('mobility'))
  );
}

function stripStepPrefix(name: string): string {
  return name.replace(/^(?:Rest & Prep|Get Ready|Warm-Up|Cool-Down):\s*/i, '').trim();
}

function trimToSingleSentence(text: string | undefined, maxChars = 95): string {
  if (!text) return '';
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return '';
  const firstSentenceMatch = cleaned.match(/^[^.!?]+[.!?]?/);
  const sentence = (firstSentenceMatch ? firstSentenceMatch[0] : cleaned).trim();
  if (sentence.length <= maxChars) return sentence;
  const cut = sentence.slice(0, maxChars).replace(/\s+\S*$/, '');
  return `${cut}.`;
}

/**
 * Build a short, plain-English spoken announcement for the start of a step.
 * - REST / Get Ready: announces the upcoming exercise + its pro form tip only.
 * - WORK: concise exercise name (plus one calm breath cue for Pilates/Mobility).
 * - WARM-UP / COOL-DOWN: concise phase + exercise name.
 */
export function buildStepAnnouncement(step: TimelineStep): SpokenCue {
  const calm = isCalmCoachingStep(step);
  const rate = calm ? 0.94 : 1.0;
  const cleanName = stripStepPrefix(step.exercise.name);

  if (step.phase === 'REST') {
    const tip = trimToSingleSentence(step.exercise.tip, 95);
    return { text: tip ? `Next: ${cleanName}. ${tip}` : `Next: ${cleanName}.`, rate };
  }

  if (step.phase === 'WARM-UP') {
    return { text: `Warm up. ${cleanName}.`, rate: 0.98 };
  }

  if (step.phase === 'COOL-DOWN') {
    return { text: `Cool down. ${cleanName}.`, rate: 0.92 };
  }

  if (calm) {
    return { text: `${cleanName}. Breathe in, breathe out.`, rate };
  }

  return { text: `${cleanName}. Go!`, rate };
}

/**
 * Emit a single short halfway cue at the midpoint of steps >= 20s (never during REST).
 */
export function resolveHalfwayCue(step: TimelineStep, remainingSec: number): SpokenCue | null {
  if (step.phase === 'REST' || step.duration < 20) return null;
  const midpointSec = Math.floor(step.duration / 2);
  if (remainingSec !== midpointSec) return null;

  const calm = isCalmCoachingStep(step);
  const rate = calm ? 0.94 : 1.0;
  const combinedText = `${step.exercise.name} ${step.exercise.steps.join(' ')}`.toLowerCase();

  if (step.exercise.animationType === 'arm-circles' || /\breverse\b/.test(combinedText)) {
    return { text: 'Halfway. Change direction.', rate };
  }

  if (
    UNILATERAL_ANIMATIONS.has(step.exercise.animationType) ||
    /\b(each side|other side|switch sides?|both sides)\b/.test(combinedText)
  ) {
    return { text: 'Halfway. Switch sides.', rate };
  }

  return { text: 'Halfway.', rate };
}

/**
 * Emit a single simple "10 seconds left." cue during WORK intervals >= 25 seconds.
 */
export function resolveTenSecondCue(step: TimelineStep, remainingSec: number): SpokenCue | null {
  if (step.phase !== 'WORK' || step.duration < 25 || remainingSec !== 10) return null;
  const calm = isCalmCoachingStep(step);
  return {
    text: '10 seconds left.',
    rate: calm ? 0.94 : 1.02,
  };
}

/**
 * Determine whether a gentle rep-tempo metronome tick should play at `remainingSec`.
 * Plays every 2 seconds during WORK when enabled, pausing for the final 3-2-1 countdown.
 */
export function shouldPlayTempoTick(
  step: TimelineStep,
  remainingSec: number,
  tempoTicksEnabled: boolean,
): boolean {
  if (!tempoTicksEnabled || step.phase !== 'WORK') return false;
  if (remainingSec <= 3 || remainingSec >= step.duration) return false;
  const elapsedSec = step.duration - remainingSec;
  return elapsedSec > 0 && elapsedSec % 2 === 0;
}

/**
 * Pick one consistent, simple local American English (`en-US`) voice so voice identity
 * never shifts mid-workout and works reliably offline.
 */
export function selectPreferredVoice<T extends VoiceCandidate>(voices: readonly T[]): T | null {
  const localVoices = voices.filter((v) => v.localService !== false);
  if (localVoices.length === 0) return null;

  const usVoices = localVoices.filter((v) =>
    v.lang.toLowerCase().replace('_', '-').startsWith('en-us'),
  );
  const pool =
    usVoices.length > 0
      ? usVoices
      : localVoices.filter((v) => v.lang.toLowerCase().startsWith('en'));

  if (pool.length === 0) return null;

  let best: T | null = null;
  let bestScore = -Infinity;

  for (const voice of pool) {
    const name = voice.name.toLowerCase();
    let score = 10;

    if (voice.default) score += 20;
    if (/(samantha|google us english|aria|jenny|ava|allison|alex)/.test(name)) score += 25;
    if (/(natural|neural|enhanced)/.test(name)) score += 20;
    if (/(espeak|compact|whisper|zarvox|trinoids|bubbles|boing|albert)/.test(name)) {
      score -= 40;
    }

    if (score > bestScore) {
      bestScore = score;
      best = voice;
    }
  }

  return best;
}
