/**
 * Optional Web Speech API voice coaching service.
 * Announces exercise transitions, countdowns, and workout completion with safe fallback.
 */

import type { TimelineStep } from '../domain/schema';
import { buildStepAnnouncement, selectPreferredVoice } from '../engine/audioCoaching';

export interface VoiceCoach {
  isSupported: () => boolean;
  setEnabled: (enabled: boolean) => void;
  isEnabled: () => boolean;
  unlock?: () => void;
  announceStep: (step: TimelineStep) => void;
  announceCue?: (text: string, rate?: number) => void;
  announceCountdown: (sec: number) => void;
  announceComplete: () => void;
  testVoice: () => void;
  cancel: () => void;
}

function getSpeechSynthesis(): SpeechSynthesis | null {
  if (typeof window === 'undefined') return null;
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
    return null;
  }
  return window.speechSynthesis;
}

export function createVoiceCoach(initialEnabled = true): VoiceCoach {
  let enabled = initialEnabled;
  let cachedVoice: SpeechSynthesisVoice | null = null;
  let activeUtterance: SpeechSynthesisUtterance | null = null;
  let pendingSpeakTimer: ReturnType<typeof setTimeout> | null = null;

  function resolveBestVoice(synth: SpeechSynthesis): SpeechSynthesisVoice | null {
    if (cachedVoice) return cachedVoice;
    try {
      const voices = synth.getVoices();
      if (voices.length > 0) {
        cachedVoice = selectPreferredVoice(voices);
      }
    } catch {
      // Ignore voice enumeration errors in restricted environments.
    }
    return cachedVoice;
  }

  function clearPendingSpeak(): void {
    if (pendingSpeakTimer !== null) {
      clearTimeout(pendingSpeakTimer);
      pendingSpeakTimer = null;
    }
  }

  function speak(text: string, rate = 1.0): void {
    if (!enabled || !text) return;
    const synth = getSpeechSynthesis();
    if (!synth) return;

    clearPendingSpeak();

    const enqueue = () => {
      if (!enabled) return;
      try {
        if (synth.paused) synth.resume();
        const utterance = new SpeechSynthesisUtterance(text);
        const preferred = resolveBestVoice(synth);
        if (preferred) {
          utterance.voice = preferred;
          utterance.lang = preferred.lang;
        } else {
          utterance.lang = 'en-US';
        }
        utterance.rate = rate;
        utterance.pitch = 1;
        utterance.volume = 0.92;
        activeUtterance = utterance;
        const clearActive = () => {
          if (activeUtterance === utterance) activeUtterance = null;
        };
        utterance.addEventListener('end', clearActive, { once: true });
        utterance.addEventListener('error', clearActive, { once: true });
        synth.speak(utterance);
      } catch {
        // Ignore browser speech errors silently so workout timer is never interrupted.
      }
    };

    try {
      if (synth.speaking || synth.pending) {
        synth.cancel();
        // Android Chrome can silently drop an utterance queued in the same tick as cancel().
        pendingSpeakTimer = setTimeout(() => {
          pendingSpeakTimer = null;
          enqueue();
        }, 35);
      } else {
        enqueue();
      }
    } catch {
      // Ignore browser speech errors silently.
    }
  }

  return {
    isSupported() {
      return getSpeechSynthesis() !== null;
    },
    setEnabled(next: boolean) {
      enabled = next;
      if (!next) {
        this.cancel();
      }
    },
    isEnabled() {
      return enabled;
    },
    unlock() {
      const synth = getSpeechSynthesis();
      if (!synth) return;
      resolveBestVoice(synth);
      if (synth.paused) {
        try {
          synth.resume();
        } catch {
          // No-op
        }
      }
    },
    announceStep(step: TimelineStep) {
      const cue = buildStepAnnouncement(step);
      speak(cue.text, cue.rate);
    },
    announceCue(text: string, rate = 1.0) {
      speak(text, rate);
    },
    announceCountdown(sec: number) {
      if (sec <= 3 && sec >= 1) {
        speak(String(sec), 1.12);
      }
    },
    announceComplete() {
      speak('Workout complete. Great job!');
    },
    testVoice() {
      const prev = enabled;
      enabled = true;
      speak('Voice coaching ready. Three, two, one, go!');
      enabled = prev;
    },
    cancel() {
      clearPendingSpeak();
      activeUtterance = null;
      const synth = getSpeechSynthesis();
      if (synth) {
        try {
          synth.cancel();
        } catch {
          // No-op
        }
      }
    },
  };
}
