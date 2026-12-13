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
};
