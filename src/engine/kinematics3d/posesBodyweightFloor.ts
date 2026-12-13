/**
 * Pure 3D pose definitions for expanded floor & core bodyweight exercises.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildAnatomicalFrame, lerp3, makeArm, makeLeg, normalize3, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const BODYWEIGHT_FLOOR_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'mountain-climber': {
    id: 'mountain-climber',
    cameraPreset: 'floor-three-quarter',
    computePose: (p) => {
      const chest = v3(-0.32, 0.53, 0);
      const pelvis = v3(0.13, 0.48, 0);
      const head = v3(-0.52, 0.58, 0);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, -1, 0),
        headForward: v3(-0.3, -0.95, 0),
      });

      const rAnkle = v3(
        lerp(0.86, 0.32, p),
        lerp(0.08, 0.3, p) + 0.06 * Math.sin(Math.PI * p),
        -0.15,
      );
      const rKneePole = v3(-0.96, -0.25, 0);
      const rFootDir = normalize3(lerp3(v3(-0.2, -0.98, 0), v3(-0.4, -0.92, 0), p));

      return {
        ...f,
        leftArm: makeArm(
          f.lShoulder,
          v3(-0.32, RIG_DIMENSIONS.handFloorY, 0.23),
          v3(0.65, 0.35, 0.7),
        ),
        rightArm: makeArm(
          f.rShoulder,
          v3(-0.32, RIG_DIMENSIONS.handFloorY, -0.23),
          v3(0.65, 0.35, -0.7),
        ),
        leftLeg: makeLeg(f.lHip, v3(0.86, 0.08, 0.14), v3(0, -1, 0), v3(-0.2, -0.98, 0)),
        rightLeg: makeLeg(f.rHip, rAnkle, rKneePole, rFootDir),
        cameraPreset: 'floor-three-quarter',
        prop: { kind: 'none' },
      };
    },
  },
};
