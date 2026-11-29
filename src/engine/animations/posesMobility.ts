/**
 * Pure 2D SVG pose definitions for Phase 5 Mobility & Recovery animations.
 * Uses constant-length rotational arcs so reaching limbs never collapse or stretch.
 * Zero DOM or Preact dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp, STANDING_BASE, type AnimationDefinition } from './math';

export const MOBILITY_ANIMATIONS: Partial<Record<AnimationId, AnimationDefinition>> = {
  'cat-cow': {
    id: 'cat-cow',
    label: 'Cat-Cow Spinal Flow (Mobility)',
    view: 'floor',
    cues: ['Round Spine (Cat)', 'Press Floor Away', 'Arch Gently (Cow)', 'Broaden Chest'],
    breathCues: ['Exhale Round (Cat)', 'Exhale Empty', 'Inhale Arch (Cow)', 'Inhale Open'],
    computePose: (p) => {
      const shY = lerp(172, 160, p);
      const hipY = lerp(172, 166, p);
      const headY = lerp(156, 180, p);
      return {
        floorY: 236,
        head: { x: 222, y: headY },
        torsoHip: { x: 126, y: hipY },
        torsoShoulder: { x: 196, y: shY },
        clavicleStart: { x: 192, y: shY },
        clavicleEnd: { x: 200, y: shY },
        legLeft: [
          { x: 126, y: hipY },
          { x: 126, y: 232 },
          { x: 92, y: 234 },
        ],
        legRight: [
          { x: 126, y: hipY },
          { x: 126, y: 232 },
          { x: 92, y: 234 },
        ],
        footLeft: null,
        footRight: [
          { x: 92, y: 234 },
          { x: 84, y: 234 },
        ],
        leftArm: null,
        rightArm: {
          shoulder: { x: 196, y: shY },
          elbow: { x: 196, y: lerp(204, 198, p) },
          hand: { x: 198, y: 234 },
          dumbbellAngleDeg: 0,
        },
        motionGuidePath: 'M 160 174 Q 160 156 160 162',
      };
    },
  },

  'worlds-greatest-stretch': {
    id: 'worlds-greatest-stretch',
    label: "World's Greatest Stretch (Mobility)",
    view: 'floor',
    cues: ['Rotate Chest Open', 'Reach Skyward', 'Return Elbow Down', 'Sink Hips Gently'],
    breathCues: ['Inhale Open', 'Inhale Reach', 'Exhale Return', 'Exhale Sink'],
    computePose: (p) => {
      const shY = lerp(176, 168, p);
      const rSh = { x: 192, y: shY };
      // Sweep reaching arm along a constant-length arc outward & skyward (never collapsing through shoulder).
      const armAngle = lerp(1.5, -1.52, p);
      const rElbow = {
        x: rSh.x + Math.cos(armAngle) * 30,
        y: rSh.y + Math.sin(armAngle) * 30,
      };
      const rHand = {
        x: rElbow.x + Math.cos(armAngle - 0.1) * 28,
        y: rElbow.y + Math.sin(armAngle - 0.1) * 28,
      };
      return {
        floorY: 236,
        head: { x: 214, y: lerp(164, 152, p) },
        torsoHip: { x: 146, y: 196 },
        torsoShoulder: { x: 190, y: shY },
        clavicleStart: { x: 186, y: shY },
        clavicleEnd: { x: 194, y: shY },
        legLeft: [
          { x: 146, y: 196 },
          { x: 106, y: 216 },
          { x: 66, y: 234 },
        ],
        legRight: [
          { x: 146, y: 196 },
          { x: 194, y: 186 },
          { x: 198, y: 234 },
        ],
        footLeft: [
          { x: 66, y: 234 },
          { x: 58, y: 226 },
        ],
        footRight: [
          { x: 198, y: 234 },
          { x: 212, y: 234 },
        ],
        leftArm: {
          shoulder: { x: 188, y: shY },
          elbow: { x: 182, y: 204 },
          hand: { x: 178, y: 234 },
          dumbbellAngleDeg: 0,
        },
        rightArm: {
          shoulder: rSh,
          elbow: rElbow,
          hand: rHand,
          dumbbellAngleDeg: 0,
        },
        motionGuidePath: 'M 196 232 Q 248 172 194 110',
      };
    },
  },

  'childs-pose': {
    id: 'childs-pose',
    label: "Child's Pose Breathing (Recovery)",
    view: 'floor',
    cues: ['Expand Back Ribs', 'Soften Shoulders', 'Melt Hips Back', 'Long Slow Exhale'],
    breathCues: ['Inhale Back Ribs', 'Inhale Full', 'Exhale Melt', 'Exhale Release'],
    computePose: (p) => {
      const shY = lerp(218, 210, p);
      const handX = lerp(246, 252, p);
      return {
        floorY: 236,
        head: { x: 202, y: lerp(224, 220, p) },
        torsoHip: { x: 112, y: 216 },
        torsoShoulder: { x: 178, y: shY },
        clavicleStart: { x: 174, y: shY },
        clavicleEnd: { x: 182, y: shY },
        legLeft: [
          { x: 112, y: 216 },
          { x: 146, y: 232 },
          { x: 96, y: 234 },
        ],
        legRight: [
          { x: 112, y: 216 },
          { x: 146, y: 232 },
          { x: 96, y: 234 },
        ],
        footLeft: null,
        footRight: [
          { x: 96, y: 234 },
          { x: 86, y: 234 },
        ],
        leftArm: null,
        rightArm: {
          shoulder: { x: 178, y: shY },
          elbow: { x: 214, y: 226 },
          hand: { x: handX, y: 234 },
          dumbbellAngleDeg: 0,
        },
        motionGuidePath: 'M 178 218 L 178 210',
      };
    },
  },

  'arm-circles': {
    id: 'arm-circles',
    label: 'Warm-Up: Arm Circles',
    view: 'front',
    cues: ['Circle Forward Smooth', 'Open Shoulders', 'Reverse Backward', 'Keep Ribs Tall'],
    breathCues: ['Inhale Open', 'Inhale Wide', 'Exhale Reverse', 'Exhale Smooth'],
    computePose: (p) => {
      const theta = p * Math.PI * 2;
      const dy = Math.sin(theta) * 24;
      const dx = Math.cos(theta) * 10;
      const lEl = { x: 108 + dx * 0.5, y: 96 + dy * 0.5 };
      const lHd = { x: 78 + dx, y: 96 + dy };
      const rEl = { x: 212 - dx * 0.5, y: 96 + dy * 0.5 };
      const rHd = { x: 242 - dx, y: 96 + dy };
      return {
        ...STANDING_BASE,
        leftArm: { shoulder: { x: 140, y: 94 }, elbow: lEl, hand: lHd, dumbbellAngleDeg: 0 },
        rightArm: { shoulder: { x: 180, y: 94 }, elbow: rEl, hand: rHd, dumbbellAngleDeg: 0 },
        motionGuidePath: 'M 88 96 A 10 24 0 1 1 87.9 95.5 M 232 96 A 10 24 0 1 0 232.1 95.5',
      };
    },
  },

  'torso-twist': {
    id: 'torso-twist',
    label: 'Warm-Up: Torso Twists & Scapular Squeezes',
    view: 'front',
    cues: ['Rotate Ribcage', 'Squeeze Shoulder Blades', 'Switch Smoothly', 'Keep Hips Square'],
    breathCues: ['Exhale Twist', 'Exhale Squeeze', 'Inhale Center', 'Exhale Other Side'],
    computePose: (p) => {
      const angle = lerp(-0.58, 0.58, p);
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const lSh = { x: 160 - 20 * cosA, y: 94 - 2 * sinA };
      const rSh = { x: 160 + 20 * cosA, y: 94 + 2 * sinA };
      const lEl = { x: lSh.x - 24 * cosA, y: 100 - 3 * sinA };
      const lHd = { x: lEl.x - 10 * cosA, y: 88 - 2 * sinA };
      const rEl = { x: rSh.x + 24 * cosA, y: 100 + 3 * sinA };
      const rHd = { x: rEl.x + 10 * cosA, y: 88 + 2 * sinA };
      return {
        ...STANDING_BASE,
        head: { x: 160 + sinA * 6, y: 62 },
        clavicleStart: lSh,
        clavicleEnd: rSh,
        leftArm: { shoulder: lSh, elbow: lEl, hand: lHd, dumbbellAngleDeg: 0 },
        rightArm: { shoulder: rSh, elbow: rEl, hand: rHd, dumbbellAngleDeg: 0 },
        motionGuidePath: 'M 106 88 Q 160 76 214 88',
      };
    },
  },

  'overhead-reach': {
    id: 'overhead-reach',
    label: 'Warm-Up: Bodyweight Overhead Reaches',
    view: 'front',
    cues: ['Sweep Arms Wide', 'Reach Tall Overhead', 'Lower With Control', 'Keep Ribs Stacked'],
    breathCues: ['Inhale Sweep Up', 'Inhale Reach Tall', 'Exhale Lower', 'Exhale Relax'],
    computePose: (p) => {
      const theta = lerp(0.18, 2.94, p);
      const lSh = { x: 140, y: 94 };
      const rSh = { x: 180, y: 94 };
      const lEl = { x: lSh.x - Math.sin(theta) * 30, y: lSh.y + Math.cos(theta) * 30 };
      const lHd = { x: lEl.x - Math.sin(theta) * 28, y: lEl.y + Math.cos(theta) * 28 };
      const rEl = { x: rSh.x + Math.sin(theta) * 30, y: rSh.y + Math.cos(theta) * 30 };
      const rHd = { x: rEl.x + Math.sin(theta) * 28, y: rEl.y + Math.cos(theta) * 28 };
      return {
        ...STANDING_BASE,
        leftArm: { shoulder: lSh, elbow: lEl, hand: lHd, dumbbellAngleDeg: 0 },
        rightArm: { shoulder: rSh, elbow: rEl, hand: rHd, dumbbellAngleDeg: 0 },
        motionGuidePath: 'M 129 151 Q 78 94 128 37 M 191 151 Q 242 94 192 37',
      };
    },
  },

  'cross-body-stretch': {
    id: 'cross-body-stretch',
    label: 'Cool-Down: Cross-Body Shoulder Stretch',
    view: 'front',
    cues: ['Draw Arm Across', 'Relax Shoulder Down', 'Breathe Slowly', 'Switch Sides Smoothly'],
    breathCues: ['Inhale Tall', 'Exhale Deepen', 'Inhale Soften', 'Exhale Release'],
    computePose: (p) => {
      const rHandX = lerp(148, 128, p);
      return {
        ...STANDING_BASE,
        leftArm: {
          shoulder: { x: 140, y: 94 },
          elbow: { x: 132, y: 120 },
          hand: { x: lerp(152, 144, p), y: 102 },
          dumbbellAngleDeg: 0,
        },
        rightArm: {
          shoulder: { x: 180, y: 94 },
          elbow: { x: lerp(164, 152, p), y: 98 },
          hand: { x: rHandX, y: 96 },
          dumbbellAngleDeg: 0,
        },
        motionGuidePath: 'M 148 96 L 128 96',
      };
    },
  },

  'chest-opener': {
    id: 'chest-opener',
    label: 'Cool-Down: Chest Opener Breathing',
    view: 'front',
    cues: ['Clasp Hands Behind', 'Broaden Collarbones', 'Deep Belly Breath', 'Soften Neck'],
    breathCues: ['Inhale Open Chest', 'Inhale Expand', 'Exhale Melt Tension', 'Exhale Soften'],
    computePose: (p) => {
      const liftY = lerp(148, 134, p);
      const spreadX = lerp(24, 28, p);
      return {
        ...STANDING_BASE,
        leftArm: {
          shoulder: { x: 140, y: 94 },
          elbow: { x: 160 - spreadX, y: lerp(124, 118, p) },
          hand: { x: 154, y: liftY },
          dumbbellAngleDeg: 0,
        },
        rightArm: {
          shoulder: { x: 180, y: 94 },
          elbow: { x: 160 + spreadX, y: lerp(124, 118, p) },
          hand: { x: 166, y: liftY },
          dumbbellAngleDeg: 0,
        },
        motionGuidePath: 'M 154 148 L 154 134 M 166 148 L 166 134',
      };
    },
  },
};
