/**
 * Anatomical limb axial-twist alignment (knee/elbow hinges, forearm supination),
 * joint ROM clamping, mat-flat foot alignment, and 2-pose finger grip helpers
 * for `skinnedAvatarRig.ts`.
 */

import { Quaternion, Vector3, type Bone } from 'three';
import {
  computeForearmTwistRad,
  type HandGripPose,
  type RetargetFrame3D,
  type Vec3,
} from '../../engine/kinematics3d';
import type { BoneRestData, BoundSkeleton } from './skinnedAvatarLoader';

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

function alignLimbAxialTwist(
  bone: Bone | null,
  restWorldQuat: Quaternion | undefined,
  boneDir: Vec3,
  targetPole: Vec3,
  restRefZ: 1 | -1,
  maxTwistRad: number,
): void {
  if (!bone || !restWorldQuat) return;
  bone.getWorldQuaternion(twistCurQ);
  twistBindDeltaQ.copy(restWorldQuat).invert().premultiply(twistCurQ);
  twistFwd.set(0, 0, restRefZ).applyQuaternion(twistBindDeltaQ);
  const twistRad = computeForearmTwistRad(
    boneDir,
    { x: twistFwd.x, y: twistFwd.y, z: twistFwd.z },
    targetPole,
    maxTwistRad,
    false,
  );
  if (Math.abs(twistRad) < 0.02) return;
  twistAxis.set(boneDir.x, boneDir.y, boneDir.z).normalize();
  twistDeltaQ.setFromAxisAngle(twistAxis, twistRad);
  twistDesiredQ.copy(twistDeltaQ).multiply(twistCurQ);
  if (bone.parent) {
    bone.parent.getWorldQuaternion(twistParentQ);
    twistParentInvQ.copy(twistParentQ).invert();
    bone.quaternion.copy(twistParentInvQ).multiply(twistDesiredQ);
  } else {
    bone.quaternion.copy(twistDesiredQ);
  }
  bone.updateMatrixWorld(true);
}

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
  alignLimbAxialTwist(upLeg, restWorldQuat, thighDir, kneePole, 1, 2.4);
}

/**
 * Twist an upper-arm bone around its world axis so its anatomical olecranon (back of elbow,
 * -Z in standing rest pose) faces `elbowPole`, preventing backward-breaking or sideways elbows.
 */
export function alignUpperArmElbow(
  upperArm: Bone | null,
  restWorldQuat: Quaternion | undefined,
  upperDir: Vec3,
  elbowPole: Vec3,
): void {
  alignLimbAxialTwist(upperArm, restWorldQuat, upperDir, elbowPole, -1, Math.PI);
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
    footPlanted &&
    shinDir.y < -0.2 &&
    Math.abs(fallbackFoot.y) < 0.45 &&
    (contactMode === 'supine-back' || contactMode === 'seated-mat');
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

const ankleRestFwd = new Vector3();
const ankleShinV = new Vector3();
const ankleHingeV = new Vector3();
const ankleTargetV = new Vector3();
const ankleCrossV = new Vector3();

/**
 * Orient an ankle strictly as a 1-DOF sagittal hinge around `cross(shinDir, restFootDir)`,
 * clamped to anatomical dorsiflexion (+38deg) and plantarflexion (-maxPlantarRad).
 * Mathematically eliminates 180deg antiparallel foot flips and sideways ankle twists.
 */
export function alignAnkleHinge(
  ankle: Bone | null,
  rest: BoneRestData | undefined,
  shinDir: Vec3,
  targetDir: Vec3,
  weight = 0.9,
  maxPlantarRad = (72 * Math.PI) / 180,
): void {
  if (!ankle || !rest) return;
  if (ankle.parent) {
    ankle.parent.updateWorldMatrix(true, false);
    ankle.parent.getWorldQuaternion(twistParentQ);
  } else {
    twistParentQ.identity();
  }
  twistCurQ.copy(twistParentQ).multiply(rest.restLocalQuat);
  twistBindDeltaQ.copy(rest.restWorldQuat).invert().premultiply(twistCurQ);
  ankleRestFwd.copy(rest.restWorldDir).applyQuaternion(twistBindDeltaQ).normalize();

  ankleShinV.set(shinDir.x, shinDir.y, shinDir.z).normalize();
  ankleHingeV.crossVectors(ankleShinV, ankleRestFwd);
  if (ankleHingeV.lengthSq() < 1e-4) return;
  ankleHingeV.normalize();

  ankleTargetV.set(targetDir.x, targetDir.y, targetDir.z);
  ankleTargetV.addScaledVector(ankleHingeV, -ankleTargetV.dot(ankleHingeV));
  if (ankleTargetV.lengthSq() < 1e-4) return;
  ankleTargetV.normalize();

  const cosA = Math.max(-1, Math.min(1, ankleRestFwd.dot(ankleTargetV)));
  const sinA = ankleCrossV.crossVectors(ankleRestFwd, ankleTargetV).dot(ankleHingeV);
  let angle = Math.atan2(sinA, cosA);
  // Treat targets behind the heel (> +105deg) as deep plantarflexion rather than flipping to dorsiflexion.
  if (angle > (105 * Math.PI) / 180) angle -= Math.PI * 2;
  const maxDorsiRad = (38 * Math.PI) / 180;
  const clampedAngle = Math.max(-maxPlantarRad, Math.min(maxDorsiRad, angle)) * weight;

  twistDeltaQ.setFromAxisAngle(ankleHingeV, clampedAngle);
  twistDesiredQ.copy(twistDeltaQ).multiply(twistCurQ);
  twistParentInvQ.copy(twistParentQ).invert();
  ankle.quaternion.copy(twistParentInvQ).multiply(twistDesiredQ);
  ankle.updateMatrixWorld(true);
}

/** Pose an ankle cleanly for the active ContactMode (mat-flat on planted kneeling/supine, 1-DOF hinge otherwise). */
export function poseAnkleForContact(
  ankle: Bone | null,
  toe: Bone | null,
  rest: BoneRestData | undefined,
  contactMode: RetargetFrame3D['contactMode'],
  shinDir: Vec3,
  footDir: Vec3,
  footPlanted: boolean,
): void {
  const foot = resolveContactFootSpec(contactMode, shinDir, footDir, footPlanted);
  if (foot.flattenDir) {
    flattenFootToMat(ankle, toe, foot.flattenDir);
    clampBoneLocalRom(ankle, rest?.restLocalQuat, foot.maxRomRad);
  } else {
    alignAnkleHinge(ankle, rest, shinDir, foot.dir, foot.weight, foot.maxRomRad);
  }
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
