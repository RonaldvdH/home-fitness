/**
 * GLTF asset fetch cache, Mixamo bone lookup, basis quaternion conversion,
 * and GPU resource disposal helpers for `skinnedAvatarRig.ts`.
 */

import type {
  Bone,
  Material,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  Quaternion,
  Vector3,
} from 'three';
import type { Basis3D } from '../../engine/kinematics3d';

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
