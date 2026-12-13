/**
 * Pure 3D pose definitions for expanded Bodyweight & Floor / Mat animations.
 * All poses use `buildAnatomicalFrame` for right-handed orientation and floor grounding.
 * Zero DOM, WebGL, or Three.js dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildAnatomicalFrame, makeArm, makeLeg, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const BODYWEIGHT_FLOOR_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'bear-crawl': {
    id: 'bear-crawl',
    cameraPreset: 'floor-low',
    computePose: (p) => {
      const shiftX = lerp(-0.04, 0.04, p);
      const pelvis = v3(-0.22 + shiftX, 0.51, 0);
      const chest = v3(pelvis.x + RIG_DIMENSIONS.torsoLength, 0.52, 0);
      const head = v3(chest.x + RIG_DIMENSIONS.neckHeadOffset, 0.51, 0);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, -1, 0),
        headForward: v3(0.15, -0.98, 0),
      });

      const stepLift = Math.sin(Math.PI * p) * 0.045;
      const lHandX = lerp(0.19, 0.31, p);
      const rHandX = lerp(0.28, 0.2, p);
      const lAnkleX = lerp(-0.52, -0.6, p);
      const rAnkleX = lerp(-0.6, -0.5, p);

      return {
        ...f,
        leftArm: makeArm(
          f.lShoulder,
          v3(lHandX, RIG_DIMENSIONS.handFloorY + stepLift, -0.19),
          v3(-0.7, 0.35, -0.6),
        ),
        rightArm: makeArm(
          f.rShoulder,
          v3(rHandX, RIG_DIMENSIONS.handFloorY, 0.19),
          v3(-0.7, 0.35, 0.6),
        ),
        leftLeg: makeLeg(f.lHip, v3(lAnkleX, 0.08, -0.13), v3(0.95, -0.3, 0), v3(-0.2, -0.98, 0)),
        rightLeg: makeLeg(
          f.rHip,
          v3(rAnkleX, 0.08 + stepLift, 0.13),
          v3(0.95, -0.3, 0),
          v3(-0.2, -0.98, 0),
        ),
        cameraPreset: 'floor-low',
        prop: { kind: 'none' },
      };
    },
  },
};
