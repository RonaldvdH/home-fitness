/**
 * Pure 3D pose definitions for expanded standing bodyweight & lower-body exercises.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildAnatomicalFrame, lerp3, makeArm, makeLeg, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const BODYWEIGHT_STANDING_3D_ANIMATIONS: Partial<
  Record<AnimationId, Animation3DDefinition>
> = {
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
