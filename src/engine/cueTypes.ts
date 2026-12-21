/**
 * Shared leaf types for 4-phase rep cues and breath cues.
 * Zero internal imports so cue submodule files stay acyclic.
 */

export interface AnimationCueMetadata {
  readonly cues: readonly [string, string, string, string];
  readonly breathCues?: readonly [string, string, string, string];
}
