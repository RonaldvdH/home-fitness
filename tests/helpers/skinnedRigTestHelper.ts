import fs from 'node:fs';
import path from 'node:path';
import { Bone, Group, Object3D } from 'three';

interface GltfNodeJson {
  name?: string;
  children?: number[];
  translation?: [number, number, number];
  rotation?: [number, number, number, number];
  scale?: [number, number, number];
}

interface GltfJson {
  nodes: GltfNodeJson[];
  skins: Array<{ joints: number[] }>;
  scenes: Array<{ nodes: number[] }>;
}

/**
 * Parse the exact production Three.js Bone hierarchy directly from `public/models/trainer-male.glb`
 * (zero image decoding needed) so Vitest audits the REAL production rig & grounding code.
 */
export function loadRealTrainerSkeleton(): Group {
  const glbPath = path.resolve(process.cwd(), 'public/models/trainer-male.glb');
  const buf = fs.readFileSync(glbPath);
  const jsonLen = buf.readUInt32LE(12);
  const gltf = JSON.parse(buf.subarray(20, 20 + jsonLen).toString('utf8')) as GltfJson;

  const jointSet = new Set<number>(gltf.skins[0]?.joints ?? []);
  const objs: Object3D[] = gltf.nodes.map((node, idx) => {
    const obj: Object3D = jointSet.has(idx) ? new Bone() : new Object3D();
    obj.name = node.name ?? `node_${idx}`;
    if (node.translation) obj.position.set(...node.translation);
    if (node.rotation) obj.quaternion.set(...node.rotation);
    if (node.scale) obj.scale.set(...node.scale);
    return obj;
  });

  gltf.nodes.forEach((node, idx) => {
    const parent = objs[idx];
    if (!parent) return;
    for (const childIdx of node.children ?? []) {
      const child = objs[childIdx];
      if (child) parent.add(child);
    }
  });

  const model = new Group();
  for (const rootIdx of gltf.scenes[0]?.nodes ?? []) {
    const rootObj = objs[rootIdx];
    if (rootObj) model.add(rootObj);
  }
  return model;
}
