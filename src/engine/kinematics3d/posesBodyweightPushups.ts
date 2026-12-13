/**
 * Pure 3D pose definitions for expanded bodyweight push-up & walkout variations.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildAnatomicalFrame, lerp3, makeArm, makeLeg, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const BODYWEIGHT_PUSHUP_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> =
  {
    inchworm: {
      id: 'inchworm',
      cameraPreset: 'floor-three-quarter',
      computePose: (p) => {
        const pelvis = lerp3(v3(0.46, 0.77, 0), v3(0.06, 0.3, 0), p);
        const torsoAngle = lerp(0.52, -0.14, p);
        const dirX = -Math.cos(torsoAngle);
        const dirY = -Math.sin(torsoAngle);
        const chest = v3(pelvis.x + 0.45 * dirX, pelvis.y + 0.45 * dirY, 0);
        const head = v3(chest.x + 0.2 * dirX, chest.y + 0.2 * dirY, 0);
        const f = buildAnatomicalFrame({
          pelvis,
          chest,
          head,
          pelvisForward: v3(-dirY, dirX, 0),
          headForward: v3(-dirY, dirX, 0),
        });

        const handX = chest.x;
        return {
          ...f,
          leftArm: makeArm(
            f.lShoulder,
            v3(handX, RIG_DIMENSIONS.handFloorY, 0.23),
            v3(0.65, 0.35, 0.7),
          ),
          rightArm: makeArm(
            f.rShoulder,
            v3(handX, RIG_DIMENSIONS.handFloorY, -0.23),
            v3(0.65, 0.35, -0.7),
          ),
          leftLeg: makeLeg(f.lHip, v3(0.8, 0.08, 0.16), v3(-0.3, -0.95, 0), v3(-0.3, -0.95, 0)),
          rightLeg: makeLeg(f.rHip, v3(0.8, 0.08, -0.16), v3(-0.3, -0.95, 0), v3(-0.3, -0.95, 0)),
          cameraPreset: 'floor-three-quarter',
          prop: { kind: 'none' },
        };
      },
    },
  };
