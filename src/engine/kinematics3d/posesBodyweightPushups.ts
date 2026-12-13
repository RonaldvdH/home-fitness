/**
 * Pure 3D pose definitions for expanded bodyweight conditioning & floor exercises.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { buildAnatomicalFrame, lerp3, makeArm, makeLeg, normalize3, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const BODYWEIGHT_PUSHUP_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> =
  {
    sprawl: {
      id: 'sprawl',
      cameraPreset: 'floor-three-quarter',
      computePose: (p) => {
        const arc = Math.sin(Math.PI * p);
        const angle = lerp(Math.PI / 2 - 0.1, Math.PI - 0.14, p);
        const upX = Math.cos(angle);
        const upY = Math.sin(angle);
        const fwdX = -Math.sin(angle);
        const fwdY = Math.cos(angle);

        const pelvis = lerp3(v3(-0.08, 0.82, 0), v3(0.08, 0.32, 0), p);
        const chest = v3(pelvis.x + 0.45 * upX, pelvis.y + 0.45 * upY, 0);
        const head = v3(chest.x + 0.2 * upX, chest.y + 0.2 * upY, 0);
        const f = buildAnatomicalFrame({
          pelvis,
          chest,
          head,
          pelvisForward: v3(fwdX, fwdY, 0),
          headForward: v3(fwdX, fwdY, 0),
        });

        const handX = lerp(-0.26, -0.36, p) - 0.12 * arc;
        const handY = lerp(1.24, RIG_DIMENSIONS.handFloorY, p);
        const handZ = lerp(0.2, 0.23, p);

        const footX = lerp(-0.08, 0.74, p);
        const footY = lerp(RIG_DIMENSIONS.footSoleY, 0.08, p);
        const kneePole = normalize3(v3(fwdX, fwdY, 0));
        const footDir = normalize3(lerp3(v3(-1, 0, 0), v3(-0.2, -0.98, 0), p));

        return {
          ...f,
          leftArm: makeArm(f.lShoulder, v3(handX, handY, handZ), v3(0.55, 0.25, 0.8)),
          rightArm: makeArm(f.rShoulder, v3(handX, handY, -handZ), v3(0.55, 0.25, -0.8)),
          leftLeg: makeLeg(f.lHip, v3(footX, footY, 0.16), kneePole, footDir),
          rightLeg: makeLeg(f.rHip, v3(footX, footY, -0.16), kneePole, footDir),
          cameraPreset: 'floor-three-quarter',
          prop: { kind: 'none' },
        };
      },
    },
  };
