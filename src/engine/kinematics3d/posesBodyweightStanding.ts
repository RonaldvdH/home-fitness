/**
 * Pure 3D pose definitions for expanded standing bodyweight & cardio exercises.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildAnatomicalFrame, makeArm, makeLeg, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const BODYWEIGHT_STANDING_3D_ANIMATIONS: Partial<
  Record<AnimationId, Animation3DDefinition>
> = {
  'jumping-jacks': {
    id: 'jumping-jacks',
    cameraPreset: 'front',
    computePose: (p) => {
      const pelvisY = lerp(0.87, 0.81, p);
      const pelvis = v3(0, pelvisY, 0);
      const chest = v3(0, pelvisY + 0.45, 0);
      const head = v3(0, pelvisY + 0.65, 0);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 0, 1),
        headForward: v3(0, 0, 1),
      });

      const armAngle = lerp(-1.28, 1.28, p);
      const armR = 0.5;
      const lHand = v3(
        f.lShoulder.x + Math.cos(armAngle) * armR,
        f.lShoulder.y + Math.sin(armAngle) * armR,
        0.07,
      );
      const rHand = v3(
        f.rShoulder.x - Math.cos(armAngle) * armR,
        f.rShoulder.y + Math.sin(armAngle) * armR,
        0.07,
      );

      const footX = lerp(0.13, 0.32, p);
      return {
        ...f,
        leftArm: makeArm(f.lShoulder, lHand, v3(0.25, -0.2, -0.95)),
        rightArm: makeArm(f.rShoulder, rHand, v3(-0.25, -0.2, -0.95)),
        leftLeg: makeLeg(
          f.lHip,
          v3(footX, RIG_DIMENSIONS.footSoleY, 0),
          v3(0.2, 0.1, 1),
          v3(0.15, 0, 0.99),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(-footX, RIG_DIMENSIONS.footSoleY, 0),
          v3(-0.2, 0.1, 1),
          v3(-0.15, 0, 0.99),
        ),
        cameraPreset: 'front',
        prop: { kind: 'none' },
      };
    },
  },
};
