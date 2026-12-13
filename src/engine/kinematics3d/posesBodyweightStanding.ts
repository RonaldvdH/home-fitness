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
  'split-lunge': {
    id: 'split-lunge',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      const pelvis = lerp3(v3(0, 0.54, 0.06), v3(0, 0.79, 0.02), p);
      const chest = v3(0, pelvis.y + 0.45, pelvis.z + lerp(0.05, 0.01, p));
      const head = v3(0, chest.y + 0.2, chest.z + 0.02);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 0, 1),
        headForward: v3(0, 0, 1),
      });

      const lHand = v3(0.25, pelvis.y + lerp(0.06, 0.34, p), lerp(-0.2, 0.34, p));
      const rHand = v3(-0.25, pelvis.y + lerp(0.34, 0.06, p), lerp(0.32, -0.2, p));

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, lHand, v3(0.2, -0.45, -0.86)),
        rightArm: makeArm(f.rShoulder, rHand, v3(-0.2, -0.45, -0.86)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.15, lerp(0.11, RIG_DIMENSIONS.footSoleY, p), -0.32),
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
