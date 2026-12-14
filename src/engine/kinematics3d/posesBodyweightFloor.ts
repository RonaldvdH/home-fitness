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
  'forearm-plank': {
    id: 'forearm-plank',
    cameraPreset: 'floor-low',
    computePose: (p) => {
      const breath = lerp(0, 0.008, p);
      const incline = 0.095;
      const pelvis = v3(-0.06, 0.281 + breath, 0);
      const chest = v3(
        pelvis.x + Math.cos(incline) * RIG_DIMENSIONS.torsoLength,
        pelvis.y + Math.sin(incline) * RIG_DIMENSIONS.torsoLength,
        0,
      );
      const head = v3(
        chest.x + Math.cos(incline - 0.04) * RIG_DIMENSIONS.neckHeadOffset,
        chest.y + Math.sin(incline - 0.04) * RIG_DIMENSIONS.neckHeadOffset,
        0,
      );
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(Math.sin(incline), -Math.cos(incline), 0),
        headForward: v3(Math.sin(incline - 0.04), -Math.cos(incline - 0.04), 0),
      });

      // Exact 90-degree forearm plank in RIG_DIMENSIONS space (retarget.ts scales
      // both vertical pelvis height and horizontal floor-hand offsets by armReachScale).
      const handX = f.lShoulder.x + RIG_DIMENSIONS.forearm;
      const ankleX = pelvis.x - 0.81;
      return {
        ...f,
        leftArm: makeArm(
          f.lShoulder,
          v3(handX, RIG_DIMENSIONS.handFloorY, -RIG_DIMENSIONS.shoulderHalfWidth),
          v3(-0.7, -0.7, 0),
        ),
        rightArm: makeArm(
          f.rShoulder,
          v3(handX, RIG_DIMENSIONS.handFloorY, RIG_DIMENSIONS.shoulderHalfWidth),
          v3(-0.7, -0.7, 0),
        ),
        leftLeg: makeLeg(f.lHip, v3(ankleX, 0.075, -0.11), v3(0, -1, 0), v3(-0.25, -0.97, 0)),
        rightLeg: makeLeg(f.rHip, v3(ankleX, 0.075, 0.11), v3(0, -1, 0), v3(-0.25, -0.97, 0)),
        cameraPreset: 'floor-low',
        prop: { kind: 'none' },
      };
    },
  },

  'side-plank': {
    id: 'side-plank',
    cameraPreset: 'floor-three-quarter',
    computePose: (p) => {
      const breath = lerp(0, 0.015, p);
      const incline = 0.28;
      const pelvis = v3(0.02, 0.34 + breath, 0);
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
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 0, 1),
        headForward: v3(0, 0, 1),
      });

      return {
        ...f,
        // Top (left) arm reaches vertically toward ceiling; bottom (right) forearm anchors on mat.
        leftArm: makeArm(
          f.lShoulder,
          v3(f.lShoulder.x, f.lShoulder.y + 0.5, 0.02),
          v3(0.2, 0.1, -0.95),
        ),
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
