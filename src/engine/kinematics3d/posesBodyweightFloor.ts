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
  'side-plank-twist': {
    id: 'side-plank-twist',
    cameraPreset: 'floor-three-quarter',
    computePose: (p) => {
      const incline = 0.28;
      const pelvis = v3(0.02, 0.35, 0);
      const chest = v3(
        pelvis.x - Math.cos(incline) * RIG_DIMENSIONS.torsoLength,
        pelvis.y + Math.sin(incline) * RIG_DIMENSIONS.torsoLength,
        0,
      );
      const head = v3(
        chest.x - Math.cos(incline) * RIG_DIMENSIONS.neckHeadOffset,
        chest.y + Math.sin(incline) * RIG_DIMENSIONS.neckHeadOffset,
        0,
      );
      const twist = lerp(0, 0.72, p);
      const headTwist = twist * 0.55;
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 0, 1),
        chestForward: v3(0, -Math.sin(twist), Math.cos(twist)),
        headForward: v3(0, -Math.sin(headTwist), Math.cos(headTwist)),
      });

      // Top (left) hand sweeps along a constant-radius forward arc (+Z) from overhead down under the waist.
      const sweep = lerp(0.1, 2.25, p);
      const reach = 0.45;
      const lHand = v3(
        f.lShoulder.x + lerp(0, 0.16, p),
        f.lShoulder.y + Math.cos(sweep) * reach,
        f.lShoulder.z + Math.sin(sweep) * reach,
      );

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, lHand, v3(-0.35, 0.35, 0.85)),
        rightArm: makeArm(
          f.rShoulder,
          v3(f.rShoulder.x, RIG_DIMENSIONS.handFloorY, 0.25),
          v3(0, -0.95, -0.3),
        ),
        leftLeg: makeLeg(f.lHip, v3(0.75, 0.14, 0.12), v3(0, 0, 1), v3(0.05, 0, 1)),
        rightLeg: makeLeg(f.rHip, v3(0.77, 0.06, -0.02), v3(0, 0, 1), v3(0.05, 0, 1)),
        cameraPreset: 'floor-three-quarter',
        prop: { kind: 'none' },
      };
    },
  },
};
