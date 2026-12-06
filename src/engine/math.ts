/**
 * Pure shared animation timing and interpolation math used by both 2D and 3D engines.
 * Zero DOM, WebGL, Three.js, or Preact dependencies.
 */

/** Linear interpolation between a and b. */
export function lerp(a: number, b: number, p: number): number {
  return a + (b - a) * p;
}

/** Smooth Hermite interpolation clamped to [0, 1] over [edge0, edge1]. */
export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Smooth cubic ease-in-out wave [0 -> 1 -> 0] with brief peak and bottom pauses.
 * @param t Normalized cycle time in [0, 1)
 */
export function getSmoothCycle(t: number): number {
  const clamped = ((t % 1) + 1) % 1;
  if (clamped < 0.45) {
    const u = clamped / 0.45;
    return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  }
  if (clamped < 0.55) {
    return 1;
  }
  if (clamped < 0.95) {
    const u = (clamped - 0.55) / 0.4;
    const ease = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
    return 1 - ease;
  }
  return 0;
}

/** Map normalized cycle time in [0, 1) to the active 4-phase rep cue index. */
export function getCueIndex(t: number): 0 | 1 | 2 | 3 {
  const clamped = ((t % 1) + 1) % 1;
  if (clamped < 0.45) return 0;
  if (clamped < 0.55) return 1;
  if (clamped < 0.95) return 2;
  return 3;
}
