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
    const curMidX = (vectors.vLAn.x + vectors.vRAn.x) * 0.5;
    const curMidZ = (vectors.vLAn.z + vectors.vRAn.z) * 0.5;
    const targetMidX = (pose.leftLeg.ankle.x + pose.rightLeg.ankle.x) * 0.5;
    const targetMidZ = (pose.leftLeg.ankle.z + pose.rightLeg.ankle.z) * 0.5;
    rootGroup.position.x += targetMidX - curMidX;
    rootGroup.position.z += targetMidZ - curMidZ;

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
    const lPlanted = frame.contacts.leftHandPlanted;
    const rPlanted = frame.contacts.rightHandPlanted;
    const curHandX =
      lPlanted && rPlanted
        ? (vectors.vLHd.x + vectors.vRHd.x) * 0.5
        : lPlanted
          ? vectors.vLHd.x
          : vectors.vRHd.x;
    const curHandY =
      lPlanted && rPlanted
        ? Math.min(vectors.vLHd.y, vectors.vRHd.y)
        : lPlanted
          ? vectors.vLHd.y
          : vectors.vRHd.y;
    const curHandZ =
      lPlanted && rPlanted
        ? (vectors.vLHd.z + vectors.vRHd.z) * 0.5
        : lPlanted
          ? vectors.vLHd.z
          : vectors.vRHd.z;
    const anchorX =
      lPlanted && rPlanted
        ? (frame.contacts.leftHandTarget.x + frame.contacts.rightHandTarget.x) * 0.5
        : lPlanted
          ? frame.contacts.leftHandTarget.x
          : frame.contacts.rightHandTarget.x;
    const anchorZ =
      lPlanted && rPlanted
        ? (frame.contacts.leftHandTarget.z + frame.contacts.rightHandTarget.z) * 0.5
        : lPlanted
          ? frame.contacts.leftHandTarget.z
          : frame.contacts.rightHandTarget.z;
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
