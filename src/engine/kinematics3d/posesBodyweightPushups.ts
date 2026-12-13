/**
 * Pure 3D pose definitions for expanded bodyweight push-up variations.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildAnatomicalFrame, lerp3, makeArm, makeLeg, normalize3, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const BODYWEIGHT_PUSHUP_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> =
  {
    'spiderman-pushup': {
      id: 'spiderman-pushup',
      cameraPreset: 'floor-three-quarter',
      computePose: (p) => {
        const xShift = lerp(0, -0.06, p);
        const chestY = lerp(0.55, 0.26, p);
        const pelvisY = lerp(0.43, 0.22, p);
        const chest = v3(-0.32 + xShift, chestY, 0);
        const pelvis = v3(0.13 + xShift, pelvisY, 0);
        const head = v3(-0.52 + xShift, chestY + 0.05, 0);
        const f = buildAnatomicalFrame({
          pelvis,
          chest,
          head,
          pelvisForward: v3(0, -1, 0),
          headForward: v3(-0.3, -0.95, 0),
        });

        const rAnkle = lerp3(v3(0.86, 0.08, -0.13), v3(0.42, 0.3, -0.32), p);
        const rKneePole = normalize3(lerp3(v3(0, -1, 0), v3(-0.2, -0.02, -0.98), p));
        const rFootDir = normalize3(lerp3(v3(-0.2, -0.98, 0), v3(-0.2, -0.6, -0.78), p));

        return {
          ...f,
          leftArm: makeArm(
            f.lShoulder,
            v3(-0.32, RIG_DIMENSIONS.handFloorY, 0.24),
            v3(0.65, 0.35, 0.7),
          ),
          rightArm: makeArm(
            f.rShoulder,
            v3(-0.32, RIG_DIMENSIONS.handFloorY, -0.24),
            v3(0.65, 0.35, -0.7),
          ),
          leftLeg: makeLeg(f.lHip, v3(0.86, 0.08, 0.13), v3(0, -1, 0), v3(-0.2, -0.98, 0)),
          rightLeg: makeLeg(f.rHip, rAnkle, rKneePole, rFootDir),
          cameraPreset: 'floor-three-quarter',
          prop: { kind: 'none' },
        };
      },
    },
  };
