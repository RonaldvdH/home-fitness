/**
 * Pure 3D pose definitions for expanded floor & core bodyweight exercises.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildSideFrame, makeArm, makeLeg, v3 } from './ik';
import type { Animation3DDefinition } from './types';

export const BODYWEIGHT_FLOOR_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'flutter-kicks': {
    id: 'flutter-kicks',
    cameraPreset: 'floor-low',
    computePose: (p) => {
      const pelvis = v3(0.05, 0.09, 0);
      const chest = v3(-0.4, 0.1, 0);
      const head = v3(-0.58, 0.16, 0);
      const f = buildSideFrame(pelvis, chest, head, v3(0.15, 0.99, 0));

      const lAnkle = v3(0.84, lerp(0.16, 0.44, p), -0.14);
      const rAnkle = v3(0.84, lerp(0.44, 0.16, p), 0.14);

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(0.08, 0.06, -0.25), v3(0, -0.3, -1)),
        rightArm: makeArm(f.rShoulder, v3(0.08, 0.06, 0.25), v3(0, -0.3, 1)),
        leftLeg: makeLeg(f.lHip, lAnkle, v3(-0.1, 0.99, 0), v3(0.35, 0.94, 0)),
        rightLeg: makeLeg(f.rHip, rAnkle, v3(-0.1, 0.99, 0), v3(0.35, 0.94, 0)),
        cameraPreset: 'floor-low',
        prop: { kind: 'none' },
      };
    },
  },
};
