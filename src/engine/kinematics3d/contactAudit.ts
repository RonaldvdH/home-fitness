/**
 * Pure deterministic forward-kinematics + avatar-IK contact & continuity simulator
 * used by Vitest to audit all animations against real `trainer-male.glb` bone proportions.
 * Zero DOM, WebGL, or Three.js dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { solveAvatarLimbIK, type AvatarBoneLengths, type ContactMode } from './contactModes';
import { add3, len3, normalize3, scale3, sub3, v3 } from './ik';
import { computeRetargetFrame, HAND_FLOOR_CONTACT_Y } from './retarget';
import type { RigPose3D, Vec3 } from './types';

export interface ContactAuditResult {
  contactMode: ContactMode;
  minSurfaceY: number;
  plantedHandMaxError: number;
  plantedFootMaxError: number;
  rootOffsetY: number;
  solvedArms: {
    leftUpper: Vec3;
    leftLower: Vec3;
    rightUpper: Vec3;
    rightLower: Vec3;
  };
}

function solveBlendedArm(
  shoulder: Vec3,
  target: Vec3,
  len1: number,
  len2: number,
  pole: Vec3,
  fkUpper: Vec3,
  fkLower: Vec3,
  weight: number,
): { upper: Vec3; lower: Vec3; end: Vec3 } {
  if (weight <= 0.01) {
    return {
      upper: fkUpper,
      lower: fkLower,
      end: add3(add3(shoulder, scale3(fkUpper, len1)), scale3(fkLower, len2)),
    };
  }
  const ik = solveAvatarLimbIK(shoulder, target, len1, len2, pole);
  const blend = (a: Vec3, b: Vec3) =>
    weight >= 0.999
      ? b
      : normalize3(
          v3(a.x + (b.x - a.x) * weight, a.y + (b.y - a.y) * weight, a.z + (b.z - a.z) * weight),
          b,
        );
  const upper = blend(fkUpper, ik.upperDir);
  const lower = blend(fkLower, ik.lowerDir);
  return { upper, lower, end: add3(add3(shoulder, scale3(upper, len1)), scale3(lower, len2)) };
}

/**
 * Pure deterministic forward-kinematics + avatar-IK contact simulator used by Vitest
 * to audit all animations against real `trainer-male.glb` bone proportions.
 */
export function simulateAvatarContacts(
  pose: RigPose3D,
  animationId: AnimationId,
  boneLengths: AvatarBoneLengths,
): ContactAuditResult {
  const frame = computeRetargetFrame(pose, animationId, boneLengths);
  const torsoLen = len3(sub3(pose.chest, pose.pelvis)) * (boneLengths.torsoScale ?? 0.88);
  const pelvis = frame.pelvisPosition;
  const chest = add3(pelvis, scale3(frame.pelvisBasis.up, torsoLen));

  const lShoulder = add3(chest, scale3(frame.chestBasis.left, 0.16));
  const rShoulder = add3(chest, scale3(frame.chestBasis.left, -0.16));
  const lHip = add3(pelvis, scale3(frame.pelvisBasis.left, 0.095));
  const rHip = add3(pelvis, scale3(frame.pelvisBasis.left, -0.095));

  const lArm = solveBlendedArm(
    lShoulder,
    frame.contacts.leftHandTarget,
    boneLengths.leftUpperArm,
    boneLengths.leftForearm,
    frame.limbPoles.leftArm,
    frame.limbDirs.leftUpperArm,
    frame.limbDirs.leftForearm,
    frame.contacts.leftHandPlantWeight,
  );
  const rArm = solveBlendedArm(
    rShoulder,
    frame.contacts.rightHandTarget,
    boneLengths.rightUpperArm,
    boneLengths.rightForearm,
    frame.limbPoles.rightArm,
    frame.limbDirs.rightUpperArm,
    frame.limbDirs.rightForearm,
    frame.contacts.rightHandPlantWeight,
  );
  const lArmEnd = lArm.end;
  const rArmEnd = rArm.end;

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
    const lW = frame.contacts.leftHandPlantWeight;
    const rW = frame.contacts.rightHandPlantWeight;
    const wSum = lW + rW;
    if (wSum > 0.01) {
      const curHandY =
        lW > 0.5 && rW > 0.5
          ? Math.min(lArmEnd.y, rArmEnd.y)
          : (lArmEnd.y * lW + rArmEnd.y * rW) / wSum;
      rootOffsetY = HAND_FLOOR_CONTACT_Y - curHandY;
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
  if (frame.contacts.leftHandPlantWeight > 0.9) {
    plantedHandMaxError = Math.max(
      plantedHandMaxError,
      Math.abs(finalLHandY - HAND_FLOOR_CONTACT_Y),
    );
  }
  if (frame.contacts.rightHandPlantWeight > 0.9) {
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
    solvedArms: {
      leftUpper: lArm.upper,
      leftLower: lArm.lower,
      rightUpper: rArm.upper,
      rightLower: rArm.lower,
    },
  };
}
