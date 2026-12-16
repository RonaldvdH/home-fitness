/**
 * Pure 3D pose definitions for expanded upper-body & floor Dumbbell exercises (Batch 2).
 */

import type { AnimationId } from '../../domain/schema';
import { lerp, smoothstep } from '../math';
import {
  buildAnatomicalFrame,
  buildSideFrame,
  buildStandingFrontPose,
  lerp3,
  makeArm,
  makeLeg,
  normalize3,
  sub3,
  v3,
} from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition, type ArmPose3D, type Vec3 } from './types';

function neutralHammerAxis(arm: ArmPose3D): Vec3 {
  const forearmDir = normalize3(sub3(arm.hand, arm.elbow), v3(0, -1, 0));
  return normalize3(v3(0, forearmDir.z, -forearmDir.y), v3(0, 0, 1));
}

export const DUMBBELL_UPPER_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'hammer-curl': {
    id: 'hammer-curl',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      const curlTheta = lerp(0.18, 2.38, p);
      const elbowY = 1.01;
      const elbowZ = lerp(0.01, 0.08, p);
      const forearmLen = RIG_DIMENSIONS.forearm;

      const lHand = v3(
        lerp(0.26, 0.23, p),
        elbowY - Math.cos(curlTheta) * forearmLen,
        elbowZ + Math.sin(curlTheta) * forearmLen,
      );
      const rHand = v3(
        lerp(-0.26, -0.23, p),
        elbowY - Math.cos(curlTheta) * forearmLen,
        elbowZ + Math.sin(curlTheta) * forearmLen,
      );

      const pose = buildStandingFrontPose({
        leftHand: lHand,
        rightHand: rHand,
        leftPole: v3(0.25, -0.65, -0.7),
        rightPole: v3(-0.25, -0.65, -0.7),
        cameraPreset: 'three-quarter',
        prop: { kind: 'dumbbells', count: 2 },
      });

      // Pure neutral thumbs-up hammer grip throughout the curl (zero supination).
      pose.leftArm.dumbbellAxis = neutralHammerAxis(pose.leftArm);
      pose.rightArm.dumbbellAxis = neutralHammerAxis(pose.rightArm);
      return pose;
    },
  },
  'arnold-press': {
    id: 'arnold-press',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      // Smoothly open from front-rack palms-in (p=0) through lateral goalpost (p=0.45) to overhead lockout (p=1).
      const openPhase = smoothstep(0, 0.55, p);
      const pressPhase = smoothstep(0.25, 1, p);
      const handX = lerp(0.21, 0.34, openPhase) - pressPhase * 0.1;
      const handY = lerp(1.36, 1.81, pressPhase);
      const handZ = lerp(0.26, 0.04, openPhase);

      const rotAngle = openPhase * Math.PI * 0.42;
      const dbAxisL = v3(Math.cos(rotAngle), 0, Math.sin(rotAngle));
      const dbAxisR = v3(-Math.cos(rotAngle), 0, Math.sin(rotAngle));

      return buildStandingFrontPose({
        leftHand: v3(handX, handY, handZ),
        rightHand: v3(-handX, handY, handZ),
        leftPole: v3(lerp(0.28, 0.72, openPhase), -0.78, lerp(0.35, -0.25, openPhase)),
        rightPole: v3(lerp(-0.28, -0.72, openPhase), -0.78, lerp(0.35, -0.25, openPhase)),
        leftDumbbellAxis: dbAxisL,
        rightDumbbellAxis: dbAxisR,
        cameraPreset: 'three-quarter',
        prop: { kind: 'dumbbells', count: 2 },
      });
    },
  },
  'db-push-press': {
    id: 'db-push-press',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      // Coiled quarter-squat dip (p=0) smoothly driving through legs into overhead press lockout (p=1).
      const pelvisY = lerp(0.73, 0.85, p);
      const handX = lerp(0.27, 0.22, p);
      const handY = lerp(1.24, 1.81, p);
      const handZ = lerp(0.09, 0.04, p);

      return buildStandingFrontPose({
        pelvisY,
        stanceHalfW: 0.17,
        leftHand: v3(handX, handY, handZ),
        rightHand: v3(-handX, handY, handZ),
        leftPole: v3(lerp(0.65, 0.55, p), -0.78, lerp(0.15, -0.25, p)),
        rightPole: v3(lerp(-0.65, -0.55, p), -0.78, lerp(0.15, -0.25, p)),
        leftDumbbellAxis: v3(1, 0, 0),
        rightDumbbellAxis: v3(-1, 0, 0),
        cameraPreset: 'three-quarter',
        prop: { kind: 'dumbbells', count: 2 },
      });
    },
  },
  'floor-fly': {
    id: 'floor-fly',
    cameraPreset: 'floor-three-quarter',
    computePose: (p) => {
      const pelvis = v3(0.05, 0.09, 0);
      const chest = v3(-0.41, 0.095, 0);
      const head = v3(-0.61, 0.108, 0);
      const f = buildSideFrame(pelvis, chest, head, v3(0, 1, 0));

      // Wide chest-fly arc with a constant soft elbow bend (p=0 open above floor -> p=1 hugged over chest).
      const flyAngle = lerp(0.22, 1.46, p);
      const reach = 0.5;
      const handY = chest.y + 0.06 + Math.sin(flyAngle) * reach;
      const handZ = 0.16 + Math.cos(flyAngle) * reach;

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(-0.37, handY, -handZ), v3(0.1, -0.92, -0.35), v3(1, 0, 0)),
        rightArm: makeArm(f.rShoulder, v3(-0.37, handY, handZ), v3(0.1, -0.92, 0.35), v3(1, 0, 0)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.54, RIG_DIMENSIONS.footSoleY, -0.15),
          v3(0, 1, 0),
          v3(1, 0, 0),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(0.54, RIG_DIMENSIONS.footSoleY, 0.15),
          v3(0, 1, 0),
          v3(1, 0, 0),
        ),
        cameraPreset: 'floor-three-quarter',
        prop: { kind: 'dumbbells', count: 2 },
      };
    },
  },
  'db-pullover': {
    id: 'db-pullover',
    cameraPreset: 'floor-low',
    computePose: (p) => {
      const pelvis = v3(0.05, 0.09, 0);
      const chest = v3(-0.41, 0.095, 0);
      const head = v3(-0.61, 0.108, 0);
      const f = buildSideFrame(pelvis, chest, head, v3(0, 1, 0));

      // Smooth pullover arc from over chest (p=0) to overhead behind head (p=1), clearing head cleanly.
      const arcAngle = lerp(1.45, 2.72, p);
      const reach = 0.525;
      const handX = chest.x + Math.cos(arcAngle) * reach;
      const handY = Math.max(0.24, chest.y + 0.06 + Math.sin(arcAngle) * reach);

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(handX, handY, -0.08), v3(0.2, -0.45, -0.86), v3(0, 0, 1)),
        rightArm: makeArm(f.rShoulder, v3(handX, handY, 0.08), v3(0.2, -0.45, 0.86), v3(0, 0, 1)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.54, RIG_DIMENSIONS.footSoleY, -0.15),
          v3(0, 1, 0),
          v3(1, 0, 0),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(0.54, RIG_DIMENSIONS.footSoleY, 0.15),
          v3(0, 1, 0),
          v3(1, 0, 0),
        ),
        cameraPreset: 'floor-low',
        prop: { kind: 'dumbbells', count: 1 },
      };
    },
  },
  'rear-delt-fly': {
    id: 'rear-delt-fly',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      const pelvis = v3(-0.16, 0.81, 0);
      const chest = v3(0.24, 1.04, 0);
      const head = v3(0.41, 1.15, 0);
      const f = buildSideFrame(pelvis, chest, head, v3(0.85, -0.45, 0));

      const flyAngle = lerp(0.16, 1.48, p);
      const reach = 0.49;
      const handX = lerp(0.24, 0.2, p);
      const handY = chest.y - Math.cos(flyAngle) * reach;
      const handZ = 0.17 + Math.sin(flyAngle) * reach;

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(handX, handY, -handZ), v3(-0.4, 0.82, -0.4), v3(1, 0, 0)),
        rightArm: makeArm(f.rShoulder, v3(handX, handY, handZ), v3(-0.4, 0.82, 0.4), v3(1, 0, 0)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.02, RIG_DIMENSIONS.footSoleY, -0.14),
          v3(1, 0.1, 0),
          v3(1, 0, 0),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(0.02, RIG_DIMENSIONS.footSoleY, 0.14),
          v3(1, 0.1, 0),
          v3(1, 0, 0),
        ),
        cameraPreset: 'three-quarter',
        prop: { kind: 'dumbbells', count: 2 },
      };
    },
  },
  'upright-row': {
    id: 'upright-row',
    cameraPreset: 'front',
    computePose: (p) => {
      const handX = lerp(0.15, 0.17, p);
      const handY = lerp(0.79, 1.24, p);
      const handZ = lerp(0.15, 0.19, p);
      return buildStandingFrontPose({
        leftHand: v3(handX, handY, handZ),
        rightHand: v3(-handX, handY, handZ),
        leftPole: v3(0.86, lerp(0.05, 0.55, p), -0.22),
        rightPole: v3(-0.86, lerp(0.05, 0.55, p), -0.22),
        leftDumbbellAxis: v3(1, 0, 0),
        rightDumbbellAxis: v3(-1, 0, 0),
        cameraPreset: 'front',
        prop: { kind: 'dumbbells', count: 2 },
      });
    },
  },
  'db-shrug': {
    id: 'db-shrug',
    cameraPreset: 'front',
    computePose: (p) => {
      const shrug = lerp(0, 0.036, p);
      const pelvis = v3(0, 0.85, 0);
      const chest = v3(0, 1.31 + shrug, 0);
      const head = v3(0, 1.52, 0);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 0, 1),
        chestForward: v3(0, 0, 1),
        headForward: v3(0, 0, 1),
      });

      const handY = 0.78 + lerp(0, 0.075, p);
      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(0.27, handY, 0.02), v3(0.3, -0.5, -0.8), v3(0, 0, 1)),
        rightArm: makeArm(f.rShoulder, v3(-0.27, handY, 0.02), v3(-0.3, -0.5, -0.8), v3(0, 0, 1)),
        leftLeg: makeLeg(f.lHip, v3(0.16, RIG_DIMENSIONS.footSoleY, 0), v3(0, 0, 1), v3(0, 0, 1)),
        rightLeg: makeLeg(f.rHip, v3(-0.16, RIG_DIMENSIONS.footSoleY, 0), v3(0, 0, 1), v3(0, 0, 1)),
        cameraPreset: 'front',
        prop: { kind: 'dumbbells', count: 2 },
      };
    },
  },
  'tricep-kickback': {
    id: 'tricep-kickback',
    cameraPreset: 'side',
    computePose: (p) => {
      const pelvis = v3(-0.16, 0.81, 0);
      const chest = v3(0.24, 1.04, 0);
      const head = v3(0.41, 1.15, 0);
      const f = buildSideFrame(pelvis, chest, head, v3(0.85, -0.45, 0));

      // Upper arms stay pinned beside ribs while forearms hinge from 90 deg (p=0) to straight lockout (p=1).
      const kickAngle = lerp(0.12, 1.48, p);
      const elbowX = -0.02;
      const elbowY = 0.96;
      const forearmLen = RIG_DIMENSIONS.forearm;
      const handX = elbowX - Math.sin(kickAngle) * forearmLen;
      const handY = elbowY - Math.cos(kickAngle) * forearmLen;

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(handX, handY, -0.22), v3(-0.78, 0.62, -0.18), v3(0, 0, 1)),
        rightArm: makeArm(f.rShoulder, v3(handX, handY, 0.22), v3(-0.78, 0.62, 0.18), v3(0, 0, 1)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.02, RIG_DIMENSIONS.footSoleY, -0.14),
          v3(1, 0.1, 0),
          v3(1, 0, 0),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(0.02, RIG_DIMENSIONS.footSoleY, 0.14),
          v3(1, 0.1, 0),
          v3(1, 0, 0),
        ),
        cameraPreset: 'side',
        prop: { kind: 'dumbbells', count: 2 },
      };
    },
  },
  'skull-crusher': {
    id: 'skull-crusher',
    cameraPreset: 'floor-three-quarter',
    computePose: (p) => {
      const pelvis = v3(0.05, 0.09, 0);
      const chest = v3(-0.41, 0.095, 0);
      const head = v3(-0.61, 0.108, 0);
      const f = buildSideFrame(pelvis, chest, head, v3(0, 1, 0));

      const handX = lerp(-0.56, -0.4, p);
      const handY = lerp(0.28, 0.61, p);
      const handZ = lerp(0.2, 0.18, p);
      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(handX, handY, -handZ), v3(0.92, 0.34, -0.16), v3(1, 0, 0)),
        rightArm: makeArm(f.rShoulder, v3(handX, handY, handZ), v3(0.92, 0.34, 0.16), v3(1, 0, 0)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.54, RIG_DIMENSIONS.footSoleY, -0.15),
          v3(0, 1, 0),
          v3(1, 0, 0),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(0.54, RIG_DIMENSIONS.footSoleY, 0.15),
          v3(0, 1, 0),
          v3(1, 0, 0),
        ),
        cameraPreset: 'floor-three-quarter',
        prop: { kind: 'dumbbells', count: 2 },
      };
    },
  },
  'single-arm-row': {
    id: 'single-arm-row',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      const pelvis = v3(-0.14, 0.78, 0);
      const chest = v3(0.24, 1.04, 0);
      const head = v3(0.41, 1.16, 0);
      const f = buildSideFrame(pelvis, chest, head, v3(0.82, -0.5, 0));

      // Left arm braces calmly just above the forward left thigh; right arm rows a single dumbbell.
      const lHand = v3(0.22, 0.62, -0.22);
      const rHand = v3(lerp(0.24, 0.02, p), lerp(0.54, 0.84, p), 0.24);
      return {
        ...f,
        leftArm: makeArm(f.lShoulder, lHand, v3(-0.4, 0.35, -0.85), v3(1, 0, 0)),
        rightArm: makeArm(f.rShoulder, rHand, v3(-0.75, 0.65, 0.22), v3(1, 0, 0)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.18, RIG_DIMENSIONS.footSoleY, -0.15),
          v3(1, 0.15, 0),
          v3(1, 0, 0),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(-0.34, RIG_DIMENSIONS.footSoleY, 0.16),
          v3(1, 0.15, 0),
          v3(1, 0, 0),
        ),
        cameraPreset: 'three-quarter',
        prop: { kind: 'dumbbells', count: 1, hand: 'right' },
      };
    },
  },
  'renegade-row': {
    id: 'renegade-row',
    cameraPreset: 'floor-three-quarter',
    computePose: (_p, rawT) => {
      const chest = v3(-0.32, 0.54, 0);
      const pelvis = v3(0.12, 0.44, 0);
      const head = v3(-0.52, 0.6, 0);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, -1, 0),
        headForward: v3(-0.4, -0.9, 0),
      });

      // Alternate smoothly: left hand rows to hip on [0, 0.5), right hand rows to hip on [0.5, 1).
      const leftRow = rawT < 0.5 ? 0.5 - 0.5 * Math.cos(rawT * 4 * Math.PI) : 0;
      const rightRow = rawT >= 0.5 ? 0.5 - 0.5 * Math.cos((rawT - 0.5) * 4 * Math.PI) : 0;
      const lHand = lerp3(
        v3(-0.32, RIG_DIMENSIONS.handFloorY, 0.2),
        v3(-0.08, 0.44, 0.25),
        leftRow,
      );
      const rHand = lerp3(
        v3(-0.32, RIG_DIMENSIONS.handFloorY, -0.2),
        v3(-0.08, 0.44, -0.25),
        rightRow,
      );
      return {
        ...f,
        leftArm: makeArm(f.lShoulder, lHand, v3(0.82, 0.35, 0.3), v3(1, 0, 0)),
        rightArm: makeArm(f.rShoulder, rHand, v3(0.82, 0.35, -0.3), v3(1, 0, 0)),
        leftLeg: makeLeg(f.lHip, v3(0.86, 0.08, 0.22), v3(0, -0.5, 0.2), v3(-0.2, -0.98, 0)),
        rightLeg: makeLeg(f.rHip, v3(0.86, 0.08, -0.22), v3(0, -0.5, -0.2), v3(-0.2, -0.98, 0)),
        cameraPreset: 'floor-three-quarter',
        prop: { kind: 'dumbbells', count: 2 },
      };
    },
  },
};
