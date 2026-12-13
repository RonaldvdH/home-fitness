/**
 * Pure 3D pose definitions for expanded floor & core bodyweight exercises.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildAnatomicalFrame, lerp3, makeArm, makeLeg, normalize3, v3 } from './ik';
import type { Animation3DDefinition } from './types';

export const BODYWEIGHT_FLOOR_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'bicycle-crunch': {
    id: 'bicycle-crunch',
    cameraPreset: 'floor-low',
    computePose: (p) => {
      const pelvis = v3(0.05, 0.09, 0);
      const chest = v3(-0.37, 0.24, 0);
      const head = v3(-0.54, 0.35, 0);
      const twist = lerp(-0.36, 0.36, p);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0.32, 0.94, 0),
        chestForward: normalize3(v3(0.32, 0.94, twist)),
        headForward: normalize3(v3(0.32, 0.94, twist * 0.85)),
      });

      const lHand = v3(-0.48, 0.37, -0.22 + twist * 0.12);
      const rHand = v3(-0.48, 0.37, 0.22 + twist * 0.12);

      const lAnkle = lerp3(v3(0.84, 0.24, -0.14), v3(0.36, 0.44, -0.14), p);
      const rAnkle = lerp3(v3(0.36, 0.44, 0.14), v3(0.84, 0.24, 0.14), p);

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, lHand, v3(0.15, 0.25, -0.95)),
        rightArm: makeArm(f.rShoulder, rHand, v3(0.15, 0.25, 0.95)),
        leftLeg: makeLeg(f.lHip, lAnkle, v3(-0.2, 0.98, 0), v3(0.5, 0.86, 0)),
        rightLeg: makeLeg(f.rHip, rAnkle, v3(-0.2, 0.98, 0), v3(0.5, 0.86, 0)),
        cameraPreset: 'floor-low',
        prop: { kind: 'none' },
      };
    },
  },
};
