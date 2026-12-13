/**
 * Pure 3D pose definitions for expanded standing bodyweight & lower-body exercises.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildAnatomicalFrame, lerp3, makeArm, makeLeg, normalize3, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const BODYWEIGHT_STANDING_3D_ANIMATIONS: Partial<
  Record<AnimationId, Animation3DDefinition>
> = {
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
};
