/**
 * ContactMode-driven root grounding & universal zero-floor-clipping guard
 * for `skinnedAvatarRig.ts` (Phase 9 / ADR-0008).
 */

import { Quaternion, Vector3, type Bone, type Group } from 'three';
import {
  HAND_FLOOR_CONTACT_Y,
  type RetargetFrame3D,
  type RigPose3D,
} from '../../engine/kinematics3d';
import type { MannequinVectors } from './mannequinRig';
import type { BoundSkeleton } from './skinnedAvatarLoader';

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
  } else {
    // Mat-resting modes (hands-and-knees, supine-back, seated-mat, prone-floor, side-lying)
    const minSurfY = computeMinAvatarSurfaceY(skel, tmpLocalPos);
    if (pose.prop.kind === 'foam-roller') {
      if (minSurfY < 0) rootGroup.position.y += -minSurfY;
    } else if (Math.abs(minSurfY) < 0.35) {
      rootGroup.position.y -= minSurfY;
    }
    rootGroup.updateMatrixWorld(true);
  }

  // Final universal zero-floor-clipping clamp
  const finalMinSurfY = computeMinAvatarSurfaceY(skel, tmpLocalPos);
  if (finalMinSurfY < -0.005) {
    rootGroup.position.y += -finalMinSurfY;
    rootGroup.updateMatrixWorld(true);
  }
}
