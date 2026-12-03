/**
 * Pure `RigPose3D` -> humanoid skeleton retargeting planner (Phase 9 / ADR-0008).
 * Converts anatomical joint coordinates into orthonormal pelvis/chest/head bases,
 * explicit contact-mode targets, avatar-length-aware 2-bone IK poles, and 2-pose hand grips.
 * Zero DOM, WebGL, or Three.js dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import {
  computeLimbPoleDir,
  DEFAULT_AVATAR_BONE_LENGTHS,
  getContactMode,
  solveAvatarLimbIK,
  type AvatarBoneLengths,
  type ContactMode,
} from './contactModes';
import { add3, cross3, dot3, len3, normalize3, scale3, sub3, v3 } from './ik';
import { RIG_DIMENSIONS, type PropSpec3D, type RigPose3D, type Vec3 } from './types';

export type HandGripPose = 'closed-grip' | 'open-flat';

/** Wrist bone height above y = 0 when a flat palm rests on the gym mat. */
export const HAND_FLOOR_CONTACT_Y = 0.028;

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

export interface LimbPoles3D {
  leftArm: Vec3;
  rightArm: Vec3;
  leftLeg: Vec3;
  rightLeg: Vec3;
}

export interface ContactTargets3D {
  leftHandPlanted: boolean;
  rightHandPlanted: boolean;
  /** Smooth 0..1 floor-lock blend weight (1 = flat on mat, 0 = lifted free). Prevents lift/land teleports. */
  leftHandPlantWeight: number;
  rightHandPlantWeight: number;
  leftFootPlanted: boolean;
  rightFootPlanted: boolean;
  leftKneePlanted: boolean;
  rightKneePlanted: boolean;
  leftHandTarget: Vec3;
  rightHandTarget: Vec3;
  leftAnkleTarget: Vec3;
  rightAnkleTarget: Vec3;
}

export interface RetargetFrame3D {
  contactMode: ContactMode;
  pelvisPosition: Vec3;
  pelvisBasis: Basis3D;
  chestBasis: Basis3D;
  headBasis: Basis3D;
  limbDirs: LimbDirections3D;
  limbPoles: LimbPoles3D;
  contacts: ContactTargets3D;
  leftDumbbellAxis: Vec3;
  rightDumbbellAxis: Vec3;
  handGrip: HandGripPose;
  lowestSupportY: number;
  /** True when the exercise uses standing/wall feet-planted grounding. */
  isStandingUpright: boolean;
  /** True when face-down with hands supporting body on the floor (push-ups, planks, quadruped). */
  isProneHandsOnFloor: boolean;
  /** Scale factor applied to torso/pelvis height for arm-supported floor poses. */
  armReachScale: number;
  /** Scale factor applied to pelvis height for leg-supported standing poses. */
  legReachScale: number;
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
  const minOut =
    upComp < -0.45 && Math.abs(fwdComp) < 0.55
      ? 0.24
      : upComp > 0.72 && Math.abs(fwdComp) < 0.5
        ? 0.26
        : -1;
  if (minOut > 0 && outComp < minOut) {
    return normalize3(add3(armDir, scale3(chest.left, sideSign * (minOut - outComp))), armDir);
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

  const proj = dot3(fwdHint, up);
  let orthoFwd = sub3(fwdHint, scale3(up, proj));
  if (len3(orthoFwd) < 1e-4) {
    orthoFwd = Math.abs(up.z) < 0.9 ? v3(0, 0, 1) : v3(0, 1, 0);
  }
  const forward = normalize3(orthoFwd, v3(0, 0, 1));
  const left = normalize3(cross3(up, forward), v3(1, 0, 0));

  return { left, up, forward };
}

function clampScale(val: number): number {
  return Math.max(0.65, Math.min(1.15, val));
}

function smoothPlantWeight(y: number): number {
  if (y <= 0.055) return 1;
  if (y >= 0.14) return 0;
  const t = (0.14 - y) / (0.14 - 0.055);
  return t * t * (3 - 2 * t);
}

function blendHandTarget(h: Vec3, w: number): Vec3 {
  return v3(h.x, h.y + (HAND_FLOOR_CONTACT_Y - h.y) * w, h.z);
}

/**
 * Compute all pure retargeting targets for a single `RigPose3D` frame.
 * When `boneLengths` is supplied (from the loaded skinned avatar), pelvis height and
 * contact targets automatically adapt to the avatar's real limb proportions.
 */
export function computeRetargetFrame(
  pose: RigPose3D,
  animationType?: AnimationId,
  boneLengths: AvatarBoneLengths = DEFAULT_AVATAR_BONE_LENGTHS,
): RetargetFrame3D {
  const contactMode = getContactMode(animationType);
  const avgArmReach =
    (boneLengths.leftUpperArm +
      boneLengths.leftForearm +
      boneLengths.rightUpperArm +
      boneLengths.rightForearm) *
    0.5;
  const avgLegReach =
    (boneLengths.leftThigh +
      boneLengths.leftShin +
      boneLengths.rightThigh +
      boneLengths.rightShin) *
    0.5;
  const armReachScale = clampScale(
    avgArmReach / (RIG_DIMENSIONS.upperArm + RIG_DIMENSIONS.forearm),
  );
  const legReachScale = clampScale(avgLegReach / (RIG_DIMENSIONS.thigh + RIG_DIMENSIONS.shin));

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

  const backDir = scale3(chestBasis.forward, -1);
  const limbPoles: LimbPoles3D = {
    leftArm: computeLimbPoleDir(
      pose.leftArm.shoulder,
      pose.leftArm.elbow,
      pose.leftArm.hand,
      add3(backDir, scale3(chestBasis.left, 0.5)),
    ),
    rightArm: computeLimbPoleDir(
      pose.rightArm.shoulder,
      pose.rightArm.elbow,
      pose.rightArm.hand,
      add3(backDir, scale3(chestBasis.left, -0.5)),
    ),
    leftLeg: computeLimbPoleDir(
      pose.leftLeg.hip,
      pose.leftLeg.knee,
      pose.leftLeg.ankle,
      pelvisBasis.forward,
    ),
    rightLeg: computeLimbPoleDir(
      pose.rightLeg.hip,
      pose.rightLeg.knee,
      pose.rightLeg.ankle,
      pelvisBasis.forward,
    ),
  };

  const lowestSupportY = Math.min(
    pose.leftLeg.ankle.y - RIG_DIMENSIONS.footSoleY,
    pose.rightLeg.ankle.y - RIG_DIMENSIONS.footSoleY,
    pose.leftLeg.toe.y - RIG_DIMENSIONS.footSoleY * 0.65,
    pose.rightLeg.toe.y - RIG_DIMENSIONS.footSoleY * 0.65,
  );

  const isArmFloorMode =
    contactMode === 'hands-and-toes' ||
    contactMode === 'hands-and-knees' ||
    contactMode === 'lunge-floor';
  const leftHandPlantWeight = isArmFloorMode ? smoothPlantWeight(pose.leftArm.hand.y) : 0;
  const rightHandPlantWeight = isArmFloorMode ? smoothPlantWeight(pose.rightArm.hand.y) : 0;
  const leftHandPlanted = leftHandPlantWeight > 0.01;
  const rightHandPlanted = rightHandPlantWeight > 0.01;

  const isFootFloorMode =
    contactMode === 'feet-planted' ||
    contactMode === 'lunge-floor' ||
    contactMode === 'supine-back' ||
    contactMode === 'seated-mat';
  const leftFootPlanted =
    isFootFloorMode && Math.min(pose.leftLeg.ankle.y, pose.leftLeg.toe.y) < 0.14;
  const rightFootPlanted =
    isFootFloorMode && Math.min(pose.rightLeg.ankle.y, pose.rightLeg.toe.y) < 0.14;

  const leftKneePlanted = contactMode === 'hands-and-knees' && pose.leftLeg.knee.y < 0.16;
  const rightKneePlanted = contactMode === 'hands-and-knees' && pose.rightLeg.knee.y < 0.16;

  // Adapt pelvis height to the avatar's real arm/leg proportions for floor-anchored poses
  let pelvisPosition = pose.pelvis;
  if (contactMode === 'hands-and-toes' || contactMode === 'hands-and-knees') {
    const heightAboveFloor = Math.max(0.06, pose.pelvis.y - RIG_DIMENSIONS.handFloorY);
    pelvisPosition = v3(
      pose.pelvis.x,
      HAND_FLOOR_CONTACT_Y + heightAboveFloor * armReachScale,
      pose.pelvis.z,
    );
  } else if (contactMode === 'lunge-floor') {
    const scale = Math.min(armReachScale, legReachScale);
    pelvisPosition = v3(pose.pelvis.x, Math.max(0.12, pose.pelvis.y * scale), pose.pelvis.z);
  } else if (contactMode === 'feet-planted') {
    pelvisPosition = v3(pose.pelvis.x, pose.pelvis.y * legReachScale, pose.pelvis.z);
  }

  const contacts: ContactTargets3D = {
    leftHandPlanted,
    rightHandPlanted,
    leftHandPlantWeight,
    rightHandPlantWeight,
    leftFootPlanted,
    rightFootPlanted,
    leftKneePlanted,
    rightKneePlanted,
    leftHandTarget: blendHandTarget(pose.leftArm.hand, leftHandPlantWeight),
    rightHandTarget: blendHandTarget(pose.rightArm.hand, rightHandPlantWeight),
    leftAnkleTarget: pose.leftLeg.ankle,
    rightAnkleTarget: pose.rightLeg.ankle,
  };

  const isStandingUpright = contactMode === 'feet-planted';
  const isProneHandsOnFloor =
    contactMode === 'hands-and-toes' ||
    (contactMode === 'hands-and-knees' && (leftHandPlanted || rightHandPlanted));

  return {
    contactMode,
    pelvisPosition,
    pelvisBasis,
    chestBasis,
    headBasis,
    limbDirs,
    limbPoles,
    contacts,
    leftDumbbellAxis: normalize3(pose.leftArm.dumbbellAxis, v3(1, 0, 0)),
    rightDumbbellAxis: normalize3(pose.rightArm.dumbbellAxis, v3(1, 0, 0)),
    handGrip: resolveHandGripPose(pose.prop, animationType),
    lowestSupportY,
    isStandingUpright,
    isProneHandsOnFloor,
    armReachScale,
    legReachScale,
  };
}

export interface ContactAuditResult {
  contactMode: ContactMode;
  minSurfaceY: number;
  plantedHandMaxError: number;
  plantedFootMaxError: number;
  rootOffsetY: number;
}

/**
 * Pure deterministic forward-kinematics + avatar-IK contact simulator used by Vitest
 * to audit all 45 animations against real `trainer-male.glb` bone proportions.
 */
export function simulateAvatarContacts(
  pose: RigPose3D,
  animationId: AnimationId,
  boneLengths: AvatarBoneLengths,
): ContactAuditResult {
  const frame = computeRetargetFrame(pose, animationId, boneLengths);
  const torsoLen = len3(sub3(pose.chest, pose.pelvis)) * 0.88;
  const pelvis = frame.pelvisPosition;
  const chest = add3(pelvis, scale3(frame.pelvisBasis.up, torsoLen));

  const lShoulder = add3(chest, scale3(frame.chestBasis.left, 0.16));
  const rShoulder = add3(chest, scale3(frame.chestBasis.left, -0.16));
  const lHip = add3(pelvis, scale3(frame.pelvisBasis.left, 0.095));
  const rHip = add3(pelvis, scale3(frame.pelvisBasis.left, -0.095));

  const lArmEnd = frame.contacts.leftHandPlanted
    ? solveAvatarLimbIK(
        lShoulder,
        frame.contacts.leftHandTarget,
        boneLengths.leftUpperArm,
        boneLengths.leftForearm,
        frame.limbPoles.leftArm,
      ).end
    : add3(
        add3(lShoulder, scale3(frame.limbDirs.leftUpperArm, boneLengths.leftUpperArm)),
        scale3(frame.limbDirs.leftForearm, boneLengths.leftForearm),
      );
  const rArmEnd = frame.contacts.rightHandPlanted
    ? solveAvatarLimbIK(
        rShoulder,
        frame.contacts.rightHandTarget,
        boneLengths.rightUpperArm,
        boneLengths.rightForearm,
        frame.limbPoles.rightArm,
      ).end
    : add3(
        add3(rShoulder, scale3(frame.limbDirs.rightUpperArm, boneLengths.rightUpperArm)),
        scale3(frame.limbDirs.rightForearm, boneLengths.rightForearm),
      );

  const lKnee = add3(lHip, scale3(frame.limbDirs.leftThigh, boneLengths.leftThigh));
  const rKnee = add3(rHip, scale3(frame.limbDirs.rightThigh, boneLengths.rightThigh));
  const lAnkle = add3(lKnee, scale3(frame.limbDirs.leftShin, boneLengths.leftShin));
  const rAnkle = add3(rKnee, scale3(frame.limbDirs.rightShin, boneLengths.rightShin));

  const footOffset = boneLengths.restSoleOffsetY;
  const rawLowestSurfaceY = Math.min(
    pelvis.y - 0.075,
    chest.y - 0.075,
    lArmEnd.y - HAND_FLOOR_CONTACT_Y,
    rArmEnd.y - HAND_FLOOR_CONTACT_Y,
    lKnee.y - 0.045,
    rKnee.y - 0.045,
    lAnkle.y - footOffset,
    rAnkle.y - footOffset,
  );

  let rootOffsetY = 0;
  if (frame.contactMode === 'feet-planted') {
    const targetLowestY = Math.max(0, frame.lowestSupportY);
    const curSoleY = Math.min(lAnkle.y, rAnkle.y) - footOffset;
    rootOffsetY = targetLowestY - curSoleY;
  } else if (frame.contactMode === 'hands-and-toes') {
    const plantedHandsY = [
      frame.contacts.leftHandPlanted ? lArmEnd.y : Number.POSITIVE_INFINITY,
      frame.contacts.rightHandPlanted ? rArmEnd.y : Number.POSITIVE_INFINITY,
    ];
    const minHandY = Math.min(...plantedHandsY);
    if (Number.isFinite(minHandY)) {
      rootOffsetY = HAND_FLOOR_CONTACT_Y - minHandY;
    }
  } else if (rawLowestSurfaceY < 0) {
    rootOffsetY = -rawLowestSurfaceY;
  } else if (
    pose.prop.kind !== 'foam-roller' &&
    (frame.contactMode === 'supine-back' ||
      frame.contactMode === 'seated-mat' ||
      frame.contactMode === 'prone-floor' ||
      frame.contactMode === 'side-lying' ||
      frame.contactMode === 'hands-and-knees')
  ) {
    rootOffsetY = -rawLowestSurfaceY;
  }

  // Final universal floor-clipping clamp
  const postLowestY = rawLowestSurfaceY + rootOffsetY;
  if (postLowestY < 0) {
    rootOffsetY += -postLowestY;
  }

  const finalMinSurfaceY = rawLowestSurfaceY + rootOffsetY;
  const finalLHandY = lArmEnd.y + rootOffsetY;
  const finalRHandY = rArmEnd.y + rootOffsetY;
  const finalLAnkleY = lAnkle.y + rootOffsetY;
  const finalRAnkleY = rAnkle.y + rootOffsetY;

  let plantedHandMaxError = 0;
  if (frame.contacts.leftHandPlanted) {
    plantedHandMaxError = Math.max(
      plantedHandMaxError,
      Math.abs(finalLHandY - HAND_FLOOR_CONTACT_Y),
    );
  }
  if (frame.contacts.rightHandPlanted) {
    plantedHandMaxError = Math.max(
      plantedHandMaxError,
      Math.abs(finalRHandY - HAND_FLOOR_CONTACT_Y),
    );
  }

  let plantedFootMaxError = 0;
  if (frame.contactMode === 'feet-planted') {
    const targetLowestY = Math.max(0, frame.lowestSupportY);
    const curSoleY = Math.min(finalLAnkleY, finalRAnkleY) - footOffset;
    plantedFootMaxError = Math.abs(curSoleY - targetLowestY);
  }

  return {
    contactMode: frame.contactMode,
    minSurfaceY: finalMinSurfaceY,
    plantedHandMaxError,
    plantedFootMaxError,
    rootOffsetY,
  };
}
