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
        add3(scale3(shLeft, sideReach), add3(scale3(chestFwd, fwdReach), v3(0, -0.05, 0))),
      );
      const rHand = add3(
        f.rShoulder,
        add3(scale3(shLeft, -sideReach), add3(scale3(chestFwd, fwdReach), v3(0, -0.05, 0))),
      );

      // Draw elbows gently backward into a scapular squeeze as the ribcage opens to each side.
      const lPole = add3(scale3(shLeft, 0.45), add3(scale3(chestFwd, -0.82), v3(0, -0.35, 0)));
      const rPole = add3(scale3(shLeft, -0.45), add3(scale3(chestFwd, -0.82), v3(0, -0.35, 0)));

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
};
