/**
 * Pure 3D pose definitions for expanded standing bodyweight & cardio exercises.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildAnatomicalFrame, lerp3, makeArm, makeLeg, normalize3, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const BODYWEIGHT_STANDING_3D_ANIMATIONS: Partial<
  Record<AnimationId, Animation3DDefinition>
> = {
  'jumping-jacks': {
    id: 'jumping-jacks',
    cameraPreset: 'front',
    computePose: (p) => {
      // Airborne hop arc: legs extend and lift off the mat mid-transition, landing with a soft knee bounce.
      const hop = Math.sin(Math.PI * p) * 0.065;
      const pelvisY = lerp(0.84, 0.79, p) + hop * 1.35;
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

      const armAngle = lerp(-1.28, 1.28, p);
      const armR = 0.5;
      const lHand = v3(
        f.lShoulder.x + Math.cos(armAngle) * armR,
        f.lShoulder.y + Math.sin(armAngle) * armR,
        0.07,
      );
      const rHand = v3(
        f.rShoulder.x - Math.cos(armAngle) * armR,
        f.rShoulder.y + Math.sin(armAngle) * armR,
        0.07,
      );

      const footX = lerp(0.13, 0.33, p);
      const footY = RIG_DIMENSIONS.footSoleY + hop;
      const toeDirY = -Math.sin(Math.PI * p) * 0.35;
      return {
        ...f,
        leftArm: makeArm(f.lShoulder, lHand, v3(0.25, -0.2, -0.95)),
        rightArm: makeArm(f.rShoulder, rHand, v3(-0.25, -0.2, -0.95)),
        leftLeg: makeLeg(f.lHip, v3(footX, footY, 0), v3(0.2, 0.1, 1), v3(0.15, toeDirY, 0.92)),
        rightLeg: makeLeg(f.rHip, v3(-footX, footY, 0), v3(-0.2, 0.1, 1), v3(-0.15, toeDirY, 0.92)),
        cameraPreset: 'front',
        prop: { kind: 'none' },
      };
    },
  },

  burpee: {
    id: 'burpee',
    cameraPreset: 'floor-three-quarter',
    computePose: (p) => {
      const arc = Math.sin(Math.PI * p);
      const angle = lerp(Math.PI / 2, Math.PI - 0.14, p);
      const upX = Math.cos(angle);
      const upY = Math.sin(angle);
      const fwdX = -Math.sin(angle);
      const fwdY = Math.cos(angle);

      const pelvis = lerp3(v3(-0.08, 0.87, 0), v3(0.08, 0.32, 0), p);
      const chest = v3(pelvis.x + 0.45 * upX, pelvis.y + 0.45 * upY, 0);
      const head = v3(chest.x + 0.2 * upX, chest.y + 0.2 * upY, 0);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(fwdX, fwdY, 0),
        headForward: v3(fwdX, fwdY, 0),
      });

      const handX = lerp(-0.22, -0.36, p) - 0.14 * arc;
      const handY = lerp(1.28, RIG_DIMENSIONS.handFloorY, p);
      const handZ = lerp(0.19, 0.23, p);

      const footX = lerp(-0.08, 0.74, p);
      const footY = lerp(RIG_DIMENSIONS.footSoleY, 0.08, p);
      const kneePole = normalize3(v3(fwdX, fwdY, 0));
      const footDir = normalize3(lerp3(v3(-1, 0, 0), v3(-0.2, -0.98, 0), p));

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(handX, handY, handZ), v3(0.55, 0.25, 0.8)),
        rightArm: makeArm(f.rShoulder, v3(handX, handY, -handZ), v3(0.55, 0.25, -0.8)),
        leftLeg: makeLeg(f.lHip, v3(footX, footY, 0.15), kneePole, footDir),
        rightLeg: makeLeg(f.rHip, v3(footX, footY, -0.15), kneePole, footDir),
        cameraPreset: 'floor-three-quarter',
        prop: { kind: 'none' },
      };
    },
  },

  sprawl: {
    id: 'sprawl',
    cameraPreset: 'floor-three-quarter',
    computePose: (p) => {
      // C-infinity smooth staggered sprawl stages (zero velocity corners):
      // squatP leads early (drop hips & plant hands while feet stay under hips),
      // kickP lags smoothly (shoot legs back into high plank once hands approach the mat).
      const squatP = 1 - (1 - p) * (1 - p);
      const kickP = p * p;

      const angle =
        Math.PI / 2 - 0.08 + squatP * 0.66 + kickP * (Math.PI - 0.14 - (Math.PI / 2 - 0.08 + 0.66));
      const upX = Math.cos(angle);
      const upY = Math.sin(angle);
      const fwdX = -Math.sin(angle);
      const fwdY = Math.cos(angle);

      const pelvis = v3(
        -0.08 + squatP * 0.12 + kickP * 0.04,
        0.84 - squatP * 0.36 - kickP * 0.14,
        0,
      );
      const chest = v3(pelvis.x + 0.45 * upX, pelvis.y + 0.45 * upY, 0);
      const head = v3(chest.x + 0.2 * upX, chest.y + 0.2 * upY, 0);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(fwdX, fwdY, 0),
        headForward: v3(fwdX, fwdY, 0),
      });

      // Hands reach down during squatP and plant cleanly as hips settle into the plank.
      const handX = lerp(-0.22, -0.34, squatP);
      const handY = lerp(1.08, RIG_DIMENSIONS.handFloorY, p);
      const handZ = lerp(0.2, 0.23, squatP);

      // Feet stay planted during the initial squat, then shoot back smoothly during kickP.
      const footX = lerp(-0.08, 0.74, kickP);
      const footY = lerp(RIG_DIMENSIONS.footSoleY, 0.08, kickP);
      const kneePole = normalize3(lerp3(v3(-0.95, 0.3, 0), v3(-0.25, -0.97, 0), kickP));
      const footDir = normalize3(lerp3(v3(-1, 0, 0), v3(-0.2, -0.98, 0), kickP));

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(handX, handY, handZ), v3(0.55, 0.25, 0.8)),
        rightArm: makeArm(f.rShoulder, v3(handX, handY, -handZ), v3(0.55, 0.25, -0.8)),
        leftLeg: makeLeg(f.lHip, v3(footX, footY, 0.16), kneePole, footDir),
        rightLeg: makeLeg(f.rHip, v3(footX, footY, -0.16), kneePole, footDir),
        cameraPreset: 'floor-three-quarter',
        prop: { kind: 'none' },
      };
    },
  },

  'high-knees': {
    id: 'high-knees',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      const pelvisY = lerp(0.86, 0.87, p);
      const pelvis = v3(0, pelvisY, 0);
      const chest = v3(0, pelvisY + 0.45, 0.02);
      const head = v3(0, pelvisY + 0.65, 0.03);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 0, 1),
        headForward: v3(0, 0, 1),
      });

      const lHand = v3(0.24, lerp(0.92, 1.24, p), lerp(-0.12, 0.28, p));
      const rHand = v3(-0.24, lerp(1.18, 0.92, p), lerp(0.24, -0.14, p));

      const rAnkle = lerp3(v3(-0.13, RIG_DIMENSIONS.footSoleY, -0.02), v3(-0.13, 0.42, 0.24), p);
      const rFootDir = normalize3(lerp3(v3(0, 0, 1), v3(0, -0.35, 0.94), p));

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, lHand, v3(0.18, -0.5, -0.85)),
        rightArm: makeArm(f.rShoulder, rHand, v3(-0.18, -0.5, -0.85)),
        leftLeg: makeLeg(f.lHip, v3(0.13, RIG_DIMENSIONS.footSoleY, 0), v3(0, 0.1, 1), v3(0, 0, 1)),
        rightLeg: makeLeg(f.rHip, rAnkle, v3(0, 0.25, 1), rFootDir),
        cameraPreset: 'three-quarter',
        prop: { kind: 'none' },
      };
    },
  },

  'squat-jump': {
    id: 'squat-jump',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      const pelvis = lerp3(v3(0, 0.52, -0.14), v3(0, 0.87, 0), p);
      const chest = lerp3(v3(0, 0.92, 0.04), v3(0, 1.32, 0), p);
      const head = lerp3(v3(0, 1.11, 0.11), v3(0, 1.52, 0), p);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 0, 1),
        headForward: v3(0, 0, 1),
      });

      const arc = Math.sin(Math.PI * p);
      const handX = lerp(0.25, 0.22, p);
      const handY = lerp(0.72, 1.56, p);
      const handZ = lerp(-0.08, 0.14, p) + 0.24 * arc;

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(handX, handY, handZ), v3(0.25, -0.35, -0.9)),
        rightArm: makeArm(f.rShoulder, v3(-handX, handY, handZ), v3(-0.25, -0.35, -0.9)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.18, RIG_DIMENSIONS.footSoleY, 0),
          v3(0.15, 0.1, 1),
          v3(0.1, 0, 0.99),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(-0.18, RIG_DIMENSIONS.footSoleY, 0),
          v3(-0.15, 0.1, 1),
          v3(-0.1, 0, 0.99),
        ),
        cameraPreset: 'three-quarter',
        prop: { kind: 'none' },
      };
    },
  },

  'forward-lunge': {
    id: 'forward-lunge',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      const pelvis = lerp3(v3(0, 0.79, 0), v3(0, 0.56, 0.08), p);
      const chest = v3(0, pelvis.y + 0.45, pelvis.z + lerp(0.01, 0.04, p));
      const head = v3(0, chest.y + 0.2, chest.z + 0.02);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 0, 1),
        headForward: v3(0, 0, 1),
      });

      const lHand = v3(0.24, lerp(0.95, 0.86, p), lerp(0.06, 0.24, p));
      const rHand = v3(-0.24, lerp(0.95, 0.86, p), lerp(0.06, 0.24, p));

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, lHand, v3(0.22, -0.5, -0.85)),
        rightArm: makeArm(f.rShoulder, rHand, v3(-0.22, -0.5, -0.85)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.15, lerp(RIG_DIMENSIONS.footSoleY, 0.11, p), -0.32),
          v3(0.05, 0.1, 1),
          v3(0, 0, 1),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(-0.15, RIG_DIMENSIONS.footSoleY, 0.34),
          v3(-0.05, 0.15, 1),
          v3(0, 0, 1),
        ),
        cameraPreset: 'three-quarter',
        prop: { kind: 'none' },
      };
    },
  },
};
