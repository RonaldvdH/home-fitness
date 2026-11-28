/**
 * Pure 2D SVG pose definitions for Phase 5 Pilates animations.
 * Uses constant-length limb arcs and 2D IK to prevent anatomical stretching.
 * Zero DOM or Preact dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp, type AnimationDefinition, type Point2D } from './math';

function solve2DIK(
  root: Point2D,
  target: Point2D,
  len1: number,
  len2: number,
  bendSign: 1 | -1,
): { mid: Point2D; end: Point2D } {
  const dx = target.x - root.x;
  const dy = target.y - root.y;
  const rawD = Math.hypot(dx, dy);
  const d = Math.max(Math.abs(len1 - len2) + 1, Math.min(len1 + len2 - 0.5, rawD));
  const ux = rawD > 1e-4 ? dx / rawD : 1;
  const uy = rawD > 1e-4 ? dy / rawD : 0;
  const cosA = Math.max(-1, Math.min(1, (len1 * len1 + d * d - len2 * len2) / (2 * len1 * d)));
  const along = len1 * cosA;
  const perp = Math.sqrt(Math.max(0, len1 * len1 - along * along)) * bendSign;
  return {
    mid: {
      x: root.x + ux * along - uy * perp,
      y: root.y + uy * along + ux * perp,
    },
    end: { x: root.x + ux * d, y: root.y + uy * d },
  };
}

function legFromAngles(
  hip: Point2D,
  thighAngle: number,
  shinAngle: number,
  thighLen = 50,
  shinLen = 46,
): [Point2D, Point2D, Point2D] {
  const knee = {
    x: hip.x + Math.cos(thighAngle) * thighLen,
    y: hip.y + Math.sin(thighAngle) * thighLen,
  };
  const ankle = {
    x: knee.x + Math.cos(shinAngle) * shinLen,
    y: knee.y + Math.sin(shinAngle) * shinLen,
  };
  return [hip, knee, ankle];
}

export const PILATES_ANIMATIONS: Partial<Record<AnimationId, AnimationDefinition>> = {
  'roller-core-march': {
    id: 'roller-core-march',
    label: 'Foam Roller Core March (Pilates)',
    view: 'floor',
    cues: ['Float Knee to Tabletop', 'Balance on Roller', 'Lower Foot Softly', 'Brace Deep Core'],
    breathCues: ['Exhale Float', 'Exhale Balance', 'Inhale Lower', 'Inhale Center'],
    computePose: (p) => {
      const hip = { x: 164, y: 214 };
      const rLeg = legFromAngles(hip, lerp(-0.52, -1.52, p), lerp(0.96, -0.05, p), 46, 44);
      const lLeg = legFromAngles(hip, lerp(-1.52, -0.52, p), lerp(-0.05, 0.96, p), 46, 44);
      return {
        floorY: 236,
        head: { x: 80, y: 208 },
        torsoHip: hip,
        torsoShoulder: { x: 106, y: 212 },
        clavicleStart: { x: 104, y: 212 },
        clavicleEnd: { x: 112, y: 214 },
        legLeft: lLeg,
        legRight: rLeg,
        footLeft: [lLeg[2], { x: lLeg[2].x + 10, y: lLeg[2].y - 3 }],
        footRight: [rLeg[2], { x: rLeg[2].x + 10, y: rLeg[2].y - 3 }],
        leftArm: null,
        rightArm: {
          shoulder: { x: 108, y: 214 },
          elbow: { x: 136, y: 224 },
          hand: { x: 164, y: 234 },
          dumbbellAngleDeg: 0,
        },
        motionGuidePath: 'M 90 226 L 178 226 M 204 190 Q 178 168 164 168',
      };
    },
  },

  'pilates-hundred': {
    id: 'pilates-hundred',
    label: 'The Hundred (Pilates Mat)',
    view: 'floor',
    cues: ['Pump Arms Crisp', 'Hold Scoop', 'Steady Rhythm', 'Imprint Spine'],
    breathCues: ['Inhale 5 Beats', 'Inhale Full', 'Exhale 5 Beats', 'Exhale Deep'],
    computePose: (p) => {
      const pumpAngle = lerp(0.16, 0.38, p);
      const sh = { x: 108, y: 194 };
      const elbow = { x: sh.x + Math.cos(pumpAngle) * 38, y: sh.y + Math.sin(pumpAngle) * 38 };
      const hand = {
        x: elbow.x + Math.cos(pumpAngle) * 36,
        y: elbow.y + Math.sin(pumpAngle) * 36,
      };
      return {
        floorY: 236,
        head: { x: 84, y: 174 },
        torsoHip: { x: 162, y: 224 },
        torsoShoulder: { x: 106, y: 192 },
        clavicleStart: { x: 104, y: 192 },
        clavicleEnd: { x: 112, y: 194 },
        legLeft: [
          { x: 162, y: 224 },
          { x: 204, y: 186 },
          { x: 244, y: 150 },
        ],
        legRight: [
          { x: 162, y: 224 },
          { x: 208, y: 190 },
          { x: 248, y: 156 },
        ],
        footLeft: [
          { x: 244, y: 150 },
          { x: 254, y: 144 },
        ],
        footRight: [
          { x: 248, y: 156 },
          { x: 258, y: 150 },
        ],
        leftArm: null,
        rightArm: { shoulder: sh, elbow, hand, dumbbellAngleDeg: 0 },
        motionGuidePath: 'M 181 206 L 177 222',
      };
    },
  },

  'single-leg-stretch': {
    id: 'single-leg-stretch',
    label: 'Single-Leg Stretch (Pilates)',
    view: 'floor',
    cues: ['Switch & Extend', 'Hug Knee In', 'Glide Smoothly', 'Brace Core'],
    breathCues: ['Exhale Switch', 'Exhale Scoop', 'Inhale Glide', 'Inhale Prepare'],
    computePose: (p) => {
      const hip = { x: 162, y: 224 };
      const legRight = legFromAngles(hip, lerp(-2.12, -0.52, p), lerp(0.58, -0.48, p), 50, 46);
      const legLeft = legFromAngles(hip, lerp(-0.52, -2.12, p), lerp(-0.48, 0.58, p), 50, 46);
      const tuckedKnee = p < 0.5 ? legRight[1] : legLeft[1];
      const sh = { x: 108, y: 194 };
      const { mid: elbow, end: hand } = solve2DIK(
        sh,
        { x: lerp(136, tuckedKnee.x + 8, 0.7), y: lerp(180, tuckedKnee.y + 4, 0.7) },
        28,
        26,
        1,
      );

      return {
        floorY: 236,
        head: { x: 84, y: 174 },
        torsoHip: hip,
        torsoShoulder: { x: 106, y: 192 },
        clavicleStart: { x: 104, y: 192 },
        clavicleEnd: { x: 112, y: 194 },
        legLeft,
        legRight,
        footLeft: [legLeft[2], { x: legLeft[2].x + 10, y: legLeft[2].y - 4 }],
        footRight: [legRight[2], { x: legRight[2].x + 10, y: legRight[2].y - 4 }],
        leftArm: null,
        rightArm: { shoulder: sh, elbow, hand, dumbbellAngleDeg: 0 },
        motionGuidePath: 'M 176 206 Q 214 186 246 178',
      };
    },
  },

  'swan-prep': {
    id: 'swan-prep',
    label: 'Swan Prep (Prone Extension)',
    view: 'floor',
    cues: ['Lengthen & Lift', 'Open Collarbones', 'Lower Smoothly', 'Anchor Pelvis'],
    breathCues: ['Inhale Lift', 'Inhale Lengthen', 'Exhale Lower', 'Exhale Soften'],
    computePose: (p) => {
      const hip = { x: 148, y: 228 };
      const angle = lerp(-0.07, -0.78, p);
      const sh = { x: hip.x + Math.cos(angle) * 58, y: hip.y + Math.sin(angle) * 58 };
      const head = {
        x: sh.x + Math.cos(angle - 0.14) * 26,
        y: sh.y + Math.sin(angle - 0.14) * 26,
      };
      const handTarget = { x: 202, y: 234 };
      const { mid: elbow, end: hand } = solve2DIK(sh, handTarget, 30, 28, 1);

      return {
        floorY: 236,
        head,
        torsoHip: hip,
        torsoShoulder: sh,
        clavicleStart: { x: sh.x - 4, y: sh.y },
        clavicleEnd: { x: sh.x + 4, y: sh.y },
        legLeft: [hip, { x: 106, y: 230 }, { x: 64, y: 232 }],
        legRight: [hip, { x: 106, y: 230 }, { x: 64, y: 232 }],
        footLeft: null,
        footRight: [
          { x: 64, y: 232 },
          { x: 54, y: 226 },
        ],
        leftArm: null,
        rightArm: { shoulder: sh, elbow, hand, dumbbellAngleDeg: 0 },
        motionGuidePath: 'M 206 224 Q 204 200 189 187',
      };
    },
  },

  'side-leg-lift': {
    id: 'side-leg-lift',
    label: 'Side-Lying Leg Lift (Pilates)',
    view: 'floor',
    cues: ['Reach & Lift', 'Hold Glute Medius', 'Lower With Control', 'Stack Hips'],
    breathCues: ['Exhale Lift', 'Exhale Hold', 'Inhale Lower', 'Inhale Align'],
    computePose: (p) => {
      const hip = { x: 156, y: 224 };
      const liftAngle = lerp(0.04, -0.64, p);
      const topLeg = legFromAngles(hip, liftAngle, liftAngle, 50, 48);
      return {
        floorY: 236,
        head: { x: 74, y: 214 },
        torsoHip: { x: 156, y: 226 },
        torsoShoulder: { x: 102, y: 220 },
        clavicleStart: { x: 100, y: 220 },
        clavicleEnd: { x: 106, y: 220 },
        legLeft: [
          { x: 156, y: 228 },
          { x: 206, y: 230 },
          { x: 254, y: 232 },
        ],
        legRight: topLeg,
        footLeft: [
          { x: 254, y: 232 },
          { x: 260, y: 222 },
        ],
        footRight: [topLeg[2], { x: topLeg[2].x + 6, y: topLeg[2].y - 10 }],
        leftArm: null,
        rightArm: {
          shoulder: { x: 102, y: 220 },
          elbow: { x: 122, y: 208 },
          hand: { x: 138, y: 232 },
          dumbbellAngleDeg: 0,
        },
        motionGuidePath: 'M 254 228 Q 256 190 234 165',
      };
    },
  },

  'spine-twist': {
    id: 'spine-twist',
    label: 'Seated Spine Twist (Pilates)',
    view: 'front',
    cues: ['Grow Tall & Rotate', 'Pulse Thoracic', 'Return to Center', 'Anchor Sit Bones'],
    breathCues: ['Exhale Twist', 'Exhale Lengthen', 'Inhale Center', 'Inhale Grow Tall'],
    computePose: (p) => {
      const angle = lerp(-0.56, 0.56, p);
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const lSh = { x: 160 - 20 * cosA, y: 148 - 2 * sinA };
      const rSh = { x: 160 + 20 * cosA, y: 148 + 2 * sinA };
      const lEl = { x: lSh.x - 28 * cosA, y: lSh.y - 3 * sinA };
      const lHd = { x: lEl.x - 28 * cosA, y: lEl.y - 3 * sinA };
      const rEl = { x: rSh.x + 28 * cosA, y: rSh.y + 3 * sinA };
      const rHd = { x: rEl.x + 28 * cosA, y: rEl.y + 3 * sinA };
      return {
        floorY: 236,
        head: { x: 160 + sinA * 5, y: 114 },
        torsoHip: { x: 160, y: 224 },
        torsoShoulder: { x: 160, y: 148 },
        clavicleStart: lSh,
        clavicleEnd: rSh,
        legLeft: [
          { x: 152, y: 224 },
          { x: 126, y: 230 },
          { x: 104, y: 232 },
        ],
        legRight: [
          { x: 168, y: 224 },
          { x: 194, y: 230 },
          { x: 216, y: 232 },
        ],
        footLeft: [
          { x: 104, y: 232 },
          { x: 96, y: 224 },
        ],
        footRight: [
          { x: 216, y: 232 },
          { x: 224, y: 224 },
        ],
        leftArm: { shoulder: lSh, elbow: lEl, hand: lHd, dumbbellAngleDeg: 0 },
        rightArm: { shoulder: rSh, elbow: rEl, hand: rHd, dumbbellAngleDeg: 0 },
        motionGuidePath: 'M 84 150 Q 160 132 236 150',
      };
    },
  },

  'clam-shell': {
    id: 'clam-shell',
    label: 'Banded Clam Shells (Pilates)',
    view: 'floor',
    cues: ['Open Top Knee', 'Pause Against Band', 'Lower Slowly', 'Keep Heels Together'],
    breathCues: ['Exhale Open', 'Exhale Squeeze', 'Inhale Close', 'Inhale Stack Hips'],
    computePose: (p) => {
      const topKneeX = lerp(196, 184, p);
      const topKneeY = lerp(204, 184, p);
      return {
        floorY: 236,
        head: { x: 76, y: 214 },
        torsoHip: { x: 144, y: 222 },
        torsoShoulder: { x: 98, y: 218 },
        clavicleStart: { x: 96, y: 218 },
        clavicleEnd: { x: 102, y: 218 },
        legLeft: [
          { x: 144, y: 224 },
          { x: 196, y: 212 },
          { x: 176, y: 234 },
        ],
        legRight: [
          { x: 144, y: 220 },
          { x: topKneeX, y: topKneeY },
          { x: 176, y: 232 },
        ],
        footLeft: [
          { x: 176, y: 234 },
          { x: 168, y: 234 },
        ],
        footRight: [
          { x: 176, y: 232 },
          { x: 168, y: 232 },
        ],
        leftArm: null,
        rightArm: {
          shoulder: { x: 98, y: 218 },
          elbow: { x: 118, y: 206 },
          hand: { x: 134, y: 232 },
          dumbbellAngleDeg: 0,
        },
        motionGuidePath: 'M 196 204 Q 198 192 184 184',
      };
    },
  },

  swimming: {
    id: 'swimming',
    label: 'Pilates Swimming (Prone Flutter)',
    view: 'floor',
    cues: ['Lift Opposite Limbs', 'Flutter Smoothly', 'Switch Sides', 'Lengthen Spine'],
    breathCues: ['Inhale 4 Beats', 'Inhale Long', 'Exhale 4 Beats', 'Exhale Steady'],
    computePose: (p) => {
      const hip = { x: 146, y: 226 };
      const rLeg = legFromAngles(hip, lerp(3.42, 3.14, p), lerp(3.44, 3.14, p), 44, 42);
      const lLeg = legFromAngles(hip, lerp(3.14, 3.42, p), lerp(3.14, 3.44, p), 44, 42);
      const lArmAngle = lerp(-0.34, 0.04, p);
      const rArmAngle = lerp(0.04, -0.34, p);
      const lSh = { x: 192, y: 216 };
      const rSh = { x: 196, y: 216 };
      const lEl = { x: lSh.x + Math.cos(lArmAngle) * 34, y: lSh.y + Math.sin(lArmAngle) * 34 };
      const lHd = { x: lEl.x + Math.cos(lArmAngle) * 32, y: lEl.y + Math.sin(lArmAngle) * 32 };
      const rEl = { x: rSh.x + Math.cos(rArmAngle) * 34, y: rSh.y + Math.sin(rArmAngle) * 34 };
      const rHd = { x: rEl.x + Math.cos(rArmAngle) * 32, y: rEl.y + Math.sin(rArmAngle) * 32 };
      return {
        floorY: 236,
        head: { x: 216, y: 208 },
        torsoHip: hip,
        torsoShoulder: { x: 194, y: 216 },
        clavicleStart: { x: 190, y: 216 },
        clavicleEnd: { x: 198, y: 216 },
        legLeft: lLeg,
        legRight: rLeg,
        footLeft: [lLeg[2], { x: lLeg[2].x - 10, y: lLeg[2].y - 2 }],
        footRight: [rLeg[2], { x: rLeg[2].x - 10, y: rLeg[2].y - 2 }],
        leftArm: { shoulder: lSh, elbow: lEl, hand: lHd, dumbbellAngleDeg: 0 },
        rightArm: { shoulder: rSh, elbow: rEl, hand: rHd, dumbbellAngleDeg: 0 },
        motionGuidePath: 'M 260 218 L 258 194 M 60 226 L 62 202',
      };
    },
  },
};
