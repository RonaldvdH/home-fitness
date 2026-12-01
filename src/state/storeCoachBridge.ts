/**
 * Timer-to-hardware coach bridge for workoutStore.
 * Encapsulates Web Audio cues, Web Speech announcements, and Screen Wake Lock
 * coordination so workoutStore stays focused on reactive state transitions.
 */

import type { WorkoutSettings, WorkoutStyle } from '../domain/schema';
import {
  resolveBreathCueAtSecond,
  resolveHalfwayCue,
  resolveTenSecondCue,
  shouldPlayTempoTick,
} from '../engine/audioCoaching';
import type { TimerCallbacks } from '../engine/timer';
import { resolveAudioTheme, type AudioCoach } from '../services/audio';
import type { VoiceCoach } from '../services/speech';
import type { WakeLockController } from '../services/wakeLock';

export interface CoachBridgeOptions {
  audio: AudioCoach;
  voice: VoiceCoach;
  wakeLock: WakeLockController;
  onTimerChange: () => void;
  onWorkoutComplete: () => void;
}

export interface CoachBridge {
  syncPreferences: (settings: WorkoutSettings, style: WorkoutStyle | undefined) => void;
  timerCallbacks: TimerCallbacks;
  onStart: () => void;
  onPauseOrReset: () => void;
  onStepNavigate: () => void;
  onVisibilityRunning: () => void;
  destroy: () => void;
}

export function createCoachBridge({
  audio,
  voice,
  wakeLock,
  onTimerChange,
  onWorkoutComplete,
}: CoachBridgeOptions): CoachBridge {
  const unsubscribeWakeLock = wakeLock.subscribe?.(onTimerChange) ?? (() => {});
  let tempoTicksEnabled = false;

  return {
    syncPreferences(settings, style) {
      audio.setEnabled(settings.soundEnabled);
      audio.setTheme(resolveAudioTheme(settings.audioTheme, style));
      voice.setEnabled(settings.voiceEnabled);
      tempoTicksEnabled = Boolean(settings.tempoTicksEnabled);
    },
    timerCallbacks: {
      onChange: (snap) => {
        if (snap.status !== 'running') {
          void wakeLock.release();
        }
        onTimerChange();
      },
      onCountdown: (sec) => {
        audio.beepCountdown();
        voice.announceCountdown(sec);
      },
      onSecondTick: (secRemaining, step) => {
        if (shouldPlayTempoTick(step, secRemaining, tempoTicksEnabled)) {
          audio.beepTempoTick?.();
        }
        const halfway = resolveHalfwayCue(step, secRemaining);
        if (halfway) {
          voice.announceCue?.(halfway.text, halfway.rate);
          return;
        }
        const tenSec = resolveTenSecondCue(step, secRemaining);
        if (tenSec) {
          voice.announceCue?.(tenSec.text, tenSec.rate);
          return;
        }
        const breath = resolveBreathCueAtSecond(step, secRemaining);
        if (breath) {
          voice.announceCue?.(breath.text, breath.rate);
        }
      },
      onStepStart: (step) => {
        if (step.phase === 'WORK') audio.beepWorkStart();
        else if (step.phase === 'REST') audio.beepRestStart();
        else audio.beepCountdown();
        voice.announceStep(step);
      },
      onComplete: () => {
        void wakeLock.release();
        audio.beepComplete();
        voice.announceComplete();
        onWorkoutComplete();
      },
    },
    onStart() {
      audio.unlock();
      voice.unlock?.();
      void wakeLock.acquire();
    },
    onPauseOrReset() {
      voice.cancel();
      void wakeLock.release();
    },
    onStepNavigate() {
      voice.cancel();
    },
    onVisibilityRunning() {
      wakeLock.handleVisibilityChange(true);
    },
    destroy() {
      unsubscribeWakeLock();
      audio.dispose();
      voice.cancel();
      void wakeLock.release();
    },
  };
}
