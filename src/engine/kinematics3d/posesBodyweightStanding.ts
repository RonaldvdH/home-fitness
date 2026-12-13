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
};
