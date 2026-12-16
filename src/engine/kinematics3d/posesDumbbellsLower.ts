/**
 * Pure 3D pose definitions for expanded lower-body & full-body Dumbbell exercises (Batch 2).
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import {
  add3,
  buildAnatomicalFrame,
  buildSideFrame,
  buildStandingFrontPose,
  makeArm,
  makeLeg,
  normalize3,
  v3,
} from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

export const DUMBBELL_LOWER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'goblet-squat': {
    id: 'goblet-squat',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      const pelvisY = lerp(0.85, 0.48, p);
      const pelvisZ = lerp(0, -0.2, p);
      const torsoForwardZ = lerp(0.02, 0.13, p);
      const chestY = pelvisY + Math.sqrt(Math.max(0.04, 0.46 ** 2 - torsoForwardZ ** 2));
      const handY = chestY - 0.1;
      const handZ = pelvisZ + torsoForwardZ + 0.24;
      return buildStandingFrontPose({
        pelvisY,
        pelvisZ,
        torsoForwardZ,
        stanceHalfW: 0.22,
        leftHand: v3(0.075, handY, handZ),
        rightHand: v3(-0.075, handY, handZ),
        leftPole: v3(0.42, -0.82, 0.36),
        rightPole: v3(-0.42, -0.82, 0.36),
        leftDumbbellAxis: v3(1, 0, 0),
        rightDumbbellAxis: v3(1, 0, 0),
        cameraPreset: 'three-quarter',
        prop: { kind: 'dumbbells', count: 1 },
      });
    },
  },
  'sumo-squat': {
    id: 'sumo-squat',
    cameraPreset: 'front',
    computePose: (p) => {
      const pelvisY = lerp(0.81, 0.48, p);
      const pelvisZ = lerp(0, -0.15, p);
      const torsoForwardZ = lerp(0.02, 0.14, p);
      const chestY = pelvisY + Math.sqrt(Math.max(0.04, 0.46 ** 2 - torsoForwardZ ** 2));
      const handY = Math.max(0.28, chestY - 0.48);
      const handZ = pelvisZ + torsoForwardZ + 0.18;
      return buildStandingFrontPose({
        pelvisY,
        pelvisZ,
        torsoForwardZ,
        stanceHalfW: 0.34,
        leftHand: v3(0.08, handY, handZ),
        rightHand: v3(-0.08, handY, handZ),
        leftPole: v3(0.75, -0.15, -0.62),
        rightPole: v3(-0.75, -0.15, -0.62),
        leftDumbbellAxis: v3(1, 0, 0),
        rightDumbbellAxis: v3(1, 0, 0),
        cameraPreset: 'front',
        prop: { kind: 'dumbbells', count: 1 },
      });
    },
  },
  'db-front-squat': {
    id: 'db-front-squat',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      const pelvisY = lerp(0.85, 0.48, p);
      const pelvisZ = lerp(0, -0.2, p);
      const torsoForwardZ = lerp(0.02, 0.13, p);
      const chestY = pelvisY + Math.sqrt(Math.max(0.04, 0.46 ** 2 - torsoForwardZ ** 2));
      const handY = chestY + 0.04;
      const handZ = pelvisZ + torsoForwardZ + 0.18;
      return buildStandingFrontPose({
        pelvisY,
        pelvisZ,
        torsoForwardZ,
        stanceHalfW: 0.21,
        leftHand: v3(0.22, handY, handZ),
        rightHand: v3(-0.22, handY, handZ),
        leftPole: v3(0.32, -0.58, 0.74),
        rightPole: v3(-0.32, -0.58, 0.74),
        leftDumbbellAxis: v3(0, 0, 1),
        rightDumbbellAxis: v3(0, 0, 1),
        cameraPreset: 'three-quarter',
        prop: { kind: 'dumbbells', count: 2 },
      });
    },
  },
  'db-forward-lunge': {
    id: 'db-forward-lunge',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      const pelvis = v3(lerp(-0.18, 0.08, p), lerp(0.85, 0.54, p), 0);
      const chest = v3(pelvis.x + lerp(0, 0.05, p), pelvis.y + 0.455, 0);
      const head = v3(chest.x + 0.02, chest.y + RIG_DIMENSIONS.neckHeadOffset, 0);
      const f = buildSideFrame(pelvis, chest, head, v3(1, 0, 0));

      // Back foot anchors cleanly on the floor while front foot steps forward with slight mid-stride lift.
      const backAnkle = v3(-0.24, lerp(RIG_DIMENSIONS.footSoleY, 0.09, p), -0.12);
      const frontAnkle = v3(
        lerp(-0.12, 0.36, p),
        RIG_DIMENSIONS.footSoleY + Math.sin(p * Math.PI) * 0.05,
        0.12,
      );
      const handY = Math.max(0.24, chest.y - 0.48);

      return {
        ...f,
        leftArm: makeArm(
          f.lShoulder,
          v3(pelvis.x + 0.03, handY, -0.24),
          v3(-0.4, 0, -0.9),
          v3(1, 0, 0),
        ),
        rightArm: makeArm(
          f.rShoulder,
          v3(pelvis.x + 0.03, handY, 0.24),
          v3(-0.4, 0, 0.9),
          v3(1, 0, 0),
        ),
        leftLeg: makeLeg(f.lHip, backAnkle, v3(0.65, -0.75, 0), v3(0.6, -0.8, 0)),
        rightLeg: makeLeg(f.rHip, frontAnkle, v3(1, 0.2, 0), v3(1, 0, 0)),
        cameraPreset: 'three-quarter',
        prop: { kind: 'dumbbells', count: 2 },
      };
    },
  },
  'db-side-lunge': {
    id: 'db-side-lunge',
    cameraPreset: 'front',
    computePose: (p) => {
      const pelvisX = lerp(0, -0.28, p);
      const pelvisY = lerp(0.8, 0.56, p);
      const pelvisZ = lerp(0, -0.14, p);
      const torsoForwardZ = lerp(0.02, 0.16, p);
      const chestY = pelvisY + Math.sqrt(Math.max(0.04, 0.46 ** 2 - torsoForwardZ ** 2));

      const pelvis = v3(pelvisX, pelvisY, pelvisZ);
      const chest = v3(pelvisX, chestY, pelvisZ + torsoForwardZ);
      const head = v3(
        pelvisX,
        chestY + RIG_DIMENSIONS.neckHeadOffset,
        pelvisZ + torsoForwardZ + 0.02,
      );
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 0, 1),
      });

      const handY = Math.max(0.32, chestY - 0.46);
      const handZ = pelvisZ + torsoForwardZ + 0.14;
      return {
        ...f,
        leftArm: makeArm(
          f.lShoulder,
          v3(pelvisX + 0.24, handY, handZ),
          v3(0.45, -0.2, -0.85),
          v3(0, 0, 1),
        ),
        rightArm: makeArm(
          f.rShoulder,
          v3(pelvisX - 0.24, handY, handZ),
          v3(-0.45, -0.2, -0.85),
          v3(0, 0, 1),
        ),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.41, RIG_DIMENSIONS.footSoleY, 0),
          v3(0.25, 0.08, 0.96),
          v3(0, 0, 1),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(-0.41, RIG_DIMENSIONS.footSoleY, 0),
          v3(-0.25, 0.08, 0.96),
          v3(0, 0, 1),
        ),
        cameraPreset: 'front',
        prop: { kind: 'dumbbells', count: 2 },
      };
    },
  },
  'split-squat': {
    id: 'split-squat',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      const pelvis = v3(lerp(-0.02, -0.04, p), lerp(0.8, 0.5, p), 0);
      const chest = v3(pelvis.x + 0.03, pelvis.y + 0.455, 0);
      const head = v3(chest.x + 0.02, chest.y + RIG_DIMENSIONS.neckHeadOffset, 0);
      const f = buildSideFrame(pelvis, chest, head, v3(1, 0, 0));

      const frontAnkle = v3(0.26, RIG_DIMENSIONS.footSoleY, 0.13);
      const backAnkle = v3(-0.34, lerp(0.09, 0.1, p), -0.13);
      const handY = Math.max(0.24, chest.y - 0.48);

      return {
        ...f,
        leftArm: makeArm(
          f.lShoulder,
          v3(pelvis.x + 0.03, handY, -0.24),
          v3(-0.4, 0, -0.9),
          v3(1, 0, 0),
        ),
        rightArm: makeArm(
          f.rShoulder,
          v3(pelvis.x + 0.03, handY, 0.24),
          v3(-0.4, 0, 0.9),
          v3(1, 0, 0),
        ),
        leftLeg: makeLeg(f.lHip, backAnkle, v3(0.65, -0.75, 0), v3(0.6, -0.8, 0)),
        rightLeg: makeLeg(f.rHip, frontAnkle, v3(1, 0.2, 0), v3(1, 0, 0)),
        cameraPreset: 'three-quarter',
        prop: { kind: 'dumbbells', count: 2 },
      };
    },
  },
  'single-leg-rdl': {
    id: 'single-leg-rdl',
    cameraPreset: 'side',
    computePose: (p) => {
      const hipAngle = lerp(0.08, 1.32, p);
      const pelvis = v3(lerp(-0.02, -0.1, p), lerp(0.85, 0.8, p), 0);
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
      const f = buildSideFrame(
        pelvis,
        chest,
        head,
        v3(Math.cos(hipAngle), -Math.sin(hipAngle) * 0.7, 0),
      );

      // Left leg extends smoothly behind in line with the hinging torso; right leg anchors flat.
      const backAngle = lerp(0.08, 1.3, p);
      const backLegLen = 0.8;
      const lAnkle = v3(
        f.lHip.x - Math.sin(backAngle) * backLegLen,
        Math.max(RIG_DIMENSIONS.footSoleY + 0.02, f.lHip.y - Math.cos(backAngle) * backLegLen),
        -0.12,
      );
      const backPole = v3(Math.cos(backAngle), -Math.sin(backAngle), 0);

      const handX = chest.x + 0.02;
      const handY = Math.max(0.28, chest.y - 0.5);
      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(handX, handY, -0.19), v3(-0.5, 0.2, -0.8), v3(0, 0, 1)),
        rightArm: makeArm(f.rShoulder, v3(handX, handY, 0.19), v3(-0.5, 0.2, 0.8), v3(0, 0, 1)),
        leftLeg: makeLeg(f.lHip, lAnkle, backPole, backPole),
        rightLeg: makeLeg(
          f.rHip,
          v3(0.0, RIG_DIMENSIONS.footSoleY, 0.12),
          v3(1, 0.08, 0),
          v3(1, 0, 0),
        ),
        cameraPreset: 'side',
        prop: { kind: 'dumbbells', count: 2 },
      };
    },
  },
  'db-calf-raise': {
    id: 'db-calf-raise',
    cameraPreset: 'side',
    computePose: (p) => {
      const lift = lerp(0, 0.075, p);
      const shiftX = lift * 0.25;
      const pelvis = v3(-0.02 + shiftX, 0.85 + lift, 0);
      const chest = v3(-0.01 + shiftX, 1.31 + lift, 0);
      const head = v3(shiftX, 1.52 + lift, 0);
      const f = buildSideFrame(pelvis, chest, head, v3(1, 0, 0));

      const ankleX = lerp(0, 0.02, p);
      const ankleY = RIG_DIMENSIONS.footSoleY + lift;
      const footPitch = p * 0.52;
      const footDir = v3(Math.cos(footPitch), -Math.sin(footPitch), 0);

      const handY = chest.y - 0.5;
      return {
        ...f,
        leftArm: makeArm(
          f.lShoulder,
          v3(pelvis.x + 0.02, handY, -0.24),
          v3(-0.4, 0, -0.9),
          v3(1, 0, 0),
        ),
        rightArm: makeArm(
          f.rShoulder,
          v3(pelvis.x + 0.02, handY, 0.24),
          v3(-0.4, 0, 0.9),
          v3(1, 0, 0),
        ),
        leftLeg: makeLeg(f.lHip, v3(ankleX, ankleY, -0.13), v3(1, 0.05, 0), footDir),
        rightLeg: makeLeg(f.rHip, v3(ankleX, ankleY, 0.13), v3(1, 0.05, 0), footDir),
        cameraPreset: 'side',
        prop: { kind: 'dumbbells', count: 2 },
      };
    },
  },
  'db-thruster': {
    id: 'db-thruster',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      // p = 0: deep front-racked squat; p = 1: standing tall with overhead press lockout.
      const pelvisY = lerp(0.5, 0.85, p);
      const pelvisZ = lerp(-0.19, 0, p);
      const torsoForwardZ = lerp(0.13, 0.02, p);
      const chestY = pelvisY + Math.sqrt(Math.max(0.04, 0.46 ** 2 - torsoForwardZ ** 2));

      const handX = lerp(0.26, 0.22, p);
      const handY = lerp(chestY + 0.04, chestY + 0.47, p);
      const handZ = lerp(pelvisZ + torsoForwardZ + 0.16, 0.04, p);
      return buildStandingFrontPose({
        pelvisY,
        pelvisZ,
        torsoForwardZ,
        stanceHalfW: 0.21,
        leftHand: v3(handX, handY, handZ),
        rightHand: v3(-handX, handY, handZ),
        leftPole: v3(0.7, -0.55, 0.42),
        rightPole: v3(-0.7, -0.55, 0.42),
        leftDumbbellAxis: v3(1, 0, 0),
        rightDumbbellAxis: v3(1, 0, 0),
        cameraPreset: 'three-quarter',
        prop: { kind: 'dumbbells', count: 2 },
      });
    },
  },
  woodchopper: {
    id: 'woodchopper',
    cameraPreset: 'front',
    computePose: (p) => {
      const pelvisY = lerp(0.74, 0.85, p);
      const pelvisZ = lerp(-0.08, 0, p);
      const torsoForwardZ = lerp(0.1, 0.02, p);
      const chestY = pelvisY + Math.sqrt(Math.max(0.04, 0.46 ** 2 - torsoForwardZ ** 2));

      const twist = lerp(-0.42, 0.42, p);
      const pelvis = v3(0, pelvisY, pelvisZ);
      const chest = v3(0, chestY, pelvisZ + torsoForwardZ);
      const head = v3(0, chestY + RIG_DIMENSIONS.neckHeadOffset, pelvisZ + torsoForwardZ + 0.02);

      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: normalize3(v3(Math.sin(twist * 0.35), 0, Math.cos(twist * 0.35))),
        chestForward: normalize3(v3(Math.sin(twist), 0, Math.cos(twist))),
        headForward: normalize3(
          v3(Math.sin(twist * 0.85), lerp(-0.12, 0.12, p), Math.cos(twist * 0.85)),
        ),
      });

      const dbCenter = v3(lerp(-0.24, 0.24, p), lerp(0.84, 1.52, p), 0.28);
      const lHand = add3(dbCenter, v3(0.06, 0.03, 0.01));
      const rHand = add3(dbCenter, v3(-0.06, -0.03, -0.01));

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, lHand, v3(0.45, -0.8, 0.25), v3(1, 0, 0)),
        rightArm: makeArm(f.rShoulder, rHand, v3(-0.45, -0.8, 0.25), v3(1, 0, 0)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.24, RIG_DIMENSIONS.footSoleY, 0),
          v3(0.15, 0.08, 0.98),
          v3(0, 0, 1),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(-0.24, RIG_DIMENSIONS.footSoleY, 0),
          v3(-0.15, 0.08, 0.98),
          v3(0, 0, 1),
        ),
        cameraPreset: 'front',
        prop: { kind: 'dumbbells', count: 1 },
      };
    },
  },
};
