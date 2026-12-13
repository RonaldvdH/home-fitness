/**
 * Pure 3D pose definitions for expanded bodyweight pushup & plank variations (Roadmap Section 2).
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildAnatomicalFrame, makeArm, makeLeg, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const BODYWEIGHT_PUSHUP_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> =
  {
    'pike-pushup': {
      id: 'pike-pushup',
      cameraPreset: 'floor-three-quarter',
      computePose: (p) => {
        const torsoAngle = lerp(0.58, 0.86, p);
        const pelvis = v3(lerp(0.16, 0.04, p), lerp(0.76, 0.66, p), 0);
        const chest = v3(
          pelvis.x - Math.cos(torsoAngle) * RIG_DIMENSIONS.torsoLength,
          pelvis.y - Math.sin(torsoAngle) * RIG_DIMENSIONS.torsoLength,
          0,
        );
        const head = v3(
          chest.x - Math.cos(torsoAngle) * RIG_DIMENSIONS.neckHeadOffset,
          chest.y - Math.sin(torsoAngle) * RIG_DIMENSIONS.neckHeadOffset,
          0,
        );
        const f = buildAnatomicalFrame({
          pelvis,
          chest,
          head,
          pelvisForward: v3(Math.sin(torsoAngle), -Math.cos(torsoAngle), 0),
          headForward: v3(Math.sin(torsoAngle), -Math.cos(torsoAngle), 0),
        });

        return {
          ...f,
          leftArm: makeArm(
            f.lShoulder,
            v3(-0.3, RIG_DIMENSIONS.handFloorY, 0.24),
            v3(0.72, 0.35, 0.58),
          ),
          rightArm: makeArm(
            f.rShoulder,
            v3(-0.3, RIG_DIMENSIONS.handFloorY, -0.24),
            v3(0.72, 0.35, -0.58),
          ),
          leftLeg: makeLeg(f.lHip, v3(0.62, 0.08, 0.13), v3(-0.5, -0.85, 0), v3(-0.5, -0.86, 0)),
          rightLeg: makeLeg(f.rHip, v3(0.62, 0.08, -0.13), v3(-0.5, -0.85, 0), v3(-0.5, -0.86, 0)),
          cameraPreset: 'floor-three-quarter',
          prop: { kind: 'none' },
        };
      },
    },
  };
