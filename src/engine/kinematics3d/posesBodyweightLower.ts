/**
 * Pure 3D pose definitions for Bodyweight lower-body & lunge variations.
 * All poses use `buildAnatomicalFrame` for right-handed orientation and floor grounding.
 * Zero DOM, WebGL, or Three.js dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { add3, buildAnatomicalFrame, lerp3, makeArm, makeLeg, normalize3, scale3, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const BODYWEIGHT_LOWER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'split-lunge': {
    id: 'split-lunge',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      // Explosive jump lunge: scissor-switches legs mid-air with an airborne hop and soft landing.
      const hop = Math.sin(Math.PI * p);
      const pelvisY = 0.56 + hop * 0.31;
      const pelvis = v3(0, pelvisY, 0.02);
      const chest = v3(0, pelvisY + 0.45, pelvis.z + lerp(0.04, 0.04, p) - hop * 0.03);
      const head = v3(0, chest.y + 0.2, chest.z + 0.02);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 0, 1),
        headForward: v3(0, 0, 1),
      });

      const lHand = v3(0.24, pelvisY + lerp(0.32, 0.08, p), lerp(0.3, -0.2, p));
      const rHand = v3(-0.24, pelvisY + lerp(0.08, 0.32, p), lerp(-0.2, 0.3, p));

      const lFootZ = lerp(-0.32, 0.34, p);
      const rFootZ = lerp(0.34, -0.32, p);
      const footLift = hop * 0.048;
      const lFootY = RIG_DIMENSIONS.footSoleY + footLift + (1 - p) * 0.055;
      const rFootY = RIG_DIMENSIONS.footSoleY + footLift + p * 0.055;
      const toeDirY = -hop * 0.35;

      return {
        ...f,
        matAxis: 'z',
        leftArm: makeArm(f.lShoulder, lHand, v3(0.2, -0.45, -0.86)),
        rightArm: makeArm(f.rShoulder, rHand, v3(-0.2, -0.45, -0.86)),
        leftLeg: makeLeg(f.lHip, v3(0.15, lFootY, lFootZ), v3(0.05, 0.1, 1), v3(0, toeDirY, 0.94)),
        rightLeg: makeLeg(
          f.rHip,
          v3(-0.15, rFootY, rFootZ),
          v3(-0.05, 0.1, 1),
          v3(0, toeDirY, 0.94),
        ),
        cameraPreset: 'three-quarter',
        prop: { kind: 'none' },
      };
    },
  },

  'side-lunge': {
    id: 'side-lunge',
    cameraPreset: 'front',
    computePose: (p) => {
      const pelvis = lerp3(v3(0, 0.8, 0), v3(-0.26, 0.56, -0.08), p);
      const chest = v3(pelvis.x, pelvis.y + 0.44, pelvis.z + lerp(0.01, 0.12, p));
      const head = v3(chest.x, chest.y + 0.2, chest.z + lerp(0.01, 0.05, p));
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 0, 1),
        headForward: v3(0, 0, 1),
      });

      const handZ = chest.z + lerp(0.2, 0.36, p);
      const handY = chest.y - 0.12;
      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(pelvis.x + 0.16, handY, handZ), v3(0.45, -0.65, -0.6)),
        rightArm: makeArm(f.rShoulder, v3(pelvis.x - 0.16, handY, handZ), v3(-0.45, -0.65, -0.6)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.4, RIG_DIMENSIONS.footSoleY, 0),
          v3(0.15, 0.1, 1),
          v3(0.1, 0, 0.99),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(-0.4, RIG_DIMENSIONS.footSoleY, 0),
          v3(-0.2, 0.1, 1),
          v3(-0.1, 0, 0.99),
        ),
        cameraPreset: 'front',
        prop: { kind: 'none' },
      };
    },
  },

  'cossack-squat': {
    id: 'cossack-squat',
    cameraPreset: 'front',
    computePose: (p) => {
      const pelvis = lerp3(v3(0, 0.77, 0), v3(-0.33, 0.47, -0.1), p);
      const chest = v3(pelvis.x, pelvis.y + 0.44, pelvis.z + lerp(0.01, 0.14, p));
      const head = v3(chest.x, chest.y + 0.2, chest.z + lerp(0.01, 0.05, p));
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 0, 1),
        headForward: v3(0, 0, 1),
      });

      const handZ = chest.z + lerp(0.22, 0.46, p);
      const handY = chest.y - 0.08;
      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(pelvis.x + 0.18, handY, handZ), v3(0.45, -0.6, -0.65)),
        rightArm: makeArm(f.rShoulder, v3(pelvis.x - 0.18, handY, handZ), v3(-0.45, -0.6, -0.65)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.45, RIG_DIMENSIONS.footSoleY, 0),
          v3(0.2, 0.1, 1),
          v3(0.2, 0, 0.98),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(-0.45, RIG_DIMENSIONS.footSoleY, 0),
          v3(-0.25, 0.1, 1),
          v3(-0.2, 0, 0.98),
        ),
        cameraPreset: 'front',
        prop: { kind: 'none' },
      };
    },
  },

  'pistol-squat': {
    id: 'pistol-squat',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      const pelvis = lerp3(v3(0.06, 0.86, 0), v3(0.08, 0.48, -0.1), p);
      const chest = v3(pelvis.x, pelvis.y + 0.44, pelvis.z + lerp(0.02, 0.14, p));
      const head = v3(chest.x, chest.y + 0.2, chest.z + lerp(0.01, 0.05, p));
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 0, 1),
        headForward: v3(0, 0, 1),
      });

      const handZ = chest.z + lerp(0.32, 0.5, p);
      const handY = chest.y - 0.06;
      const rAnkle = lerp3(v3(-0.14, 0.14, 0.22), v3(-0.14, 0.36, 0.66), p);

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(pelvis.x + 0.18, handY, handZ), v3(0.4, -0.6, -0.68)),
        rightArm: makeArm(f.rShoulder, v3(pelvis.x - 0.18, handY, handZ), v3(-0.4, -0.6, -0.68)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.12, RIG_DIMENSIONS.footSoleY, 0),
          v3(0.05, 0.1, 1),
          v3(0, 0, 1),
        ),
        rightLeg: makeLeg(f.rHip, rAnkle, v3(0, 0.35, 0.94), v3(0, 0.75, 0.66)),
        cameraPreset: 'three-quarter',
        prop: { kind: 'none' },
      };
    },
  },

  'calf-raise': {
    id: 'calf-raise',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      const pelvisY = lerp(0.84, 0.91, p);
      const pelvis = v3(0, pelvisY, 0);
      const chest = v3(0, pelvisY + 0.45, 0);
      const head = v3(0, pelvisY + 0.65, 0);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 0, 1),
        headForward: v3(0, 0, 1),
      });

      const footY = lerp(RIG_DIMENSIONS.footSoleY, 0.09, p);
      const footDir = normalize3(lerp3(v3(0, 0, 1), v3(0, -0.35, 0.94), p));

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(0.24, pelvisY + 0.04, 0.08), v3(0.7, -0.3, -0.65)),
        rightArm: makeArm(f.rShoulder, v3(-0.24, pelvisY + 0.04, 0.08), v3(-0.7, -0.3, -0.65)),
        leftLeg: makeLeg(f.lHip, v3(0.14, footY, 0), v3(0, 0.1, 1), footDir),
        rightLeg: makeLeg(f.rHip, v3(-0.14, footY, 0), v3(0, 0.1, 1), footDir),
        cameraPreset: 'three-quarter',
        prop: { kind: 'none' },
      };
    },
  },

  standup: {
    id: 'standup',
    cameraPreset: 'floor-three-quarter',
    computePose: (p) => {
      const angle = lerp(Math.PI - 0.35, Math.PI / 2, p);
      const upX = Math.cos(angle);
      const upY = Math.sin(angle);
      const fwdX = Math.sin(angle);
      const fwdY = -Math.cos(angle);

      const pelvis = lerp3(v3(-0.02, 0.14, 0), v3(0.42, 0.86, 0), p);
      const chest = v3(pelvis.x + 0.45 * upX, pelvis.y + 0.45 * upY, 0);
      const head = v3(chest.x + 0.2 * upX, chest.y + 0.2 * upY, 0);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(fwdX, fwdY, 0),
        headForward: v3(fwdX, fwdY, 0),
      });

      const handX = chest.x + lerp(0.28, 0.34, p);
      const handY = chest.y + lerp(0.12, -0.1, p);
      const kneePole = normalize3(v3(fwdX, fwdY, 0));

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(handX, handY, -0.2), v3(-0.4, -0.5, -0.75)),
        rightArm: makeArm(f.rShoulder, v3(handX, handY, 0.2), v3(-0.4, -0.5, 0.75)),
        leftLeg: makeLeg(f.lHip, v3(0.42, RIG_DIMENSIONS.footSoleY, -0.16), kneePole, v3(1, 0, 0)),
        rightLeg: makeLeg(f.rHip, v3(0.42, RIG_DIMENSIONS.footSoleY, 0.16), kneePole, v3(1, 0, 0)),
        cameraPreset: 'floor-three-quarter',
        prop: { kind: 'none' },
      };
    },
  },

  'crab-reach': {
    id: 'crab-reach',
    cameraPreset: 'floor-three-quarter',
    computePose: (p) => {
      const pelvis = v3(lerp(-0.02, 0.06, p), lerp(0.19, 0.42, p), 0);
      const torsoPitch = lerp(0.7, 0.12, p);
      const chest = v3(
        pelvis.x - Math.cos(torsoPitch) * RIG_DIMENSIONS.torsoLength,
        pelvis.y + Math.sin(torsoPitch) * RIG_DIMENSIONS.torsoLength,
        0,
      );
      const head = v3(
        chest.x - Math.cos(torsoPitch) * RIG_DIMENSIONS.neckHeadOffset * 0.45,
        chest.y + Math.max(0.16, Math.sin(torsoPitch) * RIG_DIMENSIONS.neckHeadOffset),
        0,
      );

      const pelvisFwd = v3(Math.sin(torsoPitch), Math.cos(torsoPitch), 0);
      const twist = lerp(0, 0.36, p);
      const chestFwd = add3(scale3(pelvisFwd, Math.cos(twist)), v3(0, 0, Math.sin(twist)));
      const headFwd = add3(scale3(chestFwd, 0.8), v3(0.32, 0.22, 0.14));

      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: pelvisFwd,
        chestForward: chestFwd,
        headForward: headFwd,
      });

      const leftSupportHand = v3(lerp(-0.36, -0.42, p), RIG_DIMENSIONS.handFloorY, -0.18);
      const reachAngle = lerp(-0.38, 1.5, p);
      const rightHand = v3(
        f.rShoulder.x + Math.cos(reachAngle) * 0.36,
        f.rShoulder.y + Math.sin(reachAngle) * 0.44,
        f.rShoulder.z + lerp(0.16, -0.08, p),
      );

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, leftSupportHand, v3(-0.75, 0.1, -0.65)),
        rightArm: makeArm(f.rShoulder, rightHand, v3(-0.25, -0.35, 0.9)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.54, RIG_DIMENSIONS.footSoleY, -0.14),
          v3(0.35, 0.94, 0),
          v3(1, 0, 0),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(0.54, RIG_DIMENSIONS.footSoleY, 0.14),
          v3(0.35, 0.94, 0),
          v3(1, 0, 0),
        ),
        cameraPreset: 'floor-three-quarter',
        prop: { kind: 'none' },
      };
    },
  },
};
