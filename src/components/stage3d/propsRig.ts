/**
 * Dynamic 3D exercise props (dumbbells, resistance band, foam roller, wall backdrop)
 * and 3D dashed motion-guide trajectories for Stage3D.
 */

import {
  BoxGeometry,
  BufferGeometry,
  Color,
  CylinderGeometry,
  Float32BufferAttribute,
  Group,
  Line,
  LineDashedMaterial,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Quaternion,
  SphereGeometry,
  Vector3,
  type Scene,
} from 'three';
import type { AnimationId, StageTheme } from '../../domain/schema';
import {
  computeMotionGuidePaths3D,
  RIG_DIMENSIONS,
  type RigPose3D,
} from '../../engine/kinematics3d';
import { createBandRig } from './bandRig';
import { createDumbbellPropsRig } from './dumbbellRig';
import type { MannequinVectors } from './mannequinRig';
import { type ResourceTracker } from './stageHelpers';

export interface PropsRig {
  applyProps: (pose: RigPose3D, weightLabel: string | null, vectors: MannequinVectors) => void;
  setWeightLabel: (nextLabel: string) => void;
  setStageTheme: (theme: StageTheme) => void;
  setAvatarStyle: (style: 'trainer' | 'mannequin') => void;
  rebuildMotionGuides: (nextAnim: AnimationId) => void;
  dispose: () => void;
}

export function createPropsRig(
  scene: Scene,
  tracker: ResourceTracker,
  matTrimMat: MeshStandardMaterial,
  initialWeightLabel: string | null,
  initialAnimation: AnimationId,
  initialStageTheme: StageTheme = 'terrace',
  initialAvatarStyle: 'trainer' | 'mannequin' = 'trainer',
): PropsRig {
  const { trackGeo, trackMat } = tracker;

  // 1. Dumbbells (left, right, and single shared)
  const dumbbellRig = createDumbbellPropsRig(scene, tracker, initialWeightLabel);

  // 2. Elastic resistance band (flat double-strand closed loop)
  const bandRig = createBandRig(scene, tracker);

  // 3. Foam roller with subtle longitudinal traction ribs
  const rollerGroup = new Group();
  const rollerBodyGeo = trackGeo(
    new CylinderGeometry(RIG_DIMENSIONS.rollerRadius, RIG_DIMENSIONS.rollerRadius, 0.48, 24),
  );
  const rollerBodyMat = trackMat(
    new MeshStandardMaterial({
      color: new Color(0x0ea5e9),
      roughness: 0.65,
      metalness: 0.08,
    }),
  );
  const rollerBody = new Mesh(rollerBodyGeo, rollerBodyMat);
  rollerBody.castShadow = true;
  rollerBody.receiveShadow = true;
  rollerGroup.add(rollerBody);

  const rollerCoreGeo = trackGeo(new CylinderGeometry(0.044, 0.044, 0.49, 16));
  const rollerCoreMat = trackMat(
    new MeshStandardMaterial({ color: new Color(0x0f172a), roughness: 0.7 }),
  );
  rollerGroup.add(new Mesh(rollerCoreGeo, rollerCoreMat));

  const rollerRibGeo = trackGeo(new BoxGeometry(0.012, 0.46, 0.012));
  const rollerRibMat = trackMat(
    new MeshStandardMaterial({ color: new Color(0x38bdf8), roughness: 0.5 }),
  );
  for (let i = 0; i < 8; i += 1) {
    const angle = (i / 8) * Math.PI * 2;
    const rib = new Mesh(rollerRibGeo, rollerRibMat);
    rib.position.set(
      Math.cos(angle) * (RIG_DIMENSIONS.rollerRadius - 0.002),
      0,
      Math.sin(angle) * (RIG_DIMENSIONS.rollerRadius - 0.002),
    );
    rib.rotation.y = -angle;
    rollerGroup.add(rib);
  }
  rollerGroup.visible = false;
  scene.add(rollerGroup);

  // 4. Theme-matched architectural wall for wall exercises
  //    - Sunlit Terrace: warm white stucco patio wall with travertine coping cap & stone plinth
  //    - Zen Loft: warm-gray Venetian plaster wall with oak cap & dark walnut baseboard
  //    - Dark Studio: frosted dark-slate glass panel with emerald glow base trim
  const wallGroup = new Group();
  const wallPanelGeo = trackGeo(new BoxGeometry(1.9, 2.05, 0.06));
  const wallPanelMat = trackMat(
    new MeshStandardMaterial({
      color: new Color(0xf4f0e8),
      roughness: 0.92,
      metalness: 0.0,
      transparent: false,
      opacity: 1,
    }),
  );
  const wallPanel = new Mesh(wallPanelGeo, wallPanelMat);
  wallPanel.castShadow = false;
  wallPanel.receiveShadow = true;
  wallGroup.add(wallPanel);

  const wallCapMat = trackMat(
    new MeshStandardMaterial({
      color: new Color(0xded6c8),
      roughness: 0.82,
      metalness: 0.02,
    }),
  );
  const wallCap = new Mesh(trackGeo(new BoxGeometry(1.96, 0.055, 0.095)), wallCapMat);
  wallCap.position.y = 1.04;
  wallCap.castShadow = false;
  wallCap.receiveShadow = true;
  wallGroup.add(wallCap);

  const wallBaseMat = trackMat(
    new MeshStandardMaterial({
      color: new Color(0xcbc3b4),
      roughness: 0.86,
      metalness: 0.02,
    }),
  );
  const wallBase = new Mesh(trackGeo(new BoxGeometry(1.94, 0.055, 0.08)), wallBaseMat);
  wallBase.position.y = -1.0;
  wallBase.receiveShadow = true;
  wallGroup.add(wallBase);

  const wallDarkBorder = new Mesh(trackGeo(new BoxGeometry(1.92, 0.025, 0.07)), matTrimMat);
  wallDarkBorder.position.y = -1.01;
  wallGroup.add(wallDarkBorder);

  const applyWallTheme = (theme: StageTheme): void => {
    if (theme === 'terrace') {
      wallPanelMat.color.setHex(0xf4f0e8);
      wallPanelMat.roughness = 0.92;
      wallPanelMat.metalness = 0.0;
      wallPanelMat.transparent = false;
      wallPanelMat.opacity = 1;
      wallPanelMat.needsUpdate = true;

      wallCapMat.color.setHex(0xded6c8);
      wallCapMat.roughness = 0.82;
      wallCap.visible = true;

      wallBaseMat.color.setHex(0xcbc3b4);
      wallBaseMat.roughness = 0.86;
      wallBase.visible = true;
      wallDarkBorder.visible = false;
    } else if (theme === 'zen-loft') {
      wallPanelMat.color.setHex(0xd4cdc3);
      wallPanelMat.roughness = 0.9;
      wallPanelMat.metalness = 0.0;
      wallPanelMat.transparent = false;
      wallPanelMat.opacity = 1;
      wallPanelMat.needsUpdate = true;

      wallCapMat.color.setHex(0x9c7651);
      wallCapMat.roughness = 0.68;
      wallCap.visible = true;

      wallBaseMat.color.setHex(0x4b3526);
      wallBaseMat.roughness = 0.72;
      wallBase.visible = true;
      wallDarkBorder.visible = false;
    } else {
      wallPanelMat.color.setHex(0x1e293b);
      wallPanelMat.roughness = 0.85;
      wallPanelMat.metalness = 0.08;
      wallPanelMat.transparent = true;
      wallPanelMat.opacity = 0.88;
      wallPanelMat.needsUpdate = true;

      wallCap.visible = false;
      wallBase.visible = false;
      wallDarkBorder.visible = true;
    }
  };
  applyWallTheme(initialStageTheme);

  wallGroup.visible = false;
  scene.add(wallGroup);

  // 5. Subtle 3D dashed motion-guide trajectories + peak target dots
  const motionGuideGroup = new Group();
  const applyAvatarStyleToGuides = (style: 'trainer' | 'mannequin'): void => {
    motionGuideGroup.scale.setScalar(style === 'trainer' ? 0.9 : 1);
  };
  applyAvatarStyleToGuides(initialAvatarStyle);
  scene.add(motionGuideGroup);

  const guideLineMat = trackMat(
    new LineDashedMaterial({
      color: new Color(0x10b981),
      dashSize: 0.045,
      gapSize: 0.032,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    }),
  );
  const guideDotGeo = trackGeo(new SphereGeometry(0.015, 12, 10));
  const guideDotMat = trackMat(
    new MeshBasicMaterial({
      color: new Color(0x34d399),
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    }),
  );
  let activeGuideGeometries: BufferGeometry[] = [];

  const rebuildMotionGuides = (nextAnim: AnimationId): void => {
    for (const geo of activeGuideGeometries) {
      geo.dispose();
    }
    activeGuideGeometries = [];
    motionGuideGroup.clear();

    const paths = computeMotionGuidePaths3D(nextAnim);
    for (const pts of paths) {
      const positions = new Float32Array(pts.length * 3);
      for (let i = 0; i < pts.length; i += 1) {
        const pt = pts[i]!;
        positions[i * 3] = pt.x;
        positions[i * 3 + 1] = pt.y;
        positions[i * 3 + 2] = pt.z;
      }
      const lineGeo = new BufferGeometry();
      lineGeo.setAttribute('position', new Float32BufferAttribute(positions, 3));
      activeGuideGeometries.push(lineGeo);

      const line = new Line(lineGeo, guideLineMat);
      line.computeLineDistances();
      motionGuideGroup.add(line);

      const peakPt = pts[pts.length - 1]!;
      const peakDot = new Mesh(guideDotGeo, guideDotMat);
      peakDot.position.set(peakPt.x, peakPt.y, peakPt.z);
      motionGuideGroup.add(peakDot);
    }
  };

  rebuildMotionGuides(initialAnimation);

  // Scratch vectors (zero per-frame allocations)
  const tmpDir = new Vector3();
  const tmpQuat = new Quaternion();
  const wallBaseNormal = new Vector3(0, 0, 1);

  return {
    applyProps(pose, weightLabel, vectors) {
      dumbbellRig.apply(pose, weightLabel, vectors);
      bandRig.applyBand(pose.prop, vectors);

      if (pose.prop.kind === 'foam-roller') {
        rollerGroup.visible = true;
        rollerGroup.position.set(pose.prop.position.x, pose.prop.position.y, pose.prop.position.z);
        if (pose.prop.axis === 'z') {
          rollerGroup.rotation.set(Math.PI / 2, pose.prop.rollAngle, 0);
        } else {
          rollerGroup.rotation.set(0, pose.prop.rollAngle, Math.PI / 2);
        }
      } else {
        rollerGroup.visible = false;
      }

      if (pose.prop.kind === 'wall') {
        wallGroup.visible = true;
        wallGroup.position.set(pose.prop.center.x, pose.prop.center.y, pose.prop.center.z);
        tmpDir.set(pose.prop.normal.x, pose.prop.normal.y, pose.prop.normal.z).normalize();
        tmpQuat.setFromUnitVectors(wallBaseNormal, tmpDir);
        wallGroup.quaternion.copy(tmpQuat);
      } else {
        wallGroup.visible = false;
      }
    },

    setWeightLabel: dumbbellRig.setWeightLabel,

    setStageTheme: applyWallTheme,
    setAvatarStyle: applyAvatarStyleToGuides,

    rebuildMotionGuides,

    dispose() {
      dumbbellRig.dispose();
      for (const geo of activeGuideGeometries) geo.dispose();
      activeGuideGeometries = [];
    },
  };
}
