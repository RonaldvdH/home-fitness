/**
 * Pure 3D pose definitions for expanded Bodyweight & Floor / Mat animations.
 * All poses use `buildAnatomicalFrame` for right-handed orientation and floor grounding.
 * Zero DOM, WebGL, or Three.js dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import {
  buildAnatomicalFrame,
  buildSideFrame,
  lerp3,
  makeArm,
  makeLeg,
  normalize3,
  v3,
} from './ik';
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

  'single-leg-bridge': {
    id: 'single-leg-bridge',
    cameraPreset: 'floor-low',
    computePose: (p) => {
      const chest = v3(-0.4, 0.1, 0);
      const pelvis = v3(lerp(0.06, 0.04, p), lerp(0.09, 0.33, p), 0);
      const head = v3(lerp(-0.6, -0.57, p), lerp(0.108, 0.26, p), 0);
      const f = buildSideFrame(pelvis, chest, head, v3(0.2, 0.98, 0));

      const rAnkle = lerp3(v3(0.54, RIG_DIMENSIONS.footSoleY, 0.15), v3(0.56, 0.78, 0.15), p);
      const rFootDir = normalize3(lerp3(v3(1, 0, 0), v3(0.7, 0.71, 0), p));

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(0.06, 0.06, -0.26), v3(0, -0.3, -1)),
        rightArm: makeArm(f.rShoulder, v3(0.06, 0.06, 0.26), v3(0, -0.3, 1)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.54, RIG_DIMENSIONS.footSoleY, -0.15),
          v3(0, 1, 0),
          v3(1, 0, 0),
        ),
        rightLeg: makeLeg(f.rHip, rAnkle, v3(-0.2, 0.98, 0), rFootDir),
        cameraPreset: 'floor-low',
        prop: { kind: 'none' },
      };
    },
  },

  'mountain-climber': {
    id: 'mountain-climber',
    cameraPreset: 'floor-three-quarter',
    computePose: (p) => {
      const chest = v3(-0.32, 0.53, 0);
      const pelvis = v3(0.13, 0.48, 0);
      const head = v3(-0.52, 0.58, 0);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, -1, 0),
        headForward: v3(-0.3, -0.95, 0),
      });

      const rAnkle = v3(
        lerp(0.86, 0.32, p),
        lerp(0.08, 0.3, p) + 0.06 * Math.sin(Math.PI * p),
        -0.15,
      );
      const rKneePole = v3(-0.96, -0.25, 0);
      const rFootDir = normalize3(lerp3(v3(-0.2, -0.98, 0), v3(-0.4, -0.92, 0), p));

      return {
        ...f,
        leftArm: makeArm(
          f.lShoulder,
          v3(-0.32, RIG_DIMENSIONS.handFloorY, 0.23),
          v3(0.65, 0.35, 0.7),
        ),
        rightArm: makeArm(
          f.rShoulder,
          v3(-0.32, RIG_DIMENSIONS.handFloorY, -0.23),
          v3(0.65, 0.35, -0.7),
        ),
        leftLeg: makeLeg(f.lHip, v3(0.86, 0.08, 0.14), v3(0, -1, 0), v3(-0.2, -0.98, 0)),
        rightLeg: makeLeg(f.rHip, rAnkle, rKneePole, rFootDir),
        cameraPreset: 'floor-three-quarter',
        prop: { kind: 'none' },
      };
    },
  },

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

  'bicycle-crunch': {
    id: 'bicycle-crunch',
    cameraPreset: 'floor-low',
    computePose: (p) => {
      const pelvis = v3(0.05, 0.09, 0);
      const chest = v3(-0.37, 0.24, 0);
      const head = v3(-0.54, 0.35, 0);
      const twist = lerp(-0.36, 0.36, p);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0.32, 0.94, 0),
        chestForward: normalize3(v3(0.32, 0.94, twist)),
        headForward: normalize3(v3(0.32, 0.94, twist * 0.85)),
      });

      const lHand = v3(-0.48, 0.37, -0.22 + twist * 0.12);
      const rHand = v3(-0.48, 0.37, 0.22 + twist * 0.12);

      const lAnkle = lerp3(v3(0.84, 0.24, -0.14), v3(0.36, 0.44, -0.14), p);
      const rAnkle = lerp3(v3(0.36, 0.44, 0.14), v3(0.84, 0.24, 0.14), p);

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, lHand, v3(0.15, 0.25, -0.95)),
        rightArm: makeArm(f.rShoulder, rHand, v3(0.15, 0.25, 0.95)),
        leftLeg: makeLeg(f.lHip, lAnkle, v3(-0.2, 0.98, 0), v3(0.5, 0.86, 0)),
        rightLeg: makeLeg(f.rHip, rAnkle, v3(-0.2, 0.98, 0), v3(0.5, 0.86, 0)),
        cameraPreset: 'floor-low',
        prop: { kind: 'none' },
      };
    },
  },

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

  'flutter-kicks': {
    id: 'flutter-kicks',
    cameraPreset: 'floor-low',
    computePose: (p) => {
      const pelvis = v3(0.05, 0.09, 0);
      const chest = v3(-0.4, 0.1, 0);
      const head = v3(-0.58, 0.16, 0);
      const f = buildSideFrame(pelvis, chest, head, v3(0.15, 0.99, 0));

      const lAnkle = v3(0.84, lerp(0.16, 0.44, p), -0.14);
      const rAnkle = v3(0.84, lerp(0.44, 0.16, p), 0.14);

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(0.08, 0.06, -0.25), v3(0, -0.3, -1)),
        rightArm: makeArm(f.rShoulder, v3(0.08, 0.06, 0.25), v3(0, -0.3, 1)),
        leftLeg: makeLeg(f.lHip, lAnkle, v3(-0.1, 0.99, 0), v3(0.35, 0.94, 0)),
        rightLeg: makeLeg(f.rHip, rAnkle, v3(-0.1, 0.99, 0), v3(0.35, 0.94, 0)),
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
      // Rotate upper torso ~60 deg toward the mat as the top arm threads underneath the waist.
      const twist = lerp(0, 1.02, p);
      const headTwist = twist * 0.65;
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 0, 1),
        chestForward: v3(0, -Math.sin(twist), Math.cos(twist)),
        headForward: v3(0, -Math.sin(headTwist), Math.cos(headTwist)),
      });

      // Top (left) hand sweeps from overhead (+Y), out in front (+Z mid-arc), then threads
      // cleanly underneath the waist (-Z) with a long, natural reach (zero upper-arm twist collapse).
      const midArcZ = Math.sin(Math.PI * p) * 0.34;
      const lHand = v3(
        lerp(f.lShoulder.x, -0.05, p),
        lerp(f.lShoulder.y + 0.46, 0.2, p),
        lerp(0.04, -0.18, p) + midArcZ,
      );

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, lHand, v3(-0.2, 0.4, 0.9)),
        rightArm: makeArm(
          f.rShoulder,
          v3(f.rShoulder.x, RIG_DIMENSIONS.handFloorY, 0.22),
          v3(0, -0.95, -0.3),
        ),
        leftLeg: makeLeg(f.lHip, v3(0.75, 0.14, 0.12), v3(0, 0, 1), v3(0.05, 0, 1)),
        rightLeg: makeLeg(f.rHip, v3(0.77, 0.06, -0.02), v3(0, 0, 1), v3(0.05, 0, 1)),
        cameraPreset: 'floor-three-quarter',
        prop: { kind: 'none' },
      };
    },
  },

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
