/**
 * GLTF asset fetch cache, Mixamo bone lookup, basis quaternion conversion,
 * and GPU resource disposal helpers for `skinnedAvatarRig.ts`.
 */

import {
  Quaternion,
  Vector3,
  type Bone,
  type Material,
  type Matrix4,
  type Mesh,
  type MeshStandardMaterial,
  type Object3D,
} from 'three';
import type { Basis3D, RetargetFrame3D, RigPose3D, Vec3 } from '../../engine/kinematics3d';
import type { MannequinVectors } from './mannequinRig';

export interface BoneRestData {
  bone: Bone;
  restLocalQuat: Quaternion;
  restWorldQuat: Quaternion;
  restWorldDir: Vector3;
}

export function captureBoneRest(
  restMap: Map<Bone, BoneRestData>,
  bone: Bone | null,
  child: Bone | null,
  fallbackDir: Vec3,
  overrideRestDir?: Vec3,
): BoneRestData | null {
  if (!bone) return null;
  const restLocalQuat = bone.quaternion.clone();
  const restWorldQuat = new Quaternion();
  bone.getWorldQuaternion(restWorldQuat);

  const restWorldDir = new Vector3(fallbackDir.x, fallbackDir.y, fallbackDir.z).normalize();
  if (overrideRestDir) {
    restWorldDir.set(overrideRestDir.x, overrideRestDir.y, overrideRestDir.z).normalize();
  } else if (child) {
    const headW = new Vector3();
    const childW = new Vector3();
    bone.getWorldPosition(headW);
    child.getWorldPosition(childW);
    if (childW.distanceToSquared(headW) > 1e-6) {
      restWorldDir.copy(childW).sub(headW).normalize();
    }
  }
  const data: BoneRestData = { bone, restLocalQuat, restWorldQuat, restWorldDir };
  restMap.set(bone, data);
  return data;
}

export interface PropSocketBones {
  leftHand: Bone | null;
  rightHand: Bone | null;
  leftKnee: Bone | null;
  rightKnee: Bone | null;
  leftAnkle: Bone | null;
  rightAnkle: Bone | null;
  leftToe: Bone | null;
  rightToe: Bone | null;
}

export function syncPropVectors(
  vectors: MannequinVectors,
  bones: PropSocketBones,
  pose: RigPose3D,
  frame: RetargetFrame3D,
): void {
  if (bones.leftHand) {
    bones.leftHand.getWorldPosition(vectors.vLHd);
    vectors.vLHd.x += frame.limbDirs.leftForearm.x * 0.075;
    vectors.vLHd.y += frame.limbDirs.leftForearm.y * 0.075;
    vectors.vLHd.z += frame.limbDirs.leftForearm.z * 0.075;
  } else {
    vectors.vLHd.set(pose.leftArm.hand.x, pose.leftArm.hand.y, pose.leftArm.hand.z);
  }

  if (bones.rightHand) {
    bones.rightHand.getWorldPosition(vectors.vRHd);
    vectors.vRHd.x += frame.limbDirs.rightForearm.x * 0.075;
    vectors.vRHd.y += frame.limbDirs.rightForearm.y * 0.075;
    vectors.vRHd.z += frame.limbDirs.rightForearm.z * 0.075;
  } else {
    vectors.vRHd.set(pose.rightArm.hand.x, pose.rightArm.hand.y, pose.rightArm.hand.z);
  }

  if (bones.leftKnee) bones.leftKnee.getWorldPosition(vectors.vLKn);
  else vectors.vLKn.set(pose.leftLeg.knee.x, pose.leftLeg.knee.y, pose.leftLeg.knee.z);

  if (bones.rightKnee) bones.rightKnee.getWorldPosition(vectors.vRKn);
  else vectors.vRKn.set(pose.rightLeg.knee.x, pose.rightLeg.knee.y, pose.rightLeg.knee.z);

  if (bones.leftAnkle) bones.leftAnkle.getWorldPosition(vectors.vLAn);
  else vectors.vLAn.set(pose.leftLeg.ankle.x, pose.leftLeg.ankle.y, pose.leftLeg.ankle.z);

  if (bones.rightAnkle) bones.rightAnkle.getWorldPosition(vectors.vRAn);
  else vectors.vRAn.set(pose.rightLeg.ankle.x, pose.rightLeg.ankle.y, pose.rightLeg.ankle.z);

  if (bones.leftToe) bones.leftToe.getWorldPosition(vectors.vLTo);
  else vectors.vLTo.set(pose.leftLeg.toe.x, pose.leftLeg.toe.y, pose.leftLeg.toe.z);

  if (bones.rightToe) bones.rightToe.getWorldPosition(vectors.vRTo);
  else vectors.vRTo.set(pose.rightLeg.toe.x, pose.rightLeg.toe.y, pose.rightLeg.toe.z);
}

let cachedGlbBufferPromise: Promise<ArrayBuffer> | null = null;

export function fetchTrainerGlbBuffer(): Promise<ArrayBuffer> {
  if (!cachedGlbBufferPromise) {
    const base =
      typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL
        ? import.meta.env.BASE_URL
        : '/';
    const url = `${base}models/trainer-male.glb`;
    cachedGlbBufferPromise = fetch(url).then((res) => {
      if (!res.ok) throw new Error(`Failed to fetch trainer model (${res.status})`);
      return res.arrayBuffer();
    });
    cachedGlbBufferPromise.catch(() => {
      cachedGlbBufferPromise = null;
    });
  }
  return cachedGlbBufferPromise;
}

export function findBone(root: Object3D, suffix: string): Bone | null {
  let found: Bone | null = null;
  const target = suffix.toLowerCase();
  root.traverse((obj) => {
    if (found) return;
    if ((obj as Bone).isBone) {
      const name = obj.name.toLowerCase();
      if (name === target || name.endsWith(`:${target}`) || name.endsWith(target)) {
        found = obj as Bone;
      }
    }
  });
  return found;
}

export function basisToQuat(
  basis: Basis3D,
  out: Quaternion,
  mat: Matrix4,
  vx: Vector3,
  vy: Vector3,
  vz: Vector3,
): Quaternion {
  vx.set(basis.left.x, basis.left.y, basis.left.z);
  vy.set(basis.up.x, basis.up.y, basis.up.z);
  vz.set(basis.forward.x, basis.forward.y, basis.forward.z);
  mat.makeBasis(vx, vy, vz);
  return out.setFromRotationMatrix(mat);
}

export function disposeObjectTree(root: Object3D): void {
  root.traverse((obj) => {
    if ((obj as Mesh).isMesh) {
      const mesh = obj as Mesh;
      mesh.geometry?.dispose();
      const mats: Material[] = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const mat of mats) {
        if (!mat) continue;
        const std = mat as MeshStandardMaterial;
        std.map?.dispose();
        std.normalMap?.dispose();
        std.roughnessMap?.dispose();
        std.metalnessMap?.dispose();
        std.aoMap?.dispose();
        mat.dispose();
      }
    }
  });
}
