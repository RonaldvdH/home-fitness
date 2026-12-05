/**
 * ContactMode-driven root grounding & universal zero-floor-clipping guard
 * for `skinnedAvatarRig.ts` (Phase 9 / ADR-0008).
 */

import { Quaternion, Vector3, type Bone, type Group } from 'three';
import {
  computeForearmTwistRad,
  HAND_FLOOR_CONTACT_Y,
  solveAvatarLimbIK,
  type HandGripPose,
  type RetargetFrame3D,
  type RigPose3D,
  type Vec3,
} from '../../engine/kinematics3d';
import type { MannequinVectors } from './mannequinRig';
import type { BoneRestData, BoundSkeleton } from './skinnedAvatarLoader';

/**
 * Compute the lowest mesh-surface Y across all major avatar joints (accounting for
 * anatomical soft-tissue / shoe-sole clearance) to guarantee zero floor clipping.
 */
export function computeMinAvatarSurfaceY(skel: BoundSkeleton, tmp: Vector3): number {
  let minY = Number.POSITIVE_INFINITY;
  const check = (bone: Bone | null, radius: number) => {
    if (!bone) return;
    bone.getWorldPosition(tmp);
    const surfY = tmp.y - radius;
    if (surfY < minY) minY = surfY;
  };

  check(skel.hips, 0.075);
  check(skel.spine2, 0.075);
  check(skel.head, 0.085);
  check(skel.leftHand, HAND_FLOOR_CONTACT_Y);
  check(skel.rightHand, HAND_FLOOR_CONTACT_Y);
  check(skel.leftKnee, 0.045);
  check(skel.rightKnee, 0.045);
  check(skel.leftAnkle, skel.restSoleOffsetY + 0.01);
  check(skel.rightAnkle, skel.restSoleOffsetY + 0.01);
  check(skel.leftToe, skel.restSoleOffsetY);
  check(skel.rightToe, skel.restSoleOffsetY);

  return Number.isFinite(minY) ? minY : 0;
}

export interface GroundingScratch {
  tmpVx: Vector3;
  tmpLocalPos: Vector3;
  tmpDeltaWorldQ: Quaternion;
}

function footPinWeight(ankleY: number): number {
  if (ankleY <= 0.055) return 1;
  if (ankleY >= 0.095) return 0.05;
  const t = (0.095 - ankleY) / (0.095 - 0.055);
  return 0.05 + 0.95 * t * t * (3 - 2 * t);
}

/**
 * Apply explicit ContactMode root grounding (standing ankle pin, prone hand-anchor +
 * toe-pivot, or mat-resting flush alignment) followed by a universal floor-clipping clamp.
 */
export function applyContactGrounding(
  rootGroup: Group,
  skel: BoundSkeleton,
  pose: RigPose3D,
  frame: RetargetFrame3D,
  vectors: MannequinVectors,
  scratch: GroundingScratch,
): void {
  const { tmpVx, tmpLocalPos, tmpDeltaWorldQ } = scratch;

  if (
    (frame.contactMode === 'feet-planted' || frame.contactMode === 'lunge-floor') &&
    skel.leftToe &&
    skel.rightToe &&
    skel.leftAnkle &&
    skel.rightAnkle
  ) {
    skel.leftAnkle.getWorldPosition(vectors.vLAn);
    skel.rightAnkle.getWorldPosition(vectors.vRAn);
    const lW = footPinWeight(pose.leftLeg.ankle.y);
    const rW = footPinWeight(pose.rightLeg.ankle.y);
    const wSum = lW + rW;
    const curPinX = (vectors.vLAn.x * lW + vectors.vRAn.x * rW) / wSum;
    const curPinZ = (vectors.vLAn.z * lW + vectors.vRAn.z * rW) / wSum;
    const targetPinX = (pose.leftLeg.ankle.x * lW + pose.rightLeg.ankle.x * rW) / wSum;
    const targetPinZ = (pose.leftLeg.ankle.z * lW + pose.rightLeg.ankle.z * rW) / wSum;
    rootGroup.position.x += targetPinX - curPinX;
    rootGroup.position.z += targetPinZ - curPinZ;

    skel.leftToe.getWorldPosition(vectors.vLTo);
    skel.rightToe.getWorldPosition(vectors.vRTo);
    const currentLowestSoleY = Math.min(vectors.vLTo.y, vectors.vRTo.y) - skel.restSoleOffsetY;
    const targetLowestY = Math.max(0, frame.lowestSupportY);
    if (Math.abs(currentLowestSoleY - targetLowestY) < 0.35) {
      rootGroup.position.y += targetLowestY - currentLowestSoleY;
    }
    rootGroup.updateMatrixWorld(true);
  } else if (
    frame.contactMode === 'hands-and-toes' &&
    skel.leftHand &&
    skel.rightHand &&
    skel.leftToe &&
    skel.rightToe
  ) {
    skel.leftHand.getWorldPosition(vectors.vLHd);
    skel.rightHand.getWorldPosition(vectors.vRHd);
    const lW = frame.contacts.leftHandPlantWeight;
    const rW = frame.contacts.rightHandPlantWeight;
    const wSum = Math.max(1e-4, lW + rW);
    const curHandX = (vectors.vLHd.x * lW + vectors.vRHd.x * rW) / wSum;
    const curHandY =
      lW > 0.5 && rW > 0.5
        ? Math.min(vectors.vLHd.y, vectors.vRHd.y)
        : (vectors.vLHd.y * lW + vectors.vRHd.y * rW) / wSum;
    const curHandZ = (vectors.vLHd.z * lW + vectors.vRHd.z * rW) / wSum;
    const anchorX =
      (frame.contacts.leftHandTarget.x * lW + frame.contacts.rightHandTarget.x * rW) / wSum;
    const anchorZ =
      (frame.contacts.leftHandTarget.z * lW + frame.contacts.rightHandTarget.z * rW) / wSum;
    rootGroup.position.set(anchorX - curHandX, HAND_FLOOR_CONTACT_Y - curHandY, anchorZ - curHandZ);
    rootGroup.updateMatrixWorld(true);

    skel.leftToe.getWorldPosition(vectors.vLTo);
    skel.rightToe.getWorldPosition(vectors.vRTo);
    const curToeX = (vectors.vLTo.x + vectors.vRTo.x) * 0.5;
    const curToeY = Math.min(vectors.vLTo.y, vectors.vRTo.y);
    const curToeZ = (vectors.vLTo.z + vectors.vRTo.z) * 0.5;
    const vx = curToeX - anchorX;
    const vz = curToeZ - anchorZ;
    const horizLen = Math.hypot(vx, vz);
    const targetToeY = Math.max(0.042, skel.restSoleOffsetY + 0.012);
    const dy = targetToeY - curToeY;
    if (horizLen > 0.45 && Math.abs(dy) > 0.004 && Math.abs(dy) < 0.45) {
      tmpVx.set(-vz / horizLen, 0, vx / horizLen).normalize();
      const sinA = Math.max(-0.45, Math.min(0.45, dy / horizLen));
      tmpDeltaWorldQ.setFromAxisAngle(tmpVx, Math.asin(sinA));
      tmpLocalPos.set(anchorX, HAND_FLOOR_CONTACT_Y, anchorZ);
      rootGroup.quaternion.copy(tmpDeltaWorldQ);
      rootGroup.position.sub(tmpLocalPos).applyQuaternion(tmpDeltaWorldQ).add(tmpLocalPos);
      rootGroup.updateMatrixWorld(true);
    }
  } else if (frame.contactMode === 'hands-and-knees' && skel.leftKnee && skel.rightKnee) {
    // Ground primary kneeling weight-bearing contacts (knees on mat) so toes never lift the body.
    skel.leftKnee.getWorldPosition(vectors.vLKn);
    skel.rightKnee.getWorldPosition(vectors.vRKn);
    const kneeSurfY = Math.min(vectors.vLKn.y, vectors.vRKn.y) - 0.045;
    if (Math.abs(kneeSurfY) < 0.35) {
      rootGroup.position.y -= kneeSurfY;
    }
    rootGroup.updateMatrixWorld(true);
  } else if (
    pose.prop.kind !== 'foam-roller' &&
    (frame.contactMode === 'supine-back' ||
      frame.contactMode === 'seated-mat' ||
      frame.contactMode === 'prone-floor' ||
      frame.contactMode === 'side-lying') &&
    skel.hips
  ) {
    // Ground primary torso/pelvis weight-bearing contact flush to the mat before final hand IK.
    skel.hips.getWorldPosition(tmpLocalPos);
    let primarySurfY = tmpLocalPos.y - 0.075;
    if (frame.contactMode === 'supine-back' && skel.spine2) {
      skel.spine2.getWorldPosition(tmpLocalPos);
      primarySurfY = Math.min(primarySurfY, tmpLocalPos.y - 0.075);
    }
    if (Math.abs(primarySurfY) < 0.35) {
      rootGroup.position.y -= primarySurfY;
    }
    rootGroup.updateMatrixWorld(true);
  } else {
    // Foam-roller or fallback mat-resting modes
    const minSurfY = computeMinAvatarSurfaceY(skel, tmpLocalPos);
    if (pose.prop.kind === 'foam-roller') {
      if (minSurfY < 0) rootGroup.position.y += -minSurfY;
    } else if (Math.abs(minSurfY) < 0.35) {
      rootGroup.position.y -= minSurfY;
    }
    rootGroup.updateMatrixWorld(true);
  }

  // Note: final zero-floor-clipping clamp runs via `clampAvatarAboveFloor` AFTER
  // post-grounding planted-hand IK so pre-ground hand positions never lift the hips.
}

const wallNormalV = new Vector3();
const wallCenterV = new Vector3();

/** Final universal zero-floor-clipping & zero-wall-clipping guard run after all grounding & hand IK passes. */
export function clampAvatarAboveFloor(
  rootGroup: Group,
  skel: BoundSkeleton,
  tmp: Vector3,
  prop?: RigPose3D['prop'],
): void {
  const finalMinSurfY = computeMinAvatarSurfaceY(skel, tmp);
  if (finalMinSurfY < -0.005) {
    rootGroup.position.y += -finalMinSurfY;
    rootGroup.updateMatrixWorld(true);
  }
  if (prop?.kind === 'wall') {
    wallNormalV.set(prop.normal.x, prop.normal.y, prop.normal.z).normalize();
    wallCenterV.set(prop.center.x, prop.center.y, prop.center.z);
    let minWallSurf = Number.POSITIVE_INFINITY;
    const checkWall = (bone: Bone | null, rad: number) => {
      if (!bone) return;
      bone.getWorldPosition(tmp);
      const d = tmp.sub(wallCenterV).dot(wallNormalV) - 0.03 - rad;
      if (d < minWallSurf) minWallSurf = d;
    };
    checkWall(skel.hips, 0.075);
    checkWall(skel.spine2, 0.075);
    checkWall(skel.head, 0.08);
    checkWall(skel.leftHand, 0.025);
    checkWall(skel.rightHand, 0.025);
    checkWall(skel.leftToe, 0.03);
    checkWall(skel.rightToe, 0.03);
    if (minWallSurf < -0.005) {
      rootGroup.position.addScaledVector(wallNormalV, -minWallSurf);
      rootGroup.updateMatrixWorld(true);
    }
  }
}

const legHipPos = new Vector3();
const legKneePos = new Vector3();
const legAnklePos = new Vector3();
const legPelvisPos = new Vector3();

/**
 * On mat-resting modes (supine, seated, prone, side-lying), if a pure-FK leg's ankle
 * or knee dips below the mat plane under the hips, solve 2-bone Leg IK with the ankle
 * clamped onto the mat plane so the leg rests on the mat instead of lifting the hips.
 */
export function solveMatClampedLegDirs(
  skel: BoundSkeleton,
  contactMode: RetargetFrame3D['contactMode'],
  isFoamRoller: boolean,
  isLeft: boolean,
  thighDir: Vec3,
  shinDir: Vec3,
  pole: Vec3,
): { thighDir: Vec3; shinDir: Vec3; nearMat: boolean } | null {
  if (
    isFoamRoller ||
    !skel.hips ||
    (contactMode !== 'supine-back' &&
      contactMode !== 'seated-mat' &&
      contactMode !== 'prone-floor' &&
      contactMode !== 'side-lying')
  ) {
    return null;
  }
  const up = isLeft ? skel.leftUpLeg : skel.rightUpLeg;
  const knee = isLeft ? skel.leftKnee : skel.rightKnee;
  const ankle = isLeft ? skel.leftAnkle : skel.rightAnkle;
  if (!up || !knee || !ankle) return null;

  skel.hips.getWorldPosition(legPelvisPos);
  up.getWorldPosition(legHipPos);
  knee.getWorldPosition(legKneePos);
  ankle.getWorldPosition(legAnklePos);

  const matPlaneY = legPelvisPos.y - 0.075;
  const minAnkleY = matPlaneY + skel.restSoleOffsetY + 0.015;
  const minKneeY = matPlaneY + 0.05;
  const nearMat = legAnklePos.y <= minAnkleY + 0.08;
  const kneeLift = Math.max(0, minKneeY - legKneePos.y);

  if (kneeLift === 0 && legAnklePos.y >= minAnkleY - 0.002) {
    return { thighDir, shinDir, nearMat };
  }

  if (kneeLift > 0) {
    // Smoothly tilt thigh & shin upward in their existing plane (zero pole-flip discontinuity).
    const kx = legKneePos.x - legHipPos.x;
    const ky = legKneePos.y + kneeLift - legHipPos.y;
    const kz = legKneePos.z - legHipPos.z;
    const kLen = Math.hypot(kx, ky, kz) || 1;
    const newThighDir = { x: kx / kLen, y: ky / kLen, z: kz / kLen };

    const newKneeY =
      legHipPos.y +
      newThighDir.y * (isLeft ? skel.boneLengths.leftThigh : skel.boneLengths.rightThigh);
    const sx =
      legAnklePos.x -
      (legHipPos.x +
        newThighDir.x * (isLeft ? skel.boneLengths.leftThigh : skel.boneLengths.rightThigh));
    const sy = Math.max(legAnklePos.y + kneeLift, minAnkleY) - newKneeY;
    const sz =
      legAnklePos.z -
      (legHipPos.z +
        newThighDir.z * (isLeft ? skel.boneLengths.leftThigh : skel.boneLengths.rightThigh));
    const sLen = Math.hypot(sx, sy, sz) || 1;
    return {
      thighDir: newThighDir,
      shinDir: { x: sx / sLen, y: sy / sLen, z: sz / sLen },
      nearMat: true,
    };
  }

  const len1 = isLeft ? skel.boneLengths.leftThigh : skel.boneLengths.rightThigh;
  const len2 = isLeft ? skel.boneLengths.leftShin : skel.boneLengths.rightShin;
  const targetY = Math.max(legAnklePos.y, minAnkleY);
  const solved = solveAvatarLimbIK(
    { x: legHipPos.x, y: legHipPos.y, z: legHipPos.z },
    { x: legAnklePos.x, y: targetY, z: legAnklePos.z },
    len1,
    len2,
    pole,
  );
  return { thighDir: solved.upperDir, shinDir: solved.lowerDir, nearMat: true };
}

const MAX_ANKLE_ROM_RAD = (78 * Math.PI) / 180;

/**
 * Clamp a bone's local rotation relative to its anatomical rest pose so joints
 * (e.g. ankles) never exceed natural biological range of motion.
 */
export function clampBoneLocalRom(
  bone: Bone | null,
  restLocalQuat: Quaternion | undefined,
  maxRad = MAX_ANKLE_ROM_RAD,
): void {
  if (!bone || !restLocalQuat) return;
  const angle = bone.quaternion.angleTo(restLocalQuat);
  if (angle > maxRad && angle > 1e-4) {
    bone.quaternion.slerpQuaternions(restLocalQuat, bone.quaternion, maxRad / angle);
    bone.updateMatrixWorld(true);
  }
}

const twistCurQ = new Quaternion();
const twistBindDeltaQ = new Quaternion();
const twistDeltaQ = new Quaternion();
const twistDesiredQ = new Quaternion();
const twistParentQ = new Quaternion();
const twistParentInvQ = new Quaternion();
const twistFwd = new Vector3();
const twistAxis = new Vector3();

/**
 * Twist an upper-leg bone around its world axis so its anatomical kneecap
 * (+Z in standing rest pose) faces `kneePole`, preventing rolled shins & sideways ankles.
 */
export function alignThighKneecap(
  upLeg: Bone | null,
  restWorldQuat: Quaternion | undefined,
  thighDir: Vec3,
  kneePole: Vec3,
): void {
  if (!upLeg || !restWorldQuat) return;
  upLeg.getWorldQuaternion(twistCurQ);
  twistBindDeltaQ.copy(restWorldQuat).invert().premultiply(twistCurQ);
  twistFwd.set(0, 0, 1).applyQuaternion(twistBindDeltaQ);
  const twistRad = computeForearmTwistRad(
    thighDir,
    { x: twistFwd.x, y: twistFwd.y, z: twistFwd.z },
    kneePole,
    2.4,
    false,
  );
  if (Math.abs(twistRad) < 0.02) return;
  twistAxis.set(thighDir.x, thighDir.y, thighDir.z).normalize();
  twistDeltaQ.setFromAxisAngle(twistAxis, twistRad);
  twistDesiredQ.copy(twistDeltaQ).multiply(twistCurQ);
  if (upLeg.parent) {
    upLeg.parent.getWorldQuaternion(twistParentQ);
    twistParentInvQ.copy(twistParentQ).invert();
    upLeg.quaternion.copy(twistParentInvQ).multiply(twistDesiredQ);
  } else {
    upLeg.quaternion.copy(twistDesiredQ);
  }
  upLeg.updateMatrixWorld(true);
}

/** Apply a clamped axial supination/pronation twist around a forearm's world axis. */
export function applyForearmTwist(foreArm: Bone | null, forearmDir: Vec3, targetAxis: Vec3): void {
  if (!foreArm) return;
  foreArm.getWorldQuaternion(twistCurQ);
  twistFwd.set(0, 0, 1).applyQuaternion(twistCurQ);
  const twistRad = computeForearmTwistRad(
    forearmDir,
    { x: twistFwd.x, y: twistFwd.y, z: twistFwd.z },
    targetAxis,
    0.95,
  );
  if (Math.abs(twistRad) < 0.02) return;
  twistAxis.set(forearmDir.x, forearmDir.y, forearmDir.z).normalize();
  twistDeltaQ.setFromAxisAngle(twistAxis, twistRad * 0.65);
  twistDesiredQ.copy(twistDeltaQ).multiply(twistCurQ);
  if (foreArm.parent) {
    foreArm.parent.getWorldQuaternion(twistParentQ);
    twistParentInvQ.copy(twistParentQ).invert();
    foreArm.quaternion.copy(twistParentInvQ).multiply(twistDesiredQ);
  } else {
    foreArm.quaternion.copy(twistDesiredQ);
  }
  foreArm.updateMatrixWorld(true);
}

/** Resolve mat-flat foot direction, blend weight, and ankle ROM limit for the active ContactMode. */
export function resolveContactFootSpec(
  contactMode: RetargetFrame3D['contactMode'],
  shinDir: Vec3,
  fallbackFoot: Vec3,
  footPlanted = false,
): { dir: Vec3; weight: number; maxRomRad: number; flattenDir: Vec3 | null } {
  const isKneelOrProne = contactMode === 'hands-and-knees' || contactMode === 'prone-floor';
  if (isKneelOrProne && Math.abs(shinDir.y) < 0.45) {
    return {
      dir: { x: shinDir.x, y: 0, z: shinDir.z },
      weight: 1,
      maxRomRad: (118 * Math.PI) / 180,
      flattenDir: { x: shinDir.x, y: 0, z: shinDir.z },
    };
  }
  const isSupineSeatedPlanted =
    footPlanted && (contactMode === 'supine-back' || contactMode === 'seated-mat');
  if (isSupineSeatedPlanted) {
    return {
      dir: { x: fallbackFoot.x, y: 0, z: fallbackFoot.z },
      weight: 1,
      maxRomRad: (78 * Math.PI) / 180,
      flattenDir: { x: fallbackFoot.x, y: 0, z: fallbackFoot.z },
    };
  }
  return {
    dir: fallbackFoot,
    weight: isKneelOrProne ? 1 : 0.9,
    maxRomRad: isKneelOrProne ? (118 * Math.PI) / 180 : (78 * Math.PI) / 180,
    flattenDir: null,
  };
}

const footAnklePos = new Vector3();
const footToePos = new Vector3();
const footCurDir = new Vector3();
const footTargetDir = new Vector3();

/**
 * Directly align the physical `ankle -> toe` bone vector horizontally along the shin
 * on kneeling/prone mat poses so toes never dig downward into the mat or lift the body.
 */
export function flattenFootToMat(ankle: Bone | null, toe: Bone | null, shinDir: Vec3): void {
  if (!ankle || !toe) return;
  ankle.updateMatrixWorld(true);
  ankle.getWorldPosition(footAnklePos);
  toe.getWorldPosition(footToePos);
  footCurDir.subVectors(footToePos, footAnklePos);
  if (footCurDir.lengthSq() < 1e-6) return;
  footCurDir.normalize();

  footTargetDir.set(shinDir.x, 0, shinDir.z);
  if (footTargetDir.lengthSq() < 1e-6) return;
  footTargetDir.normalize();

  twistDeltaQ.setFromUnitVectors(footCurDir, footTargetDir);
  ankle.getWorldQuaternion(twistCurQ);
  twistDesiredQ.copy(twistDeltaQ).multiply(twistCurQ);
  if (ankle.parent) {
    ankle.parent.getWorldQuaternion(twistParentQ);
    twistParentInvQ.copy(twistParentQ).invert();
    ankle.quaternion.copy(twistParentInvQ).multiply(twistDesiredQ);
  } else {
    ankle.quaternion.copy(twistDesiredQ);
  }
  ankle.updateMatrixWorld(true);
}

const FINGER_CURL_RAD = 1.05;
const fingerCurlQ = new Quaternion();
const fingerCurlAxis = new Vector3(0, 0, 1);

/** Apply 2-pose finger grip (athletic closed-grip curl vs open-flat). */
export function applyFingerPose(
  skel: BoundSkeleton,
  restMap: Map<Bone, BoneRestData>,
  grip: HandGripPose,
): void {
  const angle = grip === 'closed-grip' ? FINGER_CURL_RAD : 0;
  for (const [bones, sign] of [
    [skel.leftFingers, -1],
    [skel.rightFingers, 1],
  ] as const) {
    for (const bone of bones) {
      const rest = restMap.get(bone);
      if (!rest) continue;
      if (angle === 0) bone.quaternion.copy(rest.restLocalQuat);
      else {
        fingerCurlQ.setFromAxisAngle(fingerCurlAxis, sign * angle);
        bone.quaternion.copy(rest.restLocalQuat).multiply(fingerCurlQ);
      }
    }
  }
}
