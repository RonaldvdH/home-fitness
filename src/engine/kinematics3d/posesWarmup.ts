/**
 * Pure 3D pose definitions for dedicated warm-up mobility drills:
 * arm-circles, torso-twist (with scapular squeeze), and overhead-reach.
 * Zero DOM, WebGL, or Three.js dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../animations/math';
import {
  add3,
  buildAnatomicalFrame,
  buildSideFrame,
  buildStandingFrontPose,
  makeArm,
  makeLeg,
  scale3,
  v3,
} from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const WARMUP_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'arm-circles': {
    id: 'arm-circles',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      // p: 0 -> 1 traces a full 360° forward circle; p: 1 -> 0 reverses cleanly into a backward circle.
      const theta = p * Math.PI * 2;
      const shoulderY = 1.29;
      const circleRadius = 0.27;
      const armOutX = RIG_DIMENSIONS.shoulderHalfWidth + 0.42;
      const handY = shoulderY + Math.sin(theta) * circleRadius;
      const handZ = Math.cos(theta) * circleRadius;

      return buildStandingFrontPose({
        stanceHalfW: 0.17,
        leftHand: v3(armOutX, handY, handZ),
        rightHand: v3(-armOutX, handY, handZ),
        leftPole: v3(0.35, -0.5, -0.78),
        rightPole: v3(-0.35, -0.5, -0.78),
        cameraPreset: 'three-quarter',
        prop: { kind: 'none' },
      });
    },
  },

  'torso-twist': {
    id: 'torso-twist',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      const angle = lerp(-0.62, 0.62, p);
      const squeeze = Math.abs(angle) / 0.62;
      const pelvis = v3(0, 0.85, 0);
      const chest = v3(0, 0.85 + RIG_DIMENSIONS.torsoLength, 0);
      const head = v3(0, chest.y + RIG_DIMENSIONS.neckHeadOffset, 0);

      const chestFwd = v3(Math.sin(angle), 0, Math.cos(angle));
      const headFwd = v3(Math.sin(angle * 0.8), 0, Math.cos(angle * 0.8));
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 0, 1),
        chestForward: chestFwd,
        headForward: headFwd,
      });

      const shLeft = v3(Math.cos(angle), 0, -Math.sin(angle));
      const sideReach = lerp(0.24, 0.31, squeeze);
      const fwdReach = lerp(0.26, 0.14, squeeze);

      const lHand = add3(
        f.lShoulder,
        add3(scale3(shLeft, sideReach), add3(scale3(chestFwd, fwdReach), v3(0, 0.02, 0))),
      );
      const rHand = add3(
        f.rShoulder,
        add3(scale3(shLeft, -sideReach), add3(scale3(chestFwd, fwdReach), v3(0, 0.02, 0))),
      );

      // Keep elbows level near shoulder height while drawing shoulder blades gently back.
      const lPole = add3(scale3(shLeft, 0.52), add3(scale3(chestFwd, -0.84), v3(0, -0.1, 0)));
      const rPole = add3(scale3(shLeft, -0.52), add3(scale3(chestFwd, -0.84), v3(0, -0.1, 0)));

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, lHand, lPole),
        rightArm: makeArm(f.rShoulder, rHand, rPole),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.18, RIG_DIMENSIONS.footSoleY, 0.02),
          v3(0.2, 0, 1),
          v3(0.15, 0, 0.98),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(-0.18, RIG_DIMENSIONS.footSoleY, 0.02),
          v3(-0.2, 0, 1),
          v3(-0.15, 0, 0.98),
        ),
        cameraPreset: 'three-quarter',
        prop: { kind: 'none' },
      };
    },
  },

  'overhead-reach': {
    id: 'overhead-reach',
    cameraPreset: 'front',
    computePose: (p) => {
      // Sweeps both arms from relaxed at sides (0.16 rad) out wide and all the way overhead (2.94 rad).
      const theta = lerp(0.16, 2.94, p);
      const reach = 0.515;
      const shoulderY = 1.29;
      const handX = RIG_DIMENSIONS.shoulderHalfWidth + Math.sin(theta) * reach;
      const handY = shoulderY - Math.cos(theta) * reach;
      const handZ = lerp(0.04, 0.08, p);

      return buildStandingFrontPose({
        stanceHalfW: 0.17,
        leftHand: v3(handX, handY, handZ),
        rightHand: v3(-handX, handY, handZ),
        leftPole: v3(0.45, -0.35, -0.82),
        rightPole: v3(-0.45, -0.35, -0.82),
        cameraPreset: 'front',
        prop: { kind: 'none' },
      });
    },
  },

  'cross-body-stretch': {
    id: 'cross-body-stretch',
    cameraPreset: 'front',
    computePose: (p) => {
      // Right arm glides smoothly across the chest toward left shoulder while left hand cradles the forearm.
      const stretchX = lerp(0.06, 0.28, p);
      const stretchZ = lerp(0.32, 0.23, p);
      return buildStandingFrontPose({
        stanceHalfW: 0.16,
        leftHand: v3(lerp(0.14, 0.1, p), 1.18, lerp(0.32, 0.27, p)),
        rightHand: v3(stretchX, 1.24, stretchZ),
        leftPole: v3(0.6, -0.75, 0.25),
        rightPole: v3(-0.15, -0.35, 0.92),
        cameraPreset: 'front',
        prop: { kind: 'none' },
      });
    },
  },

  'chest-opener': {
    id: 'chest-opener',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      // Hands clasp gently behind lower back and lift slightly back as chest opens with deep breath.
      const handY = lerp(0.84, 0.98, p);
      const handZ = lerp(-0.18, -0.34, p);
      return buildStandingFrontPose({
        stanceHalfW: 0.16,
        torsoForwardZ: lerp(0, 0.04, p),
        leftHand: v3(0.05, handY, handZ),
        rightHand: v3(-0.05, handY, handZ),
        leftPole: v3(0.45, -0.25, -0.86),
        rightPole: v3(-0.45, -0.25, -0.86),
        cameraPreset: 'three-quarter',
        prop: { kind: 'none' },
      });
    },
  },

  'hip-circles': {
    id: 'hip-circles',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      // Both feet remain planted shoulder-width while the pelvis draws a smooth 360° hip circle.
      const theta = p * Math.PI * 2;
      const pelvisX = Math.cos(theta) * 0.12;
      const pelvisZ = Math.sin(theta) * 0.1;
      const pelvis = v3(pelvisX, 0.84, pelvisZ);
      const chest = v3(pelvisX * 0.25, 0.84 + RIG_DIMENSIONS.torsoLength, pelvisZ * 0.25);
      const head = v3(chest.x, chest.y + RIG_DIMENSIONS.neckHeadOffset, chest.z);

      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 0, 1),
        chestForward: v3(0, 0, 1),
        headForward: v3(0, 0, 1),
      });

      return {
        ...f,
        leftArm: makeArm(
          f.lShoulder,
          v3(pelvis.x + 0.18, pelvis.y + 0.06, pelvis.z + 0.04),
          v3(0.92, -0.15, -0.35),
        ),
        rightArm: makeArm(
          f.rShoulder,
          v3(pelvis.x - 0.18, pelvis.y + 0.06, pelvis.z + 0.04),
          v3(-0.92, -0.15, -0.35),
        ),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.21, RIG_DIMENSIONS.footSoleY, 0.0),
          v3(0.16, 0, 0.98),
          v3(0.12, 0, 0.99),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(-0.21, RIG_DIMENSIONS.footSoleY, 0.0),
          v3(-0.16, 0, 0.98),
          v3(-0.12, 0, 0.99),
        ),
        cameraPreset: 'three-quarter',
        prop: { kind: 'none' },
      };
    },
  },

  'knee-hug-march': {
    id: 'knee-hug-march',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      // Standing balanced on left foot while drawing right knee smoothly up toward chest and hugging shin.
      const pelvis = v3(0.03, 0.85, 0);
      const chest = v3(0.02, 0.85 + RIG_DIMENSIONS.torsoLength, 0);
      const head = v3(0.02, chest.y + RIG_DIMENSIONS.neckHeadOffset, 0);

      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 0, 1),
        chestForward: v3(0, 0, 1),
        headForward: v3(0, 0, 1),
      });

      const rAnkle = v3(-0.14, lerp(RIG_DIMENSIONS.footSoleY, 0.44, p), lerp(0.02, 0.24, p));
      const rightLeg = makeLeg(f.rHip, rAnkle, v3(-0.08, 0.22, 0.97), v3(0, -0.25, 0.96));

      // Hands glide smoothly from sides to hug the lifted right shin/knee.
      const shinTarget = v3(
        lerp(0.24, rightLeg.knee.x + 0.06, p),
        lerp(0.86, rightLeg.knee.y - 0.06, p),
        lerp(0.05, rightLeg.knee.z + 0.06, p),
      );
      const rHandTarget = v3(
        lerp(-0.24, rightLeg.knee.x - 0.07, p),
        lerp(0.86, rightLeg.knee.y - 0.06, p),
        lerp(0.05, rightLeg.knee.z + 0.06, p),
      );

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, shinTarget, v3(0.55, -0.45, -0.35)),
        rightArm: makeArm(f.rShoulder, rHandTarget, v3(-0.55, -0.45, -0.35)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.14, RIG_DIMENSIONS.footSoleY, 0.0),
          v3(0.1, 0, 0.99),
          v3(0.08, 0, 0.99),
        ),
        rightLeg,
        cameraPreset: 'three-quarter',
        prop: { kind: 'none' },
      };
    },
  },

  'quad-stretch': {
    id: 'quad-stretch',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      // Balanced on left leg while drawing right heel smoothly toward glute; right hand holds ankle.
      const pelvis = v3(0.04, 0.85, 0);
      const chest = v3(0.03, 0.85 + RIG_DIMENSIONS.torsoLength, 0);
      const head = v3(0.03, chest.y + RIG_DIMENSIONS.neckHeadOffset, 0);

      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 0, 1),
        chestForward: v3(0, 0, 1),
        headForward: v3(0, 0, 1),
      });

      const rAnkle = v3(-0.14, lerp(RIG_DIMENSIONS.footSoleY, 0.54, p), lerp(-0.02, -0.25, p));
      const rToeDir = v3(0, lerp(0, -0.55, p), lerp(1, -0.83, p));
      const rightLeg = makeLeg(f.rHip, rAnkle, v3(0, -0.15, 0.98), rToeDir);

      return {
        ...f,
        leftArm: makeArm(
          f.lShoulder,
          v3(lerp(0.28, 0.42, p), lerp(0.92, 1.18, p), lerp(0.08, 0.18, p)),
          v3(0.65, -0.55, -0.52),
        ),
        rightArm: makeArm(
          f.rShoulder,
          v3(rAnkle.x - 0.03, Math.max(0.76, rAnkle.y + 0.14), rAnkle.z + 0.03),
          v3(-0.4, -0.45, -0.79),
        ),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.14, RIG_DIMENSIONS.footSoleY, 0.0),
          v3(0.08, 0, 0.99),
          v3(0.06, 0, 0.99),
        ),
        rightLeg,
        cameraPreset: 'three-quarter',
        prop: { kind: 'none' },
      };
    },
  },

  'hamstring-fold': {
    id: 'hamstring-fold',
    cameraPreset: 'side',
    computePose: (p) => {
      // Smooth standing hip hinge forward fold with soft knees and relaxed arms reaching toward shins.
      const hipAngle = lerp(0.1, 1.42, p);
      const pelvis = v3(lerp(-0.02, -0.22, p), lerp(0.85, 0.79, p), 0);
      const chest = v3(
        pelvis.x + Math.sin(hipAngle) * RIG_DIMENSIONS.torsoLength,
        pelvis.y + Math.cos(hipAngle) * RIG_DIMENSIONS.torsoLength,
        0,
      );
      const head = v3(
        chest.x + Math.sin(hipAngle) * RIG_DIMENSIONS.neckHeadOffset,
        chest.y + Math.cos(hipAngle) * RIG_DIMENSIONS.neckHeadOffset,
        0,
      );
      const f = buildSideFrame(pelvis, chest, head, v3(Math.cos(hipAngle), -Math.sin(hipAngle), 0));

      const handX = lerp(0.12, 0.24, p);
      const handY = lerp(0.76, 0.34, p);
      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(handX, handY, -0.17), v3(-0.55, 0.25, -0.79)),
        rightArm: makeArm(f.rShoulder, v3(handX, handY, 0.17), v3(-0.55, 0.25, 0.79)),
        leftLeg: makeLeg(f.lHip, v3(0, RIG_DIMENSIONS.footSoleY, -0.15), v3(1, 0, 0), v3(1, 0, 0)),
        rightLeg: makeLeg(f.rHip, v3(0, RIG_DIMENSIONS.footSoleY, 0.15), v3(1, 0, 0), v3(1, 0, 0)),
        cameraPreset: 'side',
        prop: { kind: 'none' },
      };
    },
  },

  'cobra-stretch': {
    id: 'cobra-stretch',
    cameraPreset: 'floor-low',
    computePose: (p) => {
      // Prone on mat: palms planted under shoulders while chest presses smoothly into a gentle cobra stretch.
      const extAngle = lerp(0.1, 0.72, p);
      const neckAngle = extAngle + lerp(0.06, 0.14, p);
      const pelvis = v3(-0.04, 0.085, 0);
      const chest = v3(
        pelvis.x + Math.cos(extAngle) * RIG_DIMENSIONS.torsoLength,
        pelvis.y + Math.sin(extAngle) * RIG_DIMENSIONS.torsoLength,
        0,
      );
      const head = v3(
        chest.x + Math.cos(neckAngle) * RIG_DIMENSIONS.neckHeadOffset,
        chest.y + Math.sin(neckAngle) * RIG_DIMENSIONS.neckHeadOffset,
        0,
      );
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, -1, 0),
        chestForward: v3(Math.sin(extAngle), -Math.cos(extAngle), 0),
        headForward: v3(Math.sin(neckAngle), -Math.cos(neckAngle), 0),
      });

      return {
        ...f,
        leftArm: makeArm(
          f.lShoulder,
          v3(0.31, RIG_DIMENSIONS.handFloorY, -0.2),
          v3(-0.85, 0.45, -0.22),
        ),
        rightArm: makeArm(
          f.rShoulder,
          v3(0.31, RIG_DIMENSIONS.handFloorY, 0.2),
          v3(-0.85, 0.45, 0.22),
        ),
        leftLeg: makeLeg(f.lHip, v3(-0.848, 0.055, -0.11), v3(0, -1, 0), v3(-1, -0.1, 0)),
        rightLeg: makeLeg(f.rHip, v3(-0.848, 0.055, 0.11), v3(0, -1, 0), v3(-1, -0.1, 0)),
        cameraPreset: 'floor-low',
        prop: { kind: 'none' },
      };
    },
  },

  'tricep-stretch': {
    id: 'tricep-stretch',
    cameraPreset: 'front',
    computePose: (p) => {
      // Right arm reaches overhead and bends behind upper back while left hand gently guides right elbow.
      return buildStandingFrontPose({
        stanceHalfW: 0.16,
        leftHand: v3(lerp(0.06, -0.1, p), lerp(1.54, 1.62, p), lerp(0.12, 0.02, p)),
        rightHand: v3(lerp(-0.14, -0.02, p), lerp(1.48, 1.32, p), lerp(-0.04, -0.16, p)),
        leftPole: v3(0.65, 0.45, 0.6),
        rightPole: v3(-0.35, 0.92, -0.15),
        cameraPreset: 'front',
        prop: { kind: 'none' },
      });
    },
  },
};
