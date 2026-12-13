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
};
