/**
 * Pure `RigPose3D` -> humanoid skeleton retargeting planner (ADR-0008).
 * Converts anatomical joint coordinates into orthonormal pelvis/chest/head bases,
 * unit limb bone directions, and 2-pose hand grip states (`closed-grip` vs `open-flat`).
 * Zero DOM, WebGL, or Three.js dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { cross3, dot3, len3, normalize3, scale3, sub3, v3 } from './ik';
import { RIG_DIMENSIONS, type PropSpec3D, type RigPose3D, type Vec3 } from './types';

export type HandGripPose = 'closed-grip' | 'open-flat';

/** Orthonormal right-handed basis matching glTF/Three.js character space (+X left, +Y up, +Z forward). */
export interface Basis3D {
  left: Vec3;
  up: Vec3;
  forward: Vec3;
}

export interface LimbDirections3D {
  leftUpperArm: Vec3;
  leftForearm: Vec3;
  rightUpperArm: Vec3;
  rightForearm: Vec3;
  leftThigh: Vec3;
  leftShin: Vec3;
  leftFoot: Vec3;
  rightThigh: Vec3;
  rightShin: Vec3;
  rightFoot: Vec3;
}

export interface RetargetFrame3D {
  pelvisPosition: Vec3;
  pelvisBasis: Basis3D;
  chestBasis: Basis3D;
  headBasis: Basis3D;
  limbDirs: LimbDirections3D;
  leftDumbbellAxis: Vec3;
  rightDumbbellAxis: Vec3;
  handGrip: HandGripPose;
  lowestSupportY: number;
  /** True when the torso is upright and at least one foot is planted near y = 0. */
  isStandingUpright: boolean;
  /** True when face-down with hands supporting body near the floor (push-ups, planks, bird-dog). */
  isProneHandsOnFloor: boolean;
}

/**
 * Keep upper arms from clipping into the torso/hips when hanging at rest,
 * or into the head/ears during narrow overhead moves (e.g. overhead tricep extensions).
 * `sideSign` is +1 for left arm (+chest.left), -1 for right arm (-chest.left).
 */
function enforceArmClearance(armDir: Vec3, chest: Basis3D, sideSign: 1 | -1): Vec3 {
  const upComp = dot3(armDir, chest.up);
  const fwdComp = dot3(armDir, chest.forward);
  const outComp = dot3(armDir, chest.left) * sideSign;

  let minOut = -1;
  if (upComp < -0.45 && Math.abs(fwdComp) < 0.55) {
    minOut = 0.24;
  } else if (upComp > 0.72 && Math.abs(fwdComp) < 0.5) {
    minOut = 0.26;
  }

  if (minOut > 0 && outComp < minOut) {
    const push = minOut - outComp;
    return normalize3(
      {
        x: armDir.x + chest.left.x * sideSign * push,
        y: armDir.y + chest.left.y * sideSign * push,
        z: armDir.z + chest.left.z * sideSign * push,
      },
      armDir,
    );
  }
  return armDir;
}

/**
 * Determine whether the trainer's hands should curl into an athletic closed grip
 * (dumbbells / elastic band handles) or remain open and flat (planks, wall, floor, bodyweight).
 */
export function resolveHandGripPose(prop: PropSpec3D, animationType?: AnimationId): HandGripPose {
  if (prop.kind === 'dumbbells') return 'closed-grip';
  if (prop.kind === 'band' && (prop.mode === 'hands' || prop.mode === 'feet-to-hands')) {
    return 'closed-grip';
  }
  if (animationType === 'bicep-curl' || animationType === 'bent-row') {
    return 'closed-grip';
  }
  return 'open-flat';
}

/**
 * Build a guaranteed right-handed orthonormal basis (+X left, +Y up, +Z forward)
 * from an anatomical `up` axis and an approximate `leftHint` (right -> left joint vector).
 */
export function buildBasisFromUpAndLeft(upRaw: Vec3, leftHintRaw: Vec3): Basis3D {
  const up = normalize3(upRaw, v3(0, 1, 0));
  const leftFallback = Math.abs(up.y) < 0.9 ? v3(0, 1, 0) : v3(1, 0, 0);
  const leftHint = normalize3(leftHintRaw, leftFallback);

  // forward = leftHint x up (right-handed: +X cross +Y = +Z)
  let forward = cross3(leftHint, up);
  if (len3(forward) < 1e-4) {
    forward = cross3(leftFallback, up);
  }
  const fwdUnit = normalize3(forward, v3(0, 0, 1));
  const leftUnit = normalize3(cross3(up, fwdUnit), v3(1, 0, 0));

  return { left: leftUnit, up, forward: fwdUnit };
}

/**
 * Build a guaranteed right-handed orthonormal basis from `up` and `forward` hints
 * (ideal for the head where `pose.headForward` defines the exact gaze direction).
 */
export function buildBasisFromUpAndForward(upRaw: Vec3, forwardHintRaw: Vec3): Basis3D {
  const up = normalize3(upRaw, v3(0, 1, 0));
  const fwdHint = normalize3(forwardHintRaw, v3(0, 0, 1));

  // Project forward perpendicular to up so gaze stays crisp without shearing
  const proj = dot3(fwdHint, up);
  let orthoFwd = sub3(fwdHint, scale3(up, proj));
  if (len3(orthoFwd) < 1e-4) {
    orthoFwd = Math.abs(up.z) < 0.9 ? v3(0, 0, 1) : v3(0, 1, 0);
  }
  const forward = normalize3(orthoFwd, v3(0, 0, 1));
  const left = normalize3(cross3(up, forward), v3(1, 0, 0));

  return { left, up, forward };
}

/**
 * Compute all pure retargeting targets for a single `RigPose3D` frame.
 */
export function computeRetargetFrame(
  pose: RigPose3D,
  animationType?: AnimationId,
): RetargetFrame3D {
  const spineUp = normalize3(sub3(pose.chest, pose.pelvis), v3(0, 1, 0));
  const hipLeft = sub3(pose.leftLeg.hip, pose.rightLeg.hip);
  const shoulderLeft = sub3(pose.leftArm.shoulder, pose.rightArm.shoulder);
  const neckUp = normalize3(sub3(pose.head, pose.chest), spineUp);

  const pelvisBasis = buildBasisFromUpAndLeft(spineUp, hipLeft);
  const chestBasis = buildBasisFromUpAndLeft(spineUp, shoulderLeft);
  const headBasis = buildBasisFromUpAndForward(neckUp, pose.headForward);

  const rawLeftUpper = normalize3(
    sub3(pose.leftArm.elbow, pose.leftArm.shoulder),
    v3(0.7, -0.7, 0),
  );
  const rawRightUpper = normalize3(
    sub3(pose.rightArm.elbow, pose.rightArm.shoulder),
    v3(-0.7, -0.7, 0),
  );
  const leftUpperArm = enforceArmClearance(rawLeftUpper, chestBasis, 1);
  const rightUpperArm = enforceArmClearance(rawRightUpper, chestBasis, -1);

  const limbDirs: LimbDirections3D = {
    leftUpperArm,
    leftForearm: normalize3(sub3(pose.leftArm.hand, pose.leftArm.elbow), leftUpperArm),
    rightUpperArm,
    rightForearm: normalize3(sub3(pose.rightArm.hand, pose.rightArm.elbow), rightUpperArm),
    leftThigh: normalize3(sub3(pose.leftLeg.knee, pose.leftLeg.hip), v3(0, -1, 0)),
    leftShin: normalize3(sub3(pose.leftLeg.ankle, pose.leftLeg.knee), v3(0, -1, 0)),
    leftFoot: normalize3(sub3(pose.leftLeg.toe, pose.leftLeg.ankle), v3(0, -0.25, 0.97)),
    rightThigh: normalize3(sub3(pose.rightLeg.knee, pose.rightLeg.hip), v3(0, -1, 0)),
    rightShin: normalize3(sub3(pose.rightLeg.ankle, pose.rightLeg.knee), v3(0, -1, 0)),
    rightFoot: normalize3(sub3(pose.rightLeg.toe, pose.rightLeg.ankle), v3(0, -0.25, 0.97)),
  };

  const lowestSupportY = Math.min(
    pose.leftLeg.ankle.y - RIG_DIMENSIONS.footSoleY,
    pose.rightLeg.ankle.y - RIG_DIMENSIONS.footSoleY,
    pose.leftLeg.toe.y - RIG_DIMENSIONS.footSoleY * 0.65,
    pose.rightLeg.toe.y - RIG_DIMENSIONS.footSoleY * 0.65,
  );
  const lowestHandY = Math.min(pose.leftArm.hand.y, pose.rightArm.hand.y);
  // Keep standing detection active through deep hip hinges (RDL, bent-over rows) where feet stay planted
  const isStandingUpright = pose.pelvis.y > 0.45 && lowestSupportY < 0.14;
  const isProneHandsOnFloor =
    !isStandingUpright && pelvisBasis.forward.y < -0.35 && lowestHandY < 0.22;

  return {
    pelvisPosition: pose.pelvis,
    pelvisBasis,
    chestBasis,
    headBasis,
    limbDirs,
    leftDumbbellAxis: normalize3(pose.leftArm.dumbbellAxis, v3(1, 0, 0)),
    rightDumbbellAxis: normalize3(pose.rightArm.dumbbellAxis, v3(1, 0, 0)),
    handGrip: resolveHandGripPose(pose.prop, animationType),
    lowestSupportY,
    isStandingUpright,
    isProneHandsOnFloor,
  };
}
