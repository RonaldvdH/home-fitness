/**
 * Pure 3D pose definitions for Bodyweight pushup & plank variations.
 * All poses use `buildAnatomicalFrame` for right-handed orientation and floor grounding.
 * Zero DOM, WebGL, or Three.js dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildAnatomicalFrame, lerp3, makeArm, makeLeg, normalize3, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const BODYWEIGHT_PUSHUP_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> =
  {
    'knee-pushup': {
      id: 'knee-pushup',
      cameraPreset: 'floor-three-quarter',
      computePose: (p) => {
        // Straight plank line hinging cleanly from anchored knees (x=0.48, y=0.06) to shoulders.
        const xShift = lerp(0, -0.04, p);
        const chestY = lerp(0.5, 0.22, p);
        const pelvisY = lerp(0.32, 0.19, p);
        const chest = v3(-0.28 + xShift, chestY, 0);
        const pelvis = v3(0.14 + xShift, pelvisY, 0);
        const head = v3(-0.48 + xShift, chestY + 0.05, 0);
        const f = buildAnatomicalFrame({
          pelvis,
          chest,
          head,
          pelvisForward: v3(0, -1, 0),
          headForward: v3(-0.3, -0.95, 0),
        });

        // Shins rest naturally behind the anchored knees with ankles low and relaxed.
        const ankleX = lerp(0.84, 0.86, p);
        const ankleY = lerp(0.16, 0.18, p);
        return {
          ...f,
          leftArm: makeArm(
            f.lShoulder,
            v3(-0.28, RIG_DIMENSIONS.handFloorY, 0.24),
            v3(0.65, 0.35, 0.7),
          ),
          rightArm: makeArm(
            f.rShoulder,
            v3(-0.28, RIG_DIMENSIONS.handFloorY, -0.24),
            v3(0.65, 0.35, -0.7),
          ),
          leftLeg: makeLeg(
            f.lHip,
            v3(ankleX, ankleY, 0.13),
            v3(-0.15, -0.98, 0),
            v3(0.95, 0.25, 0),
          ),
          rightLeg: makeLeg(
            f.rHip,
            v3(ankleX, ankleY, -0.13),
            v3(-0.15, -0.98, 0),
            v3(0.95, 0.25, 0),
          ),
          cameraPreset: 'floor-three-quarter',
          prop: { kind: 'none' },
        };
      },
    },

    'diamond-pushup': {
      id: 'diamond-pushup',
      cameraPreset: 'floor-three-quarter',
      computePose: (p) => {
        const xShift = lerp(0, -0.06, p);
        const chestY = lerp(0.53, 0.24, p);
        const pelvisY = lerp(0.42, 0.2, p);
        const chest = v3(-0.32 + xShift, chestY, 0);
        const pelvis = v3(0.13 + xShift, pelvisY, 0);
        const head = v3(-0.52 + xShift, chestY + 0.05, 0);
        const f = buildAnatomicalFrame({
          pelvis,
          chest,
          head,
          pelvisForward: v3(0, -1, 0),
          headForward: v3(-0.3, -0.95, 0),
        });

        return {
          ...f,
          leftArm: makeArm(
            f.lShoulder,
            v3(-0.3, RIG_DIMENSIONS.handFloorY, 0.08),
            v3(0.82, 0.35, 0.45),
          ),
          rightArm: makeArm(
            f.rShoulder,
            v3(-0.3, RIG_DIMENSIONS.handFloorY, -0.08),
            v3(0.82, 0.35, -0.45),
          ),
          leftLeg: makeLeg(f.lHip, v3(0.86, 0.08, 0.13), v3(0, -1, 0), v3(-0.2, -0.98, 0)),
          rightLeg: makeLeg(f.rHip, v3(0.86, 0.08, -0.13), v3(0, -1, 0), v3(-0.2, -0.98, 0)),
          cameraPreset: 'floor-three-quarter',
          prop: { kind: 'none' },
        };
      },
    },

    'wide-pushup': {
      id: 'wide-pushup',
      cameraPreset: 'floor-three-quarter',
      computePose: (p) => {
        const xShift = lerp(0, -0.07, p);
        const chestY = lerp(0.52, 0.24, p);
        const pelvisY = lerp(0.42, 0.2, p);
        const chest = v3(-0.32 + xShift, chestY, 0);
        const pelvis = v3(0.13 + xShift, pelvisY, 0);
        const head = v3(-0.52 + xShift, chestY + 0.05, 0);
        const f = buildAnatomicalFrame({
          pelvis,
          chest,
          head,
          pelvisForward: v3(0, -1, 0),
          headForward: v3(-0.3, -0.95, 0),
        });

        return {
          ...f,
          leftArm: makeArm(
            f.lShoulder,
            v3(-0.32, RIG_DIMENSIONS.handFloorY, 0.32),
            v3(0.45, 0.35, 0.82),
          ),
          rightArm: makeArm(
            f.rShoulder,
            v3(-0.32, RIG_DIMENSIONS.handFloorY, -0.32),
            v3(0.45, 0.35, -0.82),
          ),
          leftLeg: makeLeg(f.lHip, v3(0.86, 0.08, 0.13), v3(0, -1, 0), v3(-0.2, -0.98, 0)),
          rightLeg: makeLeg(f.rHip, v3(0.86, 0.08, -0.13), v3(0, -1, 0), v3(-0.2, -0.98, 0)),
          cameraPreset: 'floor-three-quarter',
          prop: { kind: 'none' },
        };
      },
    },

    'pike-pushup': {
      id: 'pike-pushup',
      cameraPreset: 'floor-three-quarter',
      computePose: (p) => {
        const torsoAngle = lerp(0.58, 0.86, p);
        const pelvis = v3(lerp(0.16, 0.04, p), lerp(0.76, 0.66, p), 0);
        const chest = v3(
          pelvis.x - Math.cos(torsoAngle) * RIG_DIMENSIONS.torsoLength,
          pelvis.y - Math.sin(torsoAngle) * RIG_DIMENSIONS.torsoLength,
          0,
        );
        const head = v3(
          chest.x - Math.cos(torsoAngle) * RIG_DIMENSIONS.neckHeadOffset,
          chest.y - Math.sin(torsoAngle) * RIG_DIMENSIONS.neckHeadOffset,
          0,
        );
        const f = buildAnatomicalFrame({
          pelvis,
          chest,
          head,
          pelvisForward: v3(Math.sin(torsoAngle), -Math.cos(torsoAngle), 0),
          headForward: v3(Math.sin(torsoAngle), -Math.cos(torsoAngle), 0),
        });

        return {
          ...f,
          leftArm: makeArm(
            f.lShoulder,
            v3(-0.3, RIG_DIMENSIONS.handFloorY, 0.24),
            v3(0.72, 0.35, 0.58),
          ),
          rightArm: makeArm(
            f.rShoulder,
            v3(-0.3, RIG_DIMENSIONS.handFloorY, -0.24),
            v3(0.72, 0.35, -0.58),
          ),
          leftLeg: makeLeg(f.lHip, v3(0.62, 0.08, 0.13), v3(-0.5, -0.85, 0), v3(-0.5, -0.86, 0)),
          rightLeg: makeLeg(f.rHip, v3(0.62, 0.08, -0.13), v3(-0.5, -0.85, 0), v3(-0.5, -0.86, 0)),
          cameraPreset: 'floor-three-quarter',
          prop: { kind: 'none' },
        };
      },
    },

    'archer-pushup': {
      id: 'archer-pushup',
      cameraPreset: 'floor-three-quarter',
      computePose: (p) => {
        const xShift = lerp(0, -0.06, p);
        const zShift = lerp(0, -0.08, p);
        const chestY = lerp(0.52, 0.26, p);
        const pelvisY = lerp(0.42, 0.22, p);
        const chest = v3(-0.32 + xShift, chestY, zShift);
        const pelvis = v3(0.13 + xShift, pelvisY, zShift * 0.75);
        const head = v3(-0.52 + xShift, chestY + 0.05, zShift);
        const f = buildAnatomicalFrame({
          pelvis,
          chest,
          head,
          pelvisForward: v3(0, -1, 0),
          headForward: v3(-0.3, -0.95, 0),
        });

        return {
          ...f,
          leftArm: makeArm(
            f.lShoulder,
            v3(-0.32, RIG_DIMENSIONS.handFloorY, 0.28),
            v3(0.5, 0.45, 0.75),
          ),
          rightArm: makeArm(
            f.rShoulder,
            v3(-0.32, RIG_DIMENSIONS.handFloorY, -0.28),
            v3(0.65, 0.35, -0.7),
          ),
          leftLeg: makeLeg(f.lHip, v3(0.86, 0.08, 0.14), v3(0, -1, 0), v3(-0.2, -0.98, 0)),
          rightLeg: makeLeg(f.rHip, v3(0.86, 0.08, -0.14), v3(0, -1, 0), v3(-0.2, -0.98, 0)),
          cameraPreset: 'floor-three-quarter',
          prop: { kind: 'none' },
        };
      },
    },

    'spiderman-pushup': {
      id: 'spiderman-pushup',
      cameraPreset: 'floor-three-quarter',
      computePose: (p) => {
        const xShift = lerp(0, -0.06, p);
        const chestY = lerp(0.55, 0.26, p);
        const pelvisY = lerp(0.43, 0.22, p);
        const chest = v3(-0.32 + xShift, chestY, 0);
        const pelvis = v3(0.13 + xShift, pelvisY, 0);
        const head = v3(-0.52 + xShift, chestY + 0.05, 0);
        const f = buildAnatomicalFrame({
          pelvis,
          chest,
          head,
          pelvisForward: v3(0, -1, 0),
          headForward: v3(-0.3, -0.95, 0),
        });

        const rAnkle = lerp3(v3(0.86, 0.08, -0.13), v3(0.24, 0.16, -0.22), p);
        const rKneePole = normalize3(lerp3(v3(0, -0.35, -0.94), v3(-0.62, 0.25, -0.74), p));
        const rFootDir = normalize3(lerp3(v3(-0.2, -0.98, 0), v3(0.7, -0.4, -0.58), p));

        return {
          ...f,
          leftArm: makeArm(
            f.lShoulder,
            v3(-0.32, RIG_DIMENSIONS.handFloorY, 0.24),
            v3(0.65, 0.35, 0.7),
          ),
          rightArm: makeArm(
            f.rShoulder,
            v3(-0.32, RIG_DIMENSIONS.handFloorY, -0.24),
            v3(0.65, 0.35, -0.7),
          ),
          leftLeg: makeLeg(f.lHip, v3(0.86, 0.08, 0.13), v3(0, -1, 0), v3(-0.2, -0.98, 0)),
          rightLeg: makeLeg(f.rHip, rAnkle, rKneePole, rFootDir),
          cameraPreset: 'floor-three-quarter',
          prop: { kind: 'none' },
        };
      },
    },

    'sphinx-pushup': {
      id: 'sphinx-pushup',
      cameraPreset: 'floor-three-quarter',
      computePose: (p) => {
        const xShift = lerp(0, -0.07, p);
        const chestY = lerp(0.52, 0.26, p);
        const pelvisY = lerp(0.41, 0.21, p);
        const chest = v3(-0.32 + xShift, chestY, 0);
        const pelvis = v3(0.13 + xShift, pelvisY, 0);
        const head = v3(-0.52 + xShift, chestY + 0.05, 0);
        const f = buildAnatomicalFrame({
          pelvis,
          chest,
          head,
          pelvisForward: v3(0, -1, 0),
          headForward: v3(-0.3, -0.95, 0),
        });

        return {
          ...f,
          leftArm: makeArm(
            f.lShoulder,
            v3(-0.37, RIG_DIMENSIONS.handFloorY, 0.2),
            v3(0.92, 0.2, 0.2),
          ),
          rightArm: makeArm(
            f.rShoulder,
            v3(-0.37, RIG_DIMENSIONS.handFloorY, -0.2),
            v3(0.92, 0.2, -0.2),
          ),
          leftLeg: makeLeg(f.lHip, v3(0.86, 0.08, 0.13), v3(0, -1, 0), v3(-0.2, -0.98, 0)),
          rightLeg: makeLeg(f.rHip, v3(0.86, 0.08, -0.13), v3(0, -1, 0), v3(-0.2, -0.98, 0)),
          cameraPreset: 'floor-three-quarter',
          prop: { kind: 'none' },
        };
      },
    },

    inchworm: {
      id: 'inchworm',
      cameraPreset: 'floor-three-quarter',
      computePose: (p) => {
        const pelvis = lerp3(v3(0.46, 0.77, 0), v3(0.06, 0.3, 0), p);
        const torsoAngle = lerp(0.52, -0.14, p);
        const dirX = -Math.cos(torsoAngle);
        const dirY = -Math.sin(torsoAngle);
        const chest = v3(pelvis.x + 0.45 * dirX, pelvis.y + 0.45 * dirY, 0);
        const head = v3(chest.x + 0.2 * dirX, chest.y + 0.2 * dirY, 0);
        const f = buildAnatomicalFrame({
          pelvis,
          chest,
          head,
          pelvisForward: v3(-dirY, dirX, 0),
          headForward: v3(-dirY, dirX, 0),
        });

        const handX = chest.x;
        return {
          ...f,
          leftArm: makeArm(
            f.lShoulder,
            v3(handX, RIG_DIMENSIONS.handFloorY, 0.23),
            v3(0.65, 0.35, 0.7),
          ),
          rightArm: makeArm(
            f.rShoulder,
            v3(handX, RIG_DIMENSIONS.handFloorY, -0.23),
            v3(0.65, 0.35, -0.7),
          ),
          leftLeg: makeLeg(f.lHip, v3(0.8, 0.08, 0.16), v3(-0.3, -0.95, 0), v3(-0.3, -0.95, 0)),
          rightLeg: makeLeg(f.rHip, v3(0.8, 0.08, -0.16), v3(-0.3, -0.95, 0), v3(-0.3, -0.95, 0)),
          cameraPreset: 'floor-three-quarter',
          prop: { kind: 'none' },
        };
      },
    },

    'commando-plank': {
      id: 'commando-plank',
      cameraPreset: 'floor-three-quarter',
      computePose: (p) => {
        const xShift = lerp(0, -0.05, p);
        const chestY = lerp(0.52, 0.28, p);
        const pelvisY = lerp(0.41, 0.23, p);
        const chest = v3(-0.32 + xShift, chestY, 0);
        const pelvis = v3(0.13 + xShift, pelvisY, 0);
        const head = v3(-0.52 + xShift, chestY + 0.05, 0);
        const f = buildAnatomicalFrame({
          pelvis,
          chest,
          head,
          pelvisForward: v3(0, -1, 0),
          headForward: v3(-0.3, -0.95, 0),
        });

        const lHandX = lerp(-0.32, -0.39, Math.pow(p, 1.15));
        const rHandX = lerp(-0.32, -0.39, Math.pow(p, 0.85));

        return {
          ...f,
          leftArm: makeArm(
            f.lShoulder,
            v3(lHandX, RIG_DIMENSIONS.handFloorY, 0.21),
            v3(0.92, 0.2, 0.2),
          ),
          rightArm: makeArm(
            f.rShoulder,
            v3(rHandX, RIG_DIMENSIONS.handFloorY, -0.21),
            v3(0.92, 0.2, -0.2),
          ),
          leftLeg: makeLeg(f.lHip, v3(0.86, 0.08, 0.14), v3(0, -1, 0), v3(-0.2, -0.98, 0)),
          rightLeg: makeLeg(f.rHip, v3(0.86, 0.08, -0.14), v3(0, -1, 0), v3(-0.2, -0.98, 0)),
          cameraPreset: 'floor-three-quarter',
          prop: { kind: 'none' },
        };
      },
    },
  };
