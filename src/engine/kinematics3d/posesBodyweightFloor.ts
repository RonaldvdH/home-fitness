/**
 * Pure 3D pose definitions for expanded floor & core bodyweight exercises.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildSideFrame, lerp3, makeArm, makeLeg, normalize3, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const BODYWEIGHT_FLOOR_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'single-leg-bridge': {
    id: 'single-leg-bridge',
    cameraPreset: 'floor-low',
    computePose: (p) => {
      const chest = v3(-0.4, 0.1, 0);
      const pelvis = v3(lerp(0.06, 0.04, p), lerp(0.09, 0.33, p), 0);
      const head = v3(lerp(-0.6, -0.57, p), lerp(0.108, 0.26, p), 0);
      const f = buildSideFrame(pelvis, chest, head, v3(0.2, 0.98, 0));

      const rAnkle = lerp3(v3(0.54, RIG_DIMENSIONS.footSoleY, 0.15), v3(0.56, 0.78, 0.15), p);
      const rFootDir = normalize3(lerp3(v3(1, 0, 0), v3(0.7, 0.71, 0), p));

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(0.06, 0.06, -0.26), v3(0, -0.3, -1)),
        rightArm: makeArm(f.rShoulder, v3(0.06, 0.06, 0.26), v3(0, -0.3, 1)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.54, RIG_DIMENSIONS.footSoleY, -0.15),
          v3(0, 1, 0),
          v3(1, 0, 0),
        ),
        rightLeg: makeLeg(f.rHip, rAnkle, v3(-0.2, 0.98, 0), rFootDir),
        cameraPreset: 'floor-low',
        prop: { kind: 'none' },
      };
    },
  },
};
