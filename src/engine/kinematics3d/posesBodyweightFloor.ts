/**
 * Pure 3D pose definitions for expanded floor & core bodyweight exercises.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildAnatomicalFrame, lerp3, makeArm, makeLeg, normalize3, v3 } from './ik';
import type { Animation3DDefinition } from './types';

export const BODYWEIGHT_FLOOR_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  jackknife: {
    id: 'jackknife',
    cameraPreset: 'floor-low',
    computePose: (p) => {
      const angle = lerp(Math.PI - 0.14, Math.PI / 2 + 0.42, p);
      const upX = Math.cos(angle);
      const upY = Math.sin(angle);
      const fwdX = Math.sin(angle);
      const fwdY = -Math.cos(angle);

      const pelvis = v3(0.05, 0.09, 0);
      const chest = v3(pelvis.x + 0.45 * upX, pelvis.y + 0.45 * upY, 0);
      const head = v3(chest.x + 0.2 * upX, chest.y + 0.2 * upY, 0);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(fwdX, fwdY, 0),
        headForward: v3(fwdX, fwdY, 0),
      });

      const armAngle = lerp(Math.PI - 0.28, 0.42, p);
      const handX = chest.x + Math.cos(armAngle) * 0.48;
      const handY = chest.y + Math.sin(armAngle) * 0.48;

      const ankleX = lerp(0.84, 0.5, p);
      const ankleY = lerp(0.18, 0.74, p);
      const footDir = normalize3(lerp3(v3(0.25, 0.97, 0), v3(0.7, 0.71, 0), p));

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(handX, handY, -0.2), v3(-0.2, 0.1, -0.97)),
        rightArm: makeArm(f.rShoulder, v3(handX, handY, 0.2), v3(-0.2, 0.1, 0.97)),
        leftLeg: makeLeg(f.lHip, v3(ankleX, ankleY, -0.13), v3(-0.2, 0.98, 0), footDir),
        rightLeg: makeLeg(f.rHip, v3(ankleX, ankleY, 0.13), v3(-0.2, 0.98, 0), footDir),
        cameraPreset: 'floor-low',
        prop: { kind: 'none' },
      };
    },
  },
};
