/**
 * Pure 2D SVG pose definitions for Phase 11 context-aware warm-up & cool-down animations:
 * hip-circles, knee-hug-march, quad-stretch, hamstring-fold, cobra-stretch, and tricep-stretch.
 * Zero DOM or Preact dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp, STANDING_BASE, type AnimationDefinition } from './math';

export const WARMUP_COOLDOWN_ANIMATIONS: Partial<Record<AnimationId, AnimationDefinition>> = {
  'hip-circles': {
    id: 'hip-circles',
    label: 'Warm-Up: Hip Openers & Circles',
    view: 'front',
    cues: ['Hands on Hips', 'Wide Smooth Circles', 'Keep Feet Grounded', 'Reverse Halfway'],
    breathCues: ['Inhale Open Hips', 'Inhale Sweep', 'Exhale Circle Back', 'Exhale Smooth'],
    computePose: (p) => {
      const theta = p * Math.PI * 2;
      const hipX = 160 + Math.cos(theta) * 14;
      const hipY = 158 + Math.sin(theta) * 4;
      const shX = 160 + Math.cos(theta) * 4;
      return {
        ...STANDING_BASE,
        head: { x: shX, y: 62 },
        torsoHip: { x: hipX, y: hipY },
        torsoShoulder: { x: shX, y: 92 },
        clavicleStart: { x: shX - 20, y: 94 },
        clavicleEnd: { x: shX + 20, y: 94 },
        legLeft: [
          { x: hipX - 6, y: hipY },
          { x: (hipX - 6 + 136) * 0.5, y: 202 },
          { x: 136, y: 246 },
        ],
        legRight: [
          { x: hipX + 6, y: hipY },
          { x: (hipX + 6 + 184) * 0.5, y: 202 },
          { x: 184, y: 246 },
        ],
        leftArm: {
          shoulder: { x: shX - 20, y: 94 },
          elbow: { x: shX - 38, y: 126 },
          hand: { x: hipX - 16, y: hipY - 4 },
          dumbbellAngleDeg: 0,
        },
        rightArm: {
          shoulder: { x: shX + 20, y: 94 },
          elbow: { x: shX + 38, y: 126 },
          hand: { x: hipX + 16, y: hipY - 4 },
          dumbbellAngleDeg: 0,
        },
        motionGuidePath: 'M 146 158 A 14 5 0 1 0 174 158 A 14 5 0 1 0 146 158',
      };
    },
  },

  'knee-hug-march': {
    id: 'knee-hug-march',
    label: 'Warm-Up: Knee-Hug March',
    view: 'front',
    cues: ['Draw Knee High', 'Hug Shin Gently', 'Stand Tall on Base Leg', 'Alternate Sides'],
    breathCues: ['Exhale Hug Knee', 'Exhale Balance', 'Inhale Lower Foot', 'Inhale Stand Tall'],
    computePose: (p) => {
      const hipX = 164;
      const hipY = 158;
      const thighAngle = lerp(0.28, 1.92, p);
      const kneeX = hipX + Math.sin(thighAngle) * 44;
      const kneeY = hipY + Math.cos(thighAngle) * 44;
      const ankleX = kneeX + lerp(4, -6, p);
      const ankleY = kneeY + 42;
      return {
        ...STANDING_BASE,
        legRight: [
          { x: hipX, y: hipY },
          { x: kneeX, y: kneeY },
          { x: ankleX, y: ankleY },
        ],
        footRight: [
          { x: ankleX - 4, y: ankleY },
          { x: ankleX + 10, y: ankleY },
        ],
        leftArm: {
          shoulder: { x: 140, y: 94 },
          elbow: { x: lerp(130, 154, p), y: 126 },
          hand: { x: lerp(132, kneeX - 10, p), y: lerp(154, kneeY + 6, p) },
          dumbbellAngleDeg: 0,
        },
        rightArm: {
          shoulder: { x: 180, y: 94 },
          elbow: { x: lerp(190, 206, p), y: 126 },
          hand: { x: lerp(188, kneeX, p), y: lerp(154, kneeY + 6, p) },
          dumbbellAngleDeg: 0,
        },
        motionGuidePath: 'M 176 200 Q 208 172 204 142',
      };
    },
  },

  'quad-stretch': {
    id: 'quad-stretch',
    label: 'Cool-Down: Standing Quad Stretch',
    view: 'front',
    cues: ['Draw Heel to Glute', 'Keep Knees Together', 'Tuck Pelvis Gently', 'Switch Halfway'],
    breathCues: ['Inhale Stand Tall', 'Exhale Deepen Quad', 'Inhale Soften', 'Exhale Release'],
    computePose: (p) => {
      const kneeX = 174;
      const kneeY = 204;
      const shinAngle = lerp(0.18, 2.68, p);
      const ankleX = kneeX + Math.sin(shinAngle) * 42;
      const ankleY = kneeY + Math.cos(shinAngle) * 42;
      return {
        ...STANDING_BASE,
        legRight: [
          { x: 162, y: 158 },
          { x: kneeX, y: kneeY },
          { x: ankleX, y: ankleY },
        ],
        footRight: [
          { x: ankleX, y: ankleY },
          { x: ankleX + 12, y: ankleY - 2 },
        ],
        leftArm: {
          shoulder: { x: 140, y: 94 },
          elbow: { x: lerp(128, 114, p), y: lerp(124, 112, p) },
          hand: { x: lerp(124, 96, p), y: lerp(150, 108, p) },
          dumbbellAngleDeg: 0,
        },
        rightArm: {
          shoulder: { x: 180, y: 94 },
          elbow: { x: 196, y: lerp(126, 136, p) },
          hand: { x: lerp(192, ankleX, p), y: lerp(154, ankleY, p) },
          dumbbellAngleDeg: 0,
        },
        motionGuidePath: 'M 182 246 Q 216 204 192 166',
      };
    },
  },

  'hamstring-fold': {
    id: 'hamstring-fold',
    label: 'Cool-Down: Standing Hamstring Fold',
    view: 'side',
    cues: ['Soften Knees Slightly', 'Hinge From Hips', 'Relax Head & Neck', 'Roll Up Slowly'],
    breathCues: ['Inhale Lengthen Spine', 'Exhale Fold Forward', 'Inhale Soften', 'Exhale Rise'],
    computePose: (p) => {
      const hipAngle = lerp(0.12, 1.38, p);
      const hip = { x: lerp(156, 132, p), y: lerp(156, 160, p) };
      const sh = {
        x: hip.x + Math.sin(hipAngle) * 66,
        y: hip.y - Math.cos(hipAngle) * 66,
      };
      const head = {
        x: sh.x + Math.sin(hipAngle) * 28,
        y: sh.y - Math.cos(hipAngle) * 28,
      };
      const hand = { x: sh.x - 4, y: lerp(158, 212, p) };
      const elbow = { x: (sh.x + hand.x) * 0.5 - 4, y: (sh.y + hand.y) * 0.5 };
      return {
        floorY: 248,
        head,
        torsoHip: hip,
        torsoShoulder: sh,
        clavicleStart: { x: sh.x - 4, y: sh.y },
        clavicleEnd: { x: sh.x + 4, y: sh.y },
        legLeft: [hip, { x: 158, y: 202 }, { x: 158, y: 246 }],
        legRight: [hip, { x: 162, y: 202 }, { x: 162, y: 246 }],
        footLeft: null,
        footRight: [
          { x: 158, y: 246 },
          { x: 176, y: 246 },
        ],
        leftArm: null,
        rightArm: { shoulder: sh, elbow, hand, dumbbellAngleDeg: 0 },
        motionGuidePath: 'M 176 164 Q 204 186 192 212',
      };
    },
  },

  'cobra-stretch': {
    id: 'cobra-stretch',
    label: 'Cool-Down: Cobra Ab Stretch',
    view: 'floor',
    cues: [
      'Plant Palms Under Shoulders',
      'Lift Chest Gently',
      'Keep Hips Heavy',
      'Lower With Control',
    ],
    breathCues: ['Inhale Lift Chest', 'Inhale Open Abs', 'Exhale Soften Down', 'Exhale Relax'],
    computePose: (p) => {
      const shY = lerp(224, 174, p);
      const shX = lerp(212, 206, p);
      const headY = lerp(218, 152, p);
      return {
        floorY: 236,
        head: { x: shX + 22, y: headY },
        torsoHip: { x: 146, y: 228 },
        torsoShoulder: { x: shX, y: shY },
        clavicleStart: { x: shX - 4, y: shY },
        clavicleEnd: { x: shX + 4, y: shY },
        legLeft: [
          { x: 146, y: 228 },
          { x: 102, y: 232 },
          { x: 58, y: 234 },
        ],
        legRight: [
          { x: 146, y: 228 },
          { x: 102, y: 232 },
          { x: 58, y: 234 },
        ],
        footLeft: null,
        footRight: [
          { x: 58, y: 234 },
          { x: 48, y: 234 },
        ],
        leftArm: null,
        rightArm: {
          shoulder: { x: shX, y: shY },
          elbow: { x: lerp(194, 202, p), y: lerp(214, 204, p) },
          hand: { x: 214, y: 234 },
          dumbbellAngleDeg: 0,
        },
        motionGuidePath: 'M 212 224 Q 214 198 206 174',
      };
    },
  },

  'tricep-stretch': {
    id: 'tricep-stretch',
    label: 'Cool-Down: Overhead Tricep & Lat Stretch',
    view: 'front',
    cues: [
      'Reach Elbow Overhead',
      'Guide Gently With Opposite Hand',
      'Keep Ribs Stacked',
      'Switch Halfway',
    ],
    breathCues: ['Inhale Tall Spine', 'Exhale Deepen Stretch', 'Inhale Soften', 'Exhale Release'],
    computePose: (p) => {
      return {
        ...STANDING_BASE,
        leftArm: {
          shoulder: { x: 140, y: 94 },
          elbow: { x: lerp(128, 134, p), y: lerp(72, 60, p) },
          hand: { x: lerp(152, 174, p), y: lerp(54, 48, p) },
          dumbbellAngleDeg: 0,
        },
        rightArm: {
          shoulder: { x: 180, y: 94 },
          elbow: { x: lerp(186, 178, p), y: lerp(60, 48, p) },
          hand: { x: lerp(176, 162, p), y: lerp(80, 90, p) },
          dumbbellAngleDeg: 0,
        },
        motionGuidePath: 'M 186 58 L 174 48',
      };
    },
  },
};
