/**
 * Pure 3D pose definitions for expanded floor & core bodyweight exercises.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildAnatomicalFrame, makeArm, makeLeg, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const BODYWEIGHT_FLOOR_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  situp: {
    id: 'situp',
    cameraPreset: 'floor-low',
    computePose: (p) => {
      const angle = lerp(Math.PI - 0.14, Math.PI / 2 + 0.25, p);
      const upX = Math.cos(angle);
      const upY = Math.sin(angle);
      const fwdX = Math.sin(angle);
      const fwdY = -Math.cos(angle);

      const pelvis = v3(0.05, 0.1, 0);
      const chest = v3(pelvis.x + 0.45 * upX, pelvis.y + 0.45 * upY, 0);
      const head = v3(chest.x + 0.2 * upX, chest.y + 0.2 * upY, 0);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(fwdX, fwdY, 0),
        headForward: v3(fwdX, fwdY, 0),
      });

      const handX = chest.x + lerp(0.22, 0.48, p);
      const handY = chest.y + lerp(0.26, 0.02, p);

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(handX, handY, -0.22), v3(-0.25, -0.1, -0.96)),
        rightArm: makeArm(f.rShoulder, v3(handX, handY, 0.22), v3(-0.25, -0.1, 0.96)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.54, RIG_DIMENSIONS.footSoleY, -0.16),
          v3(0, 1, 0),
          v3(1, 0, 0),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(0.54, RIG_DIMENSIONS.footSoleY, 0.16),
          v3(0, 1, 0),
          v3(1, 0, 0),
        ),
        cameraPreset: 'floor-low',
        prop: { kind: 'none' },
      };
    },
  },
};
