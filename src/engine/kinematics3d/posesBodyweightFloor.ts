/**
 * Pure 3D pose definitions for expanded floor & core bodyweight exercises.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildAnatomicalFrame, lerp3, makeArm, makeLeg, normalize3, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const BODYWEIGHT_FLOOR_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  standup: {
    id: 'standup',
    cameraPreset: 'floor-three-quarter',
    computePose: (p) => {
      const angle = lerp(Math.PI - 0.35, Math.PI / 2, p);
      const upX = Math.cos(angle);
      const upY = Math.sin(angle);
      const fwdX = Math.sin(angle);
      const fwdY = -Math.cos(angle);

      const pelvis = lerp3(v3(-0.02, 0.14, 0), v3(0.42, 0.86, 0), p);
      const chest = v3(pelvis.x + 0.45 * upX, pelvis.y + 0.45 * upY, 0);
      const head = v3(chest.x + 0.2 * upX, chest.y + 0.2 * upY, 0);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(fwdX, fwdY, 0),
        headForward: v3(fwdX, fwdY, 0),
      });

      const handX = chest.x + lerp(0.28, 0.34, p);
      const handY = chest.y + lerp(0.12, -0.1, p);
      const kneePole = normalize3(v3(fwdX, fwdY, 0));

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(handX, handY, -0.2), v3(-0.4, -0.5, -0.75)),
        rightArm: makeArm(f.rShoulder, v3(handX, handY, 0.2), v3(-0.4, -0.5, 0.75)),
        leftLeg: makeLeg(f.lHip, v3(0.42, RIG_DIMENSIONS.footSoleY, -0.16), kneePole, v3(1, 0, 0)),
        rightLeg: makeLeg(f.rHip, v3(0.42, RIG_DIMENSIONS.footSoleY, 0.16), kneePole, v3(1, 0, 0)),
        cameraPreset: 'floor-three-quarter',
        prop: { kind: 'none' },
      };
    },
  },
};
