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
import {
  DEFAULT_AVATAR_BONE_LENGTHS,
  type AvatarBoneLengths,
  type Basis3D,
  type RetargetFrame3D,
  type RigPose3D,
  type Vec3,
} from '../../engine/kinematics3d';
import type { MannequinVectors } from './mannequinRig';

export interface BoneRestData {
  bone: Bone;
  restLocalPos: Vector3;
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
  const restLocalPos = bone.position.clone();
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
  const data: BoneRestData = { bone, restLocalPos, restLocalQuat, restWorldQuat, restWorldDir };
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

export interface BoundSkeleton {
  hips: Bone | null;
  spine1: Bone | null;
  spine2: Bone | null;
  neck: Bone | null;
  head: Bone | null;
  leftShoulder: Bone | null;
  rightShoulder: Bone | null;
  leftArm: Bone | null;
  rightArm: Bone | null;
  leftForeArm: Bone | null;
  rightForeArm: Bone | null;
  leftHand: Bone | null;
  rightHand: Bone | null;
  leftUpLeg: Bone | null;
  rightUpLeg: Bone | null;
  leftKnee: Bone | null;
  rightKnee: Bone | null;
  leftAnkle: Bone | null;
  rightAnkle: Bone | null;
  leftToe: Bone | null;
  rightToe: Bone | null;
  leftFingers: Bone[];
  rightFingers: Bone[];
  restSoleOffsetY: number;
  restAnkleOffsetY: number;
  boneLengths: AvatarBoneLengths;
}

function measureBoneDist(a: Bone | null, b: Bone | null, fallback: number): number {
  if (!a || !b) return fallback;
  const va = new Vector3();
  const vb = new Vector3();
  a.getWorldPosition(va);
  b.getWorldPosition(vb);
  const d = va.distanceTo(vb);
  return d > 0.05 && d < 1.2 ? d : fallback;
}

export function bindAvatarSkeleton(
  model: Object3D,
  rootGroup: Object3D,
  restMap: Map<Bone, BoneRestData>,
): BoundSkeleton {
  const hips = findBone(model, 'Hips');
  const spine = findBone(model, 'Spine');
  const spine1 = findBone(model, 'Spine1');
  const spine2 = findBone(model, 'Spine2');
  const neck = findBone(model, 'Neck');
  const head = findBone(model, 'Head');
  const headTop = findBone(model, 'HeadTop_End');

  const leftShoulder = findBone(model, 'LeftShoulder');
  const leftArm = findBone(model, 'LeftArm');
  const leftForeArm = findBone(model, 'LeftForeArm');
  const leftHand = findBone(model, 'LeftHand');

  const rightShoulder = findBone(model, 'RightShoulder');
  const rightArm = findBone(model, 'RightArm');
  const rightForeArm = findBone(model, 'RightForeArm');
  const rightHand = findBone(model, 'RightHand');

  const leftUpLeg = findBone(model, 'LeftUpLeg');
  const leftKnee = findBone(model, 'LeftLeg');
  const leftAnkle = findBone(model, 'LeftFoot');
  const leftToe = findBone(model, 'LeftToeBase');

  const rightUpLeg = findBone(model, 'RightUpLeg');
  const rightKnee = findBone(model, 'RightLeg');
  const rightAnkle = findBone(model, 'RightFoot');
  const rightToe = findBone(model, 'RightToeBase');

  let restSoleOffsetY = 0.032;
  let restAnkleOffsetY = 0.115;
  if (hips && leftToe) {
    const hipW = new Vector3();
    const toeW = new Vector3();
    const ankleW = new Vector3();
    hips.getWorldPosition(hipW);
    const rawHipHeight = Math.max(0.5, hipW.y);
    model.scale.setScalar(0.88 / rawHipHeight);
    rootGroup.updateMatrixWorld(true);
    leftToe.getWorldPosition(toeW);
    restSoleOffsetY = Math.max(0.015, toeW.y);
    if (leftAnkle) {
      leftAnkle.getWorldPosition(ankleW);
      restAnkleOffsetY = Math.max(restSoleOffsetY + 0.04, ankleW.y);
    }
  }

  const boneLengths: AvatarBoneLengths = {
    leftUpperArm: measureBoneDist(leftArm, leftForeArm, DEFAULT_AVATAR_BONE_LENGTHS.leftUpperArm),
    leftForearm: measureBoneDist(leftForeArm, leftHand, DEFAULT_AVATAR_BONE_LENGTHS.leftForearm),
    rightUpperArm: measureBoneDist(
      rightArm,
      rightForeArm,
      DEFAULT_AVATAR_BONE_LENGTHS.rightUpperArm,
    ),
    rightForearm: measureBoneDist(
      rightForeArm,
      rightHand,
      DEFAULT_AVATAR_BONE_LENGTHS.rightForearm,
    ),
    leftThigh: measureBoneDist(leftUpLeg, leftKnee, DEFAULT_AVATAR_BONE_LENGTHS.leftThigh),
    leftShin: measureBoneDist(leftKnee, leftAnkle, DEFAULT_AVATAR_BONE_LENGTHS.leftShin),
    rightThigh: measureBoneDist(rightUpLeg, rightKnee, DEFAULT_AVATAR_BONE_LENGTHS.rightThigh),
    rightShin: measureBoneDist(rightKnee, rightAnkle, DEFAULT_AVATAR_BONE_LENGTHS.rightShin),
    restSoleOffsetY,
    palmOffset: DEFAULT_AVATAR_BONE_LENGTHS.palmOffset,
    torsoScale: Math.max(0.75, Math.min(1.25, measureBoneDist(hips, spine2, 0.4) / 0.46)),
    shoulderHalfWidth: Math.max(
      0.13,
      Math.min(0.24, measureBoneDist(leftArm, rightArm, 0.32) * 0.5),
    ),
  };

  const cap = (b: Bone | null, c: Bone | null, fb: Vec3, ov?: Vec3) =>
    captureBoneRest(restMap, b, c, fb, ov);

  cap(hips, spine, { x: 0, y: 1, z: 0 });
  cap(spine, spine1, { x: 0, y: 1, z: 0 });
  cap(spine1, spine2, { x: 0, y: 1, z: 0 });
  cap(spine2, neck, { x: 0, y: 1, z: 0 });
  cap(neck, head, { x: 0, y: 1, z: 0 });
  cap(head, headTop, { x: 0, y: 1, z: 0 });

  cap(leftShoulder, leftArm, { x: 1, y: 0, z: 0 });
  cap(leftArm, leftForeArm, { x: 0.7, y: -0.7, z: 0 });
  cap(leftForeArm, leftHand, { x: 0.7, y: -0.7, z: 0 });
  cap(leftHand, null, { x: 0.7, y: -0.7, z: 0 });

  cap(rightShoulder, rightArm, { x: -1, y: 0, z: 0 });
  cap(rightArm, rightForeArm, { x: -0.7, y: -0.7, z: 0 });
  cap(rightForeArm, rightHand, { x: -0.7, y: -0.7, z: 0 });
  cap(rightHand, null, { x: -0.7, y: -0.7, z: 0 });

  cap(leftUpLeg, leftKnee, { x: 0, y: -1, z: 0 });
  cap(leftKnee, leftAnkle, { x: 0, y: -1, z: 0 });
  cap(leftAnkle, leftToe, { x: 0, y: 0, z: 1 }, { x: 0, y: 0, z: 1 });

  cap(rightUpLeg, rightKnee, { x: 0, y: -1, z: 0 });
  cap(rightKnee, rightAnkle, { x: 0, y: -1, z: 0 });
  cap(rightAnkle, rightToe, { x: 0, y: 0, z: 1 }, { x: 0, y: 0, z: 1 });

  const leftFingers: Bone[] = [];
  for (const name of ['Bone_025', 'Bone_024', 'Bone_029']) {
    const b = findBone(model, name);
    if (b) {
      cap(b, null, { x: 1, y: 0, z: 0 });
      leftFingers.push(b);
    }
  }
  const rightFingers: Bone[] = [];
  for (const name of ['Bone_020', 'Bone_019', 'Bone_030']) {
    const b = findBone(model, name);
    if (b) {
      cap(b, null, { x: -1, y: 0, z: 0 });
      rightFingers.push(b);
    }
  }

  return {
    hips,
    spine1,
    spine2,
    neck,
    head,
    leftShoulder,
    rightShoulder,
    leftArm,
    rightArm,
    leftForeArm,
    rightForeArm,
    leftHand,
    rightHand,
    leftUpLeg,
    rightUpLeg,
    leftKnee,
    rightKnee,
    leftAnkle,
    rightAnkle,
    leftToe,
    rightToe,
    leftFingers,
    rightFingers,
    restSoleOffsetY,
    restAnkleOffsetY,
    boneLengths,
  };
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
