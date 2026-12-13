/**
 * Pure 3D pose definitions for expanded standing bodyweight & cardio exercises.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildAnatomicalFrame, lerp3, makeArm, makeLeg, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const BODYWEIGHT_STANDING_3D_ANIMATIONS: Partial<
  Record<AnimationId, Animation3DDefinition>
> = {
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
};
