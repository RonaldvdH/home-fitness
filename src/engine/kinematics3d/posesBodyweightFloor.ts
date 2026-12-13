/**
 * Pure 3D pose definitions for expanded Bodyweight & Floor / Mat animations.
 * All poses use `buildAnatomicalFrame` for right-handed orientation and floor grounding.
 * Zero DOM, WebGL, or Three.js dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { add3, buildAnatomicalFrame, makeArm, makeLeg, scale3, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const BODYWEIGHT_FLOOR_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'crab-reach': {
    id: 'crab-reach',
    cameraPreset: 'floor-three-quarter',
    computePose: (p) => {
      const pelvis = v3(lerp(-0.02, 0.06, p), lerp(0.19, 0.42, p), 0);
      const torsoPitch = lerp(0.7, 0.12, p);
      const chest = v3(
        pelvis.x - Math.cos(torsoPitch) * RIG_DIMENSIONS.torsoLength,
        pelvis.y + Math.sin(torsoPitch) * RIG_DIMENSIONS.torsoLength,
        0,
      );
      const head = v3(
        chest.x - Math.cos(torsoPitch) * RIG_DIMENSIONS.neckHeadOffset * 0.45,
        chest.y + Math.max(0.16, Math.sin(torsoPitch) * RIG_DIMENSIONS.neckHeadOffset),
        0,
      );

      const pelvisFwd = v3(Math.sin(torsoPitch), Math.cos(torsoPitch), 0);
      const twist = lerp(0, 0.36, p);
      const chestFwd = add3(scale3(pelvisFwd, Math.cos(twist)), v3(0, 0, Math.sin(twist)));
      const headFwd = add3(scale3(chestFwd, 0.8), v3(0.32, 0.22, 0.14));

      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: pelvisFwd,
        chestForward: chestFwd,
        headForward: headFwd,
      });

      const leftSupportHand = v3(lerp(-0.36, -0.42, p), RIG_DIMENSIONS.handFloorY, -0.18);
      const reachAngle = lerp(-0.38, 1.5, p);
      const rightHand = v3(
        f.rShoulder.x + Math.cos(reachAngle) * 0.36,
        f.rShoulder.y + Math.sin(reachAngle) * 0.44,
        f.rShoulder.z + lerp(0.16, -0.08, p),
      );

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, leftSupportHand, v3(-0.75, 0.1, -0.65)),
        rightArm: makeArm(f.rShoulder, rightHand, v3(-0.25, -0.35, 0.9)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.54, RIG_DIMENSIONS.footSoleY, -0.14),
          v3(0.35, 0.94, 0),
          v3(1, 0, 0),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(0.54, RIG_DIMENSIONS.footSoleY, 0.14),
          v3(0.35, 0.94, 0),
          v3(1, 0, 0),
        ),
        cameraPreset: 'floor-three-quarter',
        prop: { kind: 'none' },
      };
    },
  },
};
