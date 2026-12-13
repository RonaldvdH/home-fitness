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
  'hollow-hold': {
    id: 'hollow-hold',
    cameraPreset: 'floor-low',
    computePose: (p) => {
      const curlAngle = lerp(0.32, 0.36, p);
      const neckAngle = curlAngle + 0.3;
      const pelvis = v3(0.04, 0.09, 0);
      const chest = v3(
        pelvis.x - Math.cos(curlAngle) * RIG_DIMENSIONS.torsoLength,
        pelvis.y + Math.sin(curlAngle) * RIG_DIMENSIONS.torsoLength,
        0,
      );
      const head = v3(
        chest.x - Math.cos(neckAngle) * RIG_DIMENSIONS.neckHeadOffset,
        chest.y + Math.sin(neckAngle) * RIG_DIMENSIONS.neckHeadOffset,
        0,
      );
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(Math.sin(curlAngle), Math.cos(curlAngle), 0),
        headForward: v3(0.72, 0.69, 0),
      });

      const ankleY = lerp(0.28, 0.32, p);
      return {
        ...f,
        leftArm: makeArm(
          f.lShoulder,
          v3(f.lShoulder.x - 0.44, f.lShoulder.y + 0.23, -0.17),
          v3(0, -0.8, -0.6),
        ),
        rightArm: makeArm(
          f.rShoulder,
          v3(f.rShoulder.x - 0.44, f.rShoulder.y + 0.23, 0.17),
          v3(0, -0.8, 0.6),
        ),
        leftLeg: makeLeg(f.lHip, v3(0.81, ankleY, -0.1), v3(-0.2, 0.98, 0), v3(0.95, 0.3, 0)),
        rightLeg: makeLeg(f.rHip, v3(0.81, ankleY, 0.1), v3(-0.2, 0.98, 0), v3(0.95, 0.3, 0)),
        cameraPreset: 'floor-low',
        prop: { kind: 'none' },
      };
    },
  },
};
