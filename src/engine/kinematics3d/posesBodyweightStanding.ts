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
};
