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

function smoothRamp(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Keep upper arms from clipping into the torso/hips when hanging at rest,
 * or into the head/ears during narrow overhead moves (e.g. overhead tricep extensions).
 * Uses smooth ramps (zero binary cutoffs) so crossing the clearance zone never snaps arms.
 * `sideSign` is +1 for left arm (+chest.left), -1 for right arm (-chest.left).
 */
function enforceArmClearance(armDir: Vec3, chest: Basis3D, sideSign: 1 | -1): Vec3 {
  const upComp = dot3(armDir, chest.up);
  const fwdComp = Math.abs(dot3(armDir, chest.forward));
  const outComp = dot3(armDir, chest.left) * sideSign;

  const downZone = smoothRamp(-0.3, -0.58, upComp) * smoothRamp(0.68, 0.42, fwdComp);
  const upZone = smoothRamp(0.6, 0.82, upComp) * smoothRamp(0.62, 0.38, fwdComp);
  const zoneWeight = Math.max(downZone, upZone);
  const targetOut = downZone >= upZone ? 0.24 : 0.26;

  if (zoneWeight > 0.001 && outComp < targetOut) {
    const push = (targetOut - outComp) * zoneWeight;
    return normalize3(add3(armDir, scale3(chest.left, sideSign * push)), armDir);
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
  if (y <= 0.04) return 1;
  if (y >= 0.14) return 0;
  const t = (0.14 - y) / (0.14 - 0.04);
  return t * t * (3 - 2 * t);
}

function blendFloorHandTarget(
  poseHand: Vec3,
  poseShoulder: Vec3,
  retargetShoulder: Vec3,
  armReachScale: number,
  w: number,
  scaleHorizontal: boolean,
): Vec3 {
  const x = scaleHorizontal
    ? retargetShoulder.x + (poseHand.x - poseShoulder.x) * armReachScale
    : poseHand.x;
  const z = scaleHorizontal
    ? retargetShoulder.z + (poseHand.z - poseShoulder.z) * armReachScale
    : poseHand.z;
  return v3(x, poseHand.y + (HAND_FLOOR_CONTACT_Y - poseHand.y) * w, z);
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
    contactMode === 'prone-floor' ||
    contactMode === 'lunge-floor';
  const wallNormal =
    pose.prop.kind === 'wall' ? normalize3(pose.prop.normal, v3(0, 0, 1)) : v3(0, 0, 1);
  const wallHandDist = (h: Vec3): number =>
    pose.prop.kind === 'wall' ? dot3(sub3(h, pose.prop.center), wallNormal) - 0.03 : 10;
  const projectWallHand = (h: Vec3, w: number): Vec3 => {
    if (pose.prop.kind !== 'wall' || w <= 0) return h;
    const dist = wallHandDist(h);
    const scaledH = v3(h.x, h.y * legReachScale, h.z);
    return add3(scaledH, scale3(wallNormal, (0.025 - dist) * w));
  };

  const isWallHandMode =
    pose.prop.kind === 'wall' &&
    wallHandDist(pose.leftArm.hand) < 0.06 &&
    wallHandDist(pose.rightArm.hand) < 0.06;
  const leftHandPlantWeight = isArmFloorMode
    ? smoothPlantWeight(pose.leftArm.hand.y)
    : isWallHandMode
      ? smoothPlantWeight(Math.max(0, wallHandDist(pose.leftArm.hand)))
      : 0;
  const rightHandPlantWeight = isArmFloorMode
    ? smoothPlantWeight(pose.rightArm.hand.y)
    : isWallHandMode
      ? smoothPlantWeight(Math.max(0, wallHandDist(pose.rightArm.hand)))
      : 0;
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

  // Compute avatar-proportioned shoulder positions so planted floor hands scale horizontally
  // around the real skinned shoulder by armReachScale (preserving exact RIG_DIMENSIONS elbow angles).
  const torsoScale = boneLengths.torsoScale ?? (armReachScale < 0.95 ? 0.88 : 1);
  const shoulderHalfWidth =
    boneLengths.shoulderHalfWidth ??
    (armReachScale < 0.95 ? 0.16 : RIG_DIMENSIONS.shoulderHalfWidth);
  const retargetChest = add3(
    pelvisPosition,
    scale3(pelvisBasis.up, len3(sub3(pose.chest, pose.pelvis)) * torsoScale),
  );
  const retargetLeftShoulder = add3(retargetChest, scale3(chestBasis.left, shoulderHalfWidth));
  const retargetRightShoulder = add3(retargetChest, scale3(chestBasis.left, -shoulderHalfWidth));

  const contacts: ContactTargets3D = {
    leftHandPlanted,
    rightHandPlanted,
    leftHandPlantWeight,
    rightHandPlantWeight,
    leftFootPlanted,
    rightFootPlanted,
    leftKneePlanted,
    rightKneePlanted,
    leftHandTarget: isWallHandMode
      ? projectWallHand(pose.leftArm.hand, leftHandPlantWeight)
      : blendFloorHandTarget(
          pose.leftArm.hand,
          pose.leftArm.shoulder,
          retargetLeftShoulder,
          armReachScale,
          leftHandPlantWeight,
          isArmFloorMode,
        ),
    rightHandTarget: isWallHandMode
      ? projectWallHand(pose.rightArm.hand, rightHandPlantWeight)
      : blendFloorHandTarget(
          pose.rightArm.hand,
          pose.rightArm.shoulder,
          retargetRightShoulder,
          armReachScale,
          rightHandPlantWeight,
          isArmFloorMode,
        ),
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
