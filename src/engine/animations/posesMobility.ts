/**
 * Pure 2D SVG pose definitions for Phase 5 Mobility & Recovery animations.
 * Uses constant-length rotational arcs so reaching limbs never collapse or stretch.
 * Zero DOM or Preact dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp, type AnimationDefinition } from './math';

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
};
