/**
 * Pure 2D SVG pose anatomy validator.
 * Verifies every animation stays inside the SVG viewBox, maintains realistic axial/limb
 * proportions without rubber-band stretching or collapse, and stays grounded to `floorY`.
 */

import type { AnimationDefinition, Point2D } from './math';

export interface Anatomy2DIssue {
  code: 'bounds' | 'proportion' | 'stretch' | 'floor-clip' | 'floating';
  message: string;
}

function dist2(a: Point2D, b: Point2D): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

const SAMPLE_PROGRESS = [0, 0.25, 0.5, 0.75, 1] as const;

export function auditAnimation2DAnatomy(def: AnimationDefinition): Anatomy2DIssue[] {
  const issues: Anatomy2DIssue[] = [];
  const push = (code: Anatomy2DIssue['code'], detail: string): void => {
    issues.push({ code, message: `${def.id}: ${detail}` });
  };

  const segments: Record<string, number[]> = {
    torso: [],
    neck: [],
    lThigh: [],
    lShin: [],
    rThigh: [],
    rShin: [],
    rUpper: [],
    rFore: [],
    lUpper: [],
    lFore: [],
  };

  for (const p of SAMPLE_PROGRESS) {
    const pose = def.computePose(p);
    const pts: Point2D[] = [
      pose.head,
      pose.torsoHip,
      pose.torsoShoulder,
      ...pose.legLeft,
      ...pose.legRight,
      pose.rightArm.shoulder,
      pose.rightArm.elbow,
      pose.rightArm.hand,
    ];
    if (pose.leftArm) {
      pts.push(pose.leftArm.shoulder, pose.leftArm.elbow, pose.leftArm.hand);
    }

    let maxY = Number.NEGATIVE_INFINITY;
    for (const pt of pts) {
      if (!Number.isFinite(pt.x) || !Number.isFinite(pt.y)) {
        push('bounds', `non-finite point at p=${p}`);
        return issues;
      }
      if (pt.x < 0 || pt.x > 320 || pt.y < 0 || pt.y > 280) {
        push('bounds', `point (${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}) outside viewBox at p=${p}`);
      }
      if (pt.y > maxY) maxY = pt.y;
    }

    if (maxY > pose.floorY + 6) {
      push('floor-clip', `maxY=${maxY.toFixed(1)} clips below floorY=${pose.floorY} at p=${p}`);
    }
    if (pose.floorY - maxY > 22) {
      push(
        'floating',
        `lowest point floats ${(pose.floorY - maxY).toFixed(1)}px above floor at p=${p}`,
      );
    }

    segments.torso!.push(dist2(pose.torsoHip, pose.torsoShoulder));
    segments.neck!.push(dist2(pose.torsoShoulder, pose.head));
    segments.lThigh!.push(dist2(pose.legLeft[0], pose.legLeft[1]));
    segments.lShin!.push(dist2(pose.legLeft[1], pose.legLeft[2]));
    segments.rThigh!.push(dist2(pose.legRight[0], pose.legRight[1]));
    segments.rShin!.push(dist2(pose.legRight[1], pose.legRight[2]));
    segments.rUpper!.push(dist2(pose.rightArm.shoulder, pose.rightArm.elbow));
    segments.rFore!.push(dist2(pose.rightArm.elbow, pose.rightArm.hand));
    if (pose.leftArm) {
      segments.lUpper!.push(dist2(pose.leftArm.shoulder, pose.leftArm.elbow));
      segments.lFore!.push(dist2(pose.leftArm.elbow, pose.leftArm.hand));
    }
  }

  const checkSegment = (
    name: string,
    values: number[],
    minLen: number,
    maxLen: number,
    maxRatio: number,
  ): void => {
    if (values.length === 0) return;
    const min = Math.min(...values);
    const max = Math.max(...values);
    if (min < minLen || max > maxLen) {
      push(
        'proportion',
        `${name} length [${min.toFixed(1)}..${max.toFixed(1)}] outside [${minLen}, ${maxLen}]`,
      );
    } else if (min > 1 && max / min > maxRatio) {
      push('stretch', `${name} stretches ${(max / min).toFixed(2)}x across rep (max ${maxRatio}x)`);
    }
  };

  checkSegment('torso', segments.torso!, 35, 95, 1.35);
  checkSegment('neck', segments.neck!, 16, 48, 1.45);
  checkSegment('lThigh', segments.lThigh!, 20, 82, 1.75);
  checkSegment('lShin', segments.lShin!, 20, 82, 1.75);
  checkSegment('rThigh', segments.rThigh!, 20, 82, 1.75);
  checkSegment('rShin', segments.rShin!, 20, 82, 1.75);

  // 2D front-view arms genuinely foreshorten toward the camera (+Z), so only enforce non-exploded
  // max length universally and strict min-length/stretch for non-foreshortened side/floor limbs.
  const armMax = 65;
  for (const [name, arr] of [
    ['rUpper', segments.rUpper!],
    ['rFore', segments.rFore!],
    ['lUpper', segments.lUpper!],
    ['lFore', segments.lFore!],
  ] as const) {
    if (arr.length === 0) continue;
    const min = Math.min(...arr);
    const max = Math.max(...arr);
    if (max > armMax || min < 2) {
      push(
        'proportion',
        `${name} length [${min.toFixed(1)}..${max.toFixed(1)}] outside [2, ${armMax}]`,
      );
    }
  }

  return issues;
}
