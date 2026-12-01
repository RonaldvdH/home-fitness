/**
 * Pure eyes-free audio & voice coaching planner.
 * Computes spoken step announcements (with form tips and setup cues), smart halfway cues,
 * Pilates/Mobility breath cadence cues, rep-tempo tick timing, and natural voice ranking.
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

function trimToSingleSentence(text: string | undefined, maxChars = 115): string {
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
 * Build the spoken coaching announcement for the start of any timeline step.
 * - REST / Get Ready: announces the upcoming exercise + its form tip for setup.
 * - WORK / WARM-UP / COOL-DOWN: announces the exercise + concise first setup cue.
 */
export function buildStepAnnouncement(step: TimelineStep): SpokenCue {
  const calm = isCalmCoachingStep(step);
  const rate = calm ? 0.94 : 1.03;
  const cleanName = stripStepPrefix(step.exercise.name);

  if (step.phase === 'REST') {
    const isGetReady = /^Get Ready:/i.test(step.exercise.name);
    const tip = trimToSingleSentence(step.exercise.tip, 110);
    const intro = isGetReady
      ? `Get ready. ${cleanName}.`
      : calm
        ? `Transition. Next up: ${cleanName}.`
        : `Rest. Next up: ${cleanName}.`;
    return { text: tip ? `${intro} ${tip}` : intro, rate };
  }

  const setup = trimToSingleSentence(step.exercise.steps[0], 115);

  if (step.phase === 'WARM-UP') {
    const intro = `Warm up. ${cleanName}.`;
    return { text: setup ? `${intro} ${setup}` : intro, rate: 0.98 };
  }

  if (step.phase === 'COOL-DOWN') {
    const intro = `Cool down. ${cleanName}.`;
    return { text: setup ? `${intro} ${setup}` : intro, rate: 0.92 };
  }

  const intro = calm ? `${cleanName}.` : `Work. ${cleanName}.`;
  return { text: setup ? `${intro} ${setup}` : intro, rate };
}

/**
 * Determine whether a halfway cue should fire at `remainingSec` and return its text.
 * Fires once at the exact midpoint of steps >= 20s (never during REST).
 */
export function resolveHalfwayCue(step: TimelineStep, remainingSec: number): SpokenCue | null {
  if (step.phase === 'REST' || step.duration < 20) return null;
  const midpointSec = Math.floor(step.duration / 2);
  if (remainingSec !== midpointSec) return null;

  const calm = isCalmCoachingStep(step);
  const rate = calm ? 0.94 : 1.04;
  const combinedText = `${step.exercise.name} ${step.exercise.steps.join(' ')}`.toLowerCase();

  if (step.exercise.animationType === 'arm-circles' || /\breverse\b/.test(combinedText)) {
    return { text: 'Halfway! Reverse direction.', rate };
  }

  if (
    UNILATERAL_ANIMATIONS.has(step.exercise.animationType) ||
    /\b(each side|other side|switch sides?|both sides)\b/.test(combinedText)
  ) {
    return { text: 'Halfway! Switch sides.', rate };
  }

  return { text: calm ? 'Halfway there, stay smooth.' : 'Halfway there!', rate };
}

/**
 * Emit a brief "10 seconds left" push cue during WORK intervals >= 25 seconds.
 */
export function resolveTenSecondCue(step: TimelineStep, remainingSec: number): SpokenCue | null {
  if (step.phase !== 'WORK' || step.duration < 25 || remainingSec !== 10) return null;
  const calm = isCalmCoachingStep(step);
  return {
    text: calm ? 'Ten seconds left.' : 'Ten seconds left, keep going!',
    rate: calm ? 0.94 : 1.06,
  };
}

/**
 * Resolve periodic calm breath cues ("Inhale..." / "Exhale...") during Pilates & Mobility steps,
 * spaced to avoid colliding with step intros, halfway cues, or 3-2-1 countdowns.
 */
export function resolveBreathCueAtSecond(
  step: TimelineStep,
  remainingSec: number,
): SpokenCue | null {
  if (step.phase !== 'WORK' && step.phase !== 'COOL-DOWN') return null;
  if (!isCalmCoachingStep(step) || step.duration < 20) return null;

  const elapsedSec = step.duration - remainingSec;
  if (elapsedSec < 9 || remainingSec <= 5) return null;

  // Never collide with the halfway cue (+/- 2 seconds)
  const midpointSec = Math.floor(step.duration / 2);
  if (Math.abs(remainingSec - midpointSec) <= 2) return null;

  // Alternate calm Inhale / Exhale every 5 seconds starting at 9s elapsed
  const offset = elapsedSec - 9;
  if (offset % 5 !== 0) return null;

  const isInhale = (offset / 5) % 2 === 0;
  return {
    text: isInhale ? 'Inhale deeply.' : 'Exhale and engage.',
    rate: 0.9,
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
 * Pick the most natural-sounding English voice from a list of SpeechSynthesis voices.
 * Prefers natural/neural/enhanced local voices and avoids novelty or robotic voices.
 */
export function selectPreferredVoice<T extends VoiceCandidate>(voices: readonly T[]): T | null {
  if (voices.length === 0) return null;

  let best: T | null = null;
  let bestScore = -Infinity;

  for (const voice of voices) {
    // Only use on-device voices so offline/mobile browsers never silently fail on network TTS.
    if (voice.localService === false) continue;

    const lang = voice.lang.toLowerCase();
    const name = voice.name.toLowerCase();
    let score = 0;

    if (lang.startsWith('en-us') || lang.startsWith('en-gb')) score += 40;
    else if (lang.startsWith('en')) score += 25;
    else score -= 50;

    if (voice.localService) score += 15;
    if (/(natural|neural|enhanced|premium|siri)/.test(name)) score += 35;
    if (/(google us english|google uk english|samantha|daniel|karen|moira|aria|jenny)/.test(name)) {
      score += 25;
    }
    if (/(espeak|compact|whisper|zarvox|trinoids|bubbles|boing|albert)/.test(name)) {
      score -= 40;
    }
    if (voice.default) score += 5;

    if (score > bestScore) {
      bestScore = score;
      best = voice;
    }
  }

  return bestScore > 0 ? best : null;
}
