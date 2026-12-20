/**
 * Procedural 3D dumbbell prop rig (left, right, and single-shared dumbbells)
 * with dynamic CanvasTexture weight labels for Stage3D.
 */

import {
  CanvasTexture,
  CircleGeometry,
  Color,
  CylinderGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  SRGBColorSpace,
  Vector3,
  type Scene,
} from 'three';
import type { RigPose3D } from '../../engine/kinematics3d';
import type { MannequinVectors } from './mannequinRig';
import { UP_AXIS, type ResourceTracker } from './stageHelpers';

function createWeightPlateTexture(label: string): CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.43, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.font = '900 40px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label.slice(0, 6), size / 2, size / 2 + 2);
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

interface DumbbellMesh {
  group: Group;
  endCapMaterials: MeshStandardMaterial[];
}

function createDumbbellMesh(
  barGeo: CylinderGeometry,
  plateGeo: CylinderGeometry,
  capGeo: CircleGeometry,
  barMat: MeshStandardMaterial,
  plateMat: MeshStandardMaterial,
  capTexture: CanvasTexture,
): DumbbellMesh {
  const group = new Group();
  const bar = new Mesh(barGeo, barMat);
  bar.castShadow = true;
  group.add(bar);

  const plateOffsets = [-0.095, 0.095];
  const endCapMaterials: MeshStandardMaterial[] = [];

  for (const offset of plateOffsets) {
    const plate = new Mesh(plateGeo, plateMat);
    plate.position.y = offset;
    plate.castShadow = true;
    group.add(plate);

    const capMat = new MeshStandardMaterial({
      map: capTexture,
      roughness: 0.45,
      metalness: 0.15,
    });
    endCapMaterials.push(capMat);
    const cap = new Mesh(capGeo, capMat);
    cap.position.y = offset + (offset > 0 ? 0.023 : -0.023);
    cap.rotation.x = offset > 0 ? -Math.PI / 2 : Math.PI / 2;
    group.add(cap);
  }

  return { group, endCapMaterials };
}

export interface DumbbellPropsRig {
  apply: (pose: RigPose3D, weightLabel: string | null, vectors: MannequinVectors) => void;
  setWeightLabel: (nextLabel: string) => void;
  dispose: () => void;
}

export function createDumbbellPropsRig(
  scene: Scene,
  tracker: ResourceTracker,
  initialWeightLabel: string | null,
): DumbbellPropsRig {
  const { trackGeo, trackMat } = tracker;
  const dbBarGeo = trackGeo(new CylinderGeometry(0.017, 0.017, 0.22, 12));
  const dbPlateGeo = trackGeo(new CylinderGeometry(0.064, 0.064, 0.044, 6));
  const dbCapGeo = trackGeo(new CircleGeometry(0.052, 18));
  const dbBarMat = trackMat(
    new MeshStandardMaterial({ color: new Color(0x94a3b8), roughness: 0.3, metalness: 0.7 }),
  );
  const dbPlateMat = trackMat(
    new MeshStandardMaterial({ color: new Color(0x1e293b), roughness: 0.45, metalness: 0.45 }),
  );

  let currentWeightTexture = createWeightPlateTexture(initialWeightLabel ?? '5kg');
  const leftDumbbell = createDumbbellMesh(
    dbBarGeo,
    dbPlateGeo,
    dbCapGeo,
    dbBarMat,
    dbPlateMat,
    currentWeightTexture,
  );
  const rightDumbbell = createDumbbellMesh(
    dbBarGeo,
    dbPlateGeo,
    dbCapGeo,
    dbBarMat,
    dbPlateMat,
    currentWeightTexture,
  );
  const singleDumbbell = createDumbbellMesh(
    dbBarGeo,
    dbPlateGeo,
    dbCapGeo,
    dbBarMat,
    dbPlateMat,
    currentWeightTexture,
  );
  scene.add(leftDumbbell.group, rightDumbbell.group, singleDumbbell.group);

  const tmpDir = new Vector3();

  return {
    apply(pose, weightLabel, vectors) {
      const { vLHd, vRHd } = vectors;
      const showDumbbells = weightLabel !== null;
      const isSingleDb = showDumbbells && pose.prop.kind === 'dumbbells' && pose.prop.count === 1;
      const isDualDb = showDumbbells && !isSingleDb;

      leftDumbbell.group.visible = isDualDb;
      rightDumbbell.group.visible = isDualDb;
      singleDumbbell.group.visible = isSingleDb;

      if (isDualDb) {
        leftDumbbell.group.position.copy(vLHd);
        tmpDir.set(
          pose.leftArm.dumbbellAxis.x,
          pose.leftArm.dumbbellAxis.y,
          pose.leftArm.dumbbellAxis.z,
        );
        leftDumbbell.group.quaternion.setFromUnitVectors(UP_AXIS, tmpDir.normalize());

        rightDumbbell.group.position.copy(vRHd);
        tmpDir.set(
          pose.rightArm.dumbbellAxis.x,
          pose.rightArm.dumbbellAxis.y,
          pose.rightArm.dumbbellAxis.z,
        );
        rightDumbbell.group.quaternion.setFromUnitVectors(UP_AXIS, tmpDir.normalize());
      } else if (isSingleDb && pose.prop.kind === 'dumbbells') {
        if (pose.prop.hand === 'right') {
          singleDumbbell.group.position.copy(vRHd);
          tmpDir.set(
            pose.rightArm.dumbbellAxis.x,
            pose.rightArm.dumbbellAxis.y,
            pose.rightArm.dumbbellAxis.z,
          );
          singleDumbbell.group.quaternion.setFromUnitVectors(UP_AXIS, tmpDir.normalize());
        } else if (pose.prop.hand === 'left') {
          singleDumbbell.group.position.copy(vLHd);
          tmpDir.set(
            pose.leftArm.dumbbellAxis.x,
            pose.leftArm.dumbbellAxis.y,
            pose.leftArm.dumbbellAxis.z,
          );
          singleDumbbell.group.quaternion.setFromUnitVectors(UP_AXIS, tmpDir.normalize());
        } else {
          singleDumbbell.group.position.addVectors(vLHd, vRHd).multiplyScalar(0.5);
          tmpDir.subVectors(vLHd, vRHd);
          if (tmpDir.lengthSq() < 1e-4) {
            tmpDir.set(1, 0, 0);
          } else {
            tmpDir.normalize();
          }
          singleDumbbell.group.quaternion.setFromUnitVectors(UP_AXIS, tmpDir);
        }
      }
    },

    setWeightLabel(nextLabel) {
      const nextTex = createWeightPlateTexture(nextLabel);
      for (const rig of [leftDumbbell, rightDumbbell, singleDumbbell]) {
        for (const mat of rig.endCapMaterials) {
          mat.map = nextTex;
          mat.needsUpdate = true;
        }
      }
      currentWeightTexture.dispose();
      currentWeightTexture = nextTex;
    },

    dispose() {
      currentWeightTexture.dispose();
      for (const rig of [leftDumbbell, rightDumbbell, singleDumbbell]) {
        for (const mat of rig.endCapMaterials) {
          mat.dispose();
        }
      }
    },
  };
}
