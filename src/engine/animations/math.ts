/**
 * Pure 2D animation types, easing math, and shared standing base geometry.
 * Zero DOM or Preact dependencies.
 */

import type { AnimationId } from '../../domain/schema';

export interface Point2D {
  x: number;
  y: number;
}

export interface ArmPose {
  shoulder: Point2D;
  elbow: Point2D;
  hand: Point2D;
  dumbbellAngleDeg: number;
  /** Optional horizontal foreshortening (0.25..1) to depict wrist supination/pronation. */
  dumbbellScaleX?: number;
}

export interface AthletePose {
  floorY: number;
  head: Point2D;
  torsoHip: Point2D;
  torsoShoulder: Point2D;
  clavicleStart: Point2D;
  clavicleEnd: Point2D;
  legLeft: [Point2D, Point2D, Point2D];
  legRight: [Point2D, Point2D, Point2D];
  footLeft: [Point2D, Point2D] | null;
  footRight: [Point2D, Point2D];
  leftArm: ArmPose | null;
  rightArm: ArmPose;
  /** Hide the left dumbbell when both hands grip a single shared weight (e.g., Russian twists). */
  hideLeftDumbbell?: boolean;
  motionGuidePath: string;
}

export interface AnimationDefinition {
  id: AnimationId;
  label: string;
  view: 'front' | 'side' | 'floor';
  cues: readonly [lift: string, peak: string, lower: string, reset: string];
  /** Optional 4-phase breath pacing cues for Pilates & Mobility exercises. */
  breathCues?: readonly [string, string, string, string];
  computePose: (progress: number) => AthletePose;
}

export { getCueIndex, getSmoothCycle, lerp, smoothstep } from '../math';

/**
 * Evaluate a 2D quadratic Bezier curve matching SVG `M p0 Q ctrl p1`.
 */
export function quadBezier(p0: Point2D, ctrl: Point2D, p1: Point2D, t: number): Point2D {
  const inv = 1 - t;
  return {
    x: inv * inv * p0.x + 2 * inv * t * ctrl.x + t * t * p1.x,
    y: inv * inv * p0.y + 2 * inv * t * ctrl.y + t * t * p1.y,
  };
}

export const STANDING_BASE = {
  floorY: 248,
  head: { x: 160, y: 62 },
  torsoHip: { x: 160, y: 158 },
  torsoShoulder: { x: 160, y: 92 },
  clavicleStart: { x: 140, y: 94 },
  clavicleEnd: { x: 180, y: 94 },
  legLeft: [
    { x: 160, y: 158 },
    { x: 144, y: 202 },
    { x: 138, y: 246 },
  ] as [Point2D, Point2D, Point2D],
  legRight: [
    { x: 160, y: 158 },
    { x: 176, y: 202 },
    { x: 182, y: 246 },
  ] as [Point2D, Point2D, Point2D],
  footLeft: [
    { x: 128, y: 246 },
    { x: 142, y: 246 },
  ] as [Point2D, Point2D],
  footRight: [
    { x: 178, y: 246 },
    { x: 192, y: 246 },
  ] as [Point2D, Point2D],
};

export const DEFAULT_CUES = [
  'Lift / Drive',
  'Peak Squeeze',
  'Controlled Lower',
  'Reset Position',
] as const;
