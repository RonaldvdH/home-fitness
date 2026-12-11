/**
 * Pure 3D pose definitions for Phase 5 Pilates & Mobility animations.
 * All poses use `buildAnatomicalFrame` to guarantee right-handed torso/pelvis/head
 * alignment, exact bone lengths, floor grounding, and zero knee hyperextension.
 * Zero DOM, WebGL, or Three.js dependencies.
 */

import type { AnimationId } from '../../domain/schema';
import { lerp } from '../math';
import { add3, buildAnatomicalFrame, lerp3, makeArm, makeLeg, scale3, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

function buildSupinePilatesCurlFrame() {
  const curlAngle = 0.36;
  const neckAngle = 0.68;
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
  return buildAnatomicalFrame({
    pelvis,
    chest,
    head,
    pelvisForward: v3(Math.sin(curlAngle), Math.cos(curlAngle), 0),
    // Gaze softly toward navel / toes rather than straight at ceiling.
    headForward: v3(0.72, 0.69, 0),
  });
}

function buildSideLyingFrame() {
  // True side-lying on the right side (facing +Z camera, head at -X, feet at +X):
  // right shoulder & right hip rest on the mat; left shoulder & left hip stack vertically above.
  const pelvis = v3(0.02, 0.175, 0);
  const chest = v3(-0.435, 0.24, 0);
  const head = v3(-0.64, 0.27, 0);
  const f = buildAnatomicalFrame({
    pelvis,
    chest,
    head,
    pelvisForward: v3(0, 0, 1),
    headForward: v3(0, 0, 1),
  });
  return {
    ...f,
    // Top (left) hand rests lightly on mat in front of chest; bottom (right) arm cradles head on mat.
    leftArm: makeArm(f.lShoulder, v3(-0.24, RIG_DIMENSIONS.handFloorY, 0.22), v3(0.1, 0.7, 0.7)),
    rightArm: makeArm(f.rShoulder, v3(-0.66, 0.16, 0.02), v3(-0.75, 0.25, 0.6)),
  };
}

export const PILATES_MOBILITY_3D_ANIMATIONS: Partial<Record<AnimationId, Animation3DDefinition>> = {
  'roller-core-march': {
    id: 'roller-core-march',
    cameraPreset: 'floor-three-quarter',
    computePose: (p) => {
      const rollerR = RIG_DIMENSIONS.rollerRadius;
      const bodyBaseY = rollerR * 2 + 0.065;
      const pelvis = v3(0.03, bodyBaseY, 0);
      const chest = v3(pelvis.x - RIG_DIMENSIONS.torsoLength, bodyBaseY + 0.005, 0);
      const head = v3(chest.x - RIG_DIMENSIONS.neckHeadOffset, bodyBaseY + 0.015, 0);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 1, 0),
        headForward: v3(0.15, 0.99, 0),
      });

      // Alternating knee march to 90° tabletop while opposite foot stays lightly planted on mat.
      const lAnkle = lerp3(v3(0.5, RIG_DIMENSIONS.footSoleY, -0.14), v3(0.42, 0.52, -0.13), p);
      const rAnkle = lerp3(v3(0.42, 0.52, 0.13), v3(0.5, RIG_DIMENSIONS.footSoleY, 0.14), p);

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(-0.04, RIG_DIMENSIONS.handFloorY, -0.3), v3(0.1, 0.2, -1)),
        rightArm: makeArm(f.rShoulder, v3(-0.04, RIG_DIMENSIONS.handFloorY, 0.3), v3(0.1, 0.2, 1)),
        leftLeg: makeLeg(f.lHip, lAnkle, v3(-0.15, 1, 0), v3(0.95, 0.25, 0)),
        rightLeg: makeLeg(f.rHip, rAnkle, v3(-0.15, 1, 0), v3(0.95, 0.25, 0)),
        cameraPreset: 'floor-three-quarter',
        prop: {
          kind: 'foam-roller',
          position: v3(-0.2, rollerR, 0),
          axis: 'x',
          rollAngle: 0,
        },
      };
    },
  },

  'pilates-hundred': {
    id: 'pilates-hundred',
    cameraPreset: 'floor-low',
    computePose: (p) => {
      const f = buildSupinePilatesCurlFrame();
      const pumpY = lerp(0.14, 0.28, p);
      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(0.13, pumpY, -0.22), v3(0, -1, -0.25)),
        rightArm: makeArm(f.rShoulder, v3(0.13, pumpY, 0.22), v3(0, -1, 0.25)),
        leftLeg: makeLeg(f.lHip, v3(0.65, 0.62, -0.09), v3(-0.6, 0.8, 0), v3(0.76, 0.65, 0)),
        rightLeg: makeLeg(f.rHip, v3(0.65, 0.62, 0.09), v3(-0.6, 0.8, 0), v3(0.76, 0.65, 0)),
        cameraPreset: 'floor-low',
        prop: { kind: 'none' },
      };
    },
  },

  'single-leg-stretch': {
    id: 'single-leg-stretch',
    cameraPreset: 'floor-low',
    computePose: (p) => {
      const f = buildSupinePilatesCurlFrame();
      const lAnkle = v3(lerp(0.18, 0.76, p), lerp(0.34, 0.45, p), -0.11);
      const rAnkle = v3(lerp(0.76, 0.18, p), lerp(0.45, 0.34, p), 0.11);
      const leftLeg = makeLeg(f.lHip, lAnkle, v3(-0.5, 0.86, 0), v3(0.95, 0.3, 0));
      const rightLeg = makeLeg(f.rHip, rAnkle, v3(-0.5, 0.86, 0), v3(0.95, 0.3, 0));

      // Both hands glide cleanly outside/above the tucked knee/shin without slicing through the thigh.
      const lHugOuter = add3(lerp3(leftLeg.knee, leftLeg.ankle, 0.35), v3(0, 0.09, -0.09));
      const lHugInner = add3(lerp3(leftLeg.knee, leftLeg.ankle, 0.12), v3(0, 0.11, 0.08));
      const rHugInner = add3(lerp3(rightLeg.knee, rightLeg.ankle, 0.12), v3(0, 0.11, -0.08));
      const rHugOuter = add3(lerp3(rightLeg.knee, rightLeg.ankle, 0.35), v3(0, 0.09, 0.09));
      const switchArc = v3(0, Math.sin(p * Math.PI) * 0.1, 0);

      const lHand = add3(lerp3(lHugOuter, rHugInner, p), switchArc);
      const rHand = add3(lerp3(lHugInner, rHugOuter, p), switchArc);

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, lHand, v3(-0.2, -0.4, -0.9)),
        rightArm: makeArm(f.rShoulder, rHand, v3(-0.2, -0.4, 0.9)),
        leftLeg,
        rightLeg,
        cameraPreset: 'floor-low',
        prop: { kind: 'none' },
      };
    },
  },

  'swan-prep': {
    id: 'swan-prep',
    cameraPreset: 'floor-low',
    computePose: (p) => {
      const extAngle = lerp(0.05, 0.56, p);
      const neckAngle = extAngle + lerp(0.05, 0.18, p);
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
          v3(0.35, RIG_DIMENSIONS.handFloorY, -0.23),
          v3(-0.85, 0.45, -0.25),
        ),
        rightArm: makeArm(
          f.rShoulder,
          v3(0.35, RIG_DIMENSIONS.handFloorY, 0.23),
          v3(-0.85, 0.45, 0.25),
        ),
        // Prone legs rest long and straight on mat with kneecaps facing down (-Y).
        leftLeg: makeLeg(f.lHip, v3(-0.848, 0.055, -0.11), v3(0, -1, 0), v3(-1, -0.1, 0)),
        rightLeg: makeLeg(f.rHip, v3(-0.848, 0.055, 0.11), v3(0, -1, 0), v3(-1, -0.1, 0)),
        cameraPreset: 'floor-low',
        prop: { kind: 'none' },
      };
    },
  },

  'side-leg-lift': {
    id: 'side-leg-lift',
    cameraPreset: 'floor-three-quarter',
    computePose: (p) => {
      const f = buildSideLyingFrame();
      const legReach = 0.805;
      const liftAngle = lerp(-0.04, 0.62, p);
      const topAnkle = v3(
        f.lHip.x + Math.cos(liftAngle) * legReach,
        f.lHip.y + Math.sin(liftAngle) * legReach,
        0.02,
      );
      return {
        ...f,
        // Top (left) leg abducts smoothly straight up in coronal plane; bottom (right) leg grounds on mat.
        leftLeg: makeLeg(f.lHip, topAnkle, v3(0, 0, 1), v3(0.05, 0, 1)),
        rightLeg: makeLeg(f.rHip, v3(0.81, 0.055, 0.02), v3(0, 0, 1), v3(0.1, 0, 1)),
        cameraPreset: 'floor-three-quarter',
        prop: { kind: 'none' },
      };
    },
  },

  'spine-twist': {
    id: 'spine-twist',
    cameraPreset: 'floor-three-quarter',
    computePose: (p) => {
      const angle = lerp(-0.62, 0.62, p);
      const pelvis = v3(0, 0.09, -0.1);
      const chest = v3(0, pelvis.y + RIG_DIMENSIONS.torsoLength, -0.1);
      const head = v3(0, chest.y + RIG_DIMENSIONS.neckHeadOffset, -0.1);
      const chestFwd = v3(Math.sin(angle), 0, Math.cos(angle));
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 0, 1),
        chestForward: chestFwd,
        headForward: chestFwd,
      });

      const shLeft = v3(Math.cos(angle), 0, -Math.sin(angle));
      const lHand = add3(f.lShoulder, add3(scale3(shLeft, 0.525), v3(0, 0.08, 0)));
      const rHand = add3(f.rShoulder, add3(scale3(shLeft, -0.525), v3(0, 0.08, 0)));
      const elbowPole = v3(-Math.sin(angle) * 0.96, -0.08, -Math.cos(angle) * 0.96);

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, lHand, elbowPole),
        rightArm: makeArm(f.rShoulder, rHand, elbowPole),
        leftLeg: makeLeg(f.lHip, v3(0.14, 0.055, 0.71), v3(0, 1, 0), v3(0, 0.96, 0.28)),
        rightLeg: makeLeg(f.rHip, v3(-0.14, 0.055, 0.71), v3(0, 1, 0), v3(0, 0.96, 0.28)),
        cameraPreset: 'floor-three-quarter',
        matAxis: 'z',
        prop: { kind: 'none' },
      };
    },
  },

  'clam-shell': {
    id: 'clam-shell',
    cameraPreset: 'floor-three-quarter',
    computePose: (p) => {
      const f = buildSideLyingFrame();
      const openAngle = lerp(0.08, 1.05, p);
      const topKneePole = v3(0.14, Math.sin(openAngle), Math.cos(openAngle));
      return {
        ...f,
        // Heels stay stacked together behind knees; top (left) knee opens upward against the knee band.
        leftLeg: makeLeg(
          f.lHip,
          v3(0.34, 0.305, -0.04),
          topKneePole,
          v3(0.2, Math.sin(openAngle), Math.cos(openAngle)),
        ),
        rightLeg: makeLeg(f.rHip, v3(0.32, 0.06, -0.04), v3(0.15, -0.05, 1), v3(0.2, 0, 1)),
        cameraPreset: 'floor-three-quarter',
        prop: { kind: 'band', mode: 'knees' },
      };
    },
  },

  swimming: {
    id: 'swimming',
    cameraPreset: 'floor-low',
    computePose: (p) => {
      const pelvis = v3(-0.04, 0.085, 0);
      const chest = v3(0.415, 0.145, 0);
      const head = v3(0.62, 0.19, 0);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, -1, 0),
        chestForward: v3(0.13, -0.99, 0),
        headForward: v3(0.32, -0.95, 0),
      });
      const lHandY = lerp(0.11, 0.3, p);
      const rHandY = lerp(0.3, 0.11, p);
      const lAnkleY = lerp(0.27, 0.08, p);
      const rAnkleY = lerp(0.08, 0.27, p);
      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(0.92, lHandY, -0.17), v3(0, -0.45, -0.89)),
        rightArm: makeArm(f.rShoulder, v3(0.92, rHandY, 0.17), v3(0, -0.45, 0.89)),
        // Prone legs extend straight back with kneecaps facing mat (-Y), zero backward bend.
        leftLeg: makeLeg(f.lHip, v3(-0.835, lAnkleY, -0.11), v3(0, -1, 0), v3(-0.98, -0.18, 0)),
        rightLeg: makeLeg(f.rHip, v3(-0.835, rAnkleY, 0.11), v3(0, -1, 0), v3(-0.98, -0.18, 0)),
        cameraPreset: 'floor-low',
        prop: { kind: 'none' },
      };
    },
  },

  'cat-cow': {
    id: 'cat-cow',
    cameraPreset: 'floor-low',
    computePose: (p) => {
      // p = 0 (Cow: belly softens down, gaze lifts gently forward); p = 1 (Cat: spine rounds up, chin tucks).
      // Keep pelvis & chest within arm reach so both palms stay solidly planted on the mat across the full cycle.
      const pelvis = v3(lerp(-0.26, -0.24, p), lerp(0.405, 0.412, p), 0);
      const chestAngle = lerp(-0.14, -0.02, p);
      const chest = v3(
        pelvis.x + Math.cos(chestAngle) * RIG_DIMENSIONS.torsoLength,
        pelvis.y + Math.sin(chestAngle) * RIG_DIMENSIONS.torsoLength,
        0,
      );
      const neckAngle = lerp(0.55, -0.82, p);
      const head = v3(
        chest.x + Math.cos(neckAngle) * RIG_DIMENSIONS.neckHeadOffset,
        chest.y + Math.sin(neckAngle) * RIG_DIMENSIONS.neckHeadOffset,
        0,
      );
      const headFwd = lerp3(v3(0.88, -0.47, 0), v3(-0.55, -0.84, 0), p);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, -1, 0),
        chestForward: v3(Math.sin(chestAngle), -Math.cos(chestAngle), 0),
        headForward: headFwd,
      });

      return {
        ...f,
        // Wrists and knees remain solidly planted on the mat across both Cow and Cat phases.
        leftArm: makeArm(
          f.lShoulder,
          v3(0.22, RIG_DIMENSIONS.handFloorY, -0.17),
          v3(-0.8, 0.1, -0.55),
        ),
        rightArm: makeArm(
          f.rShoulder,
          v3(0.22, RIG_DIMENSIONS.handFloorY, 0.17),
          v3(-0.8, 0.1, 0.55),
        ),
        leftLeg: makeLeg(f.lHip, v3(-0.7, 0.055, -0.13), v3(0.85, -0.52, 0), v3(-1, 0, 0)),
        rightLeg: makeLeg(f.rHip, v3(-0.7, 0.055, 0.13), v3(0.85, -0.52, 0), v3(-1, 0, 0)),
        cameraPreset: 'floor-low',
        prop: { kind: 'none' },
      };
    },
  },

  'worlds-greatest-stretch': {
    id: 'worlds-greatest-stretch',
    cameraPreset: 'floor-three-quarter',
    computePose: (p) => {
      const pelvis = v3(-0.08, 0.29, -0.02);
      const torsoAngle = lerp(0.14, 0.24, p);
      const chest = v3(
        pelvis.x + Math.cos(torsoAngle) * RIG_DIMENSIONS.torsoLength,
        pelvis.y + Math.sin(torsoAngle) * RIG_DIMENSIONS.torsoLength,
        -0.02,
      );
      const head = v3(
        chest.x + Math.cos(torsoAngle) * RIG_DIMENSIONS.neckHeadOffset,
        chest.y + Math.sin(torsoAngle) * RIG_DIMENSIONS.neckHeadOffset,
        -0.02,
      );

      // True thoracic rotation around the spine axis: hips stay square while chest opens 60° toward camera (+Z).
      const pelvisFwd = v3(Math.sin(torsoAngle), -Math.cos(torsoAngle), 0);
      const twist = lerp(0, 1.05, p);
      const chestFwd = add3(scale3(pelvisFwd, Math.cos(twist)), v3(0, 0, Math.sin(twist)));
      const headFwd = add3(scale3(chestFwd, 0.85), v3(0, lerp(0, 0.45, p), lerp(0, 0.25, p)));

      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: pelvisFwd,
        chestForward: chestFwd,
        headForward: headFwd,
      });

      // Sweep reaching arm along a smooth outward thoracic arc from instep to skyward reach.
      const sweepAngle = lerp(-1.25, 1.48, p);
      const reachHand = v3(
        f.rShoulder.x + lerp(0.02, -0.04, p),
        Math.max(0.16, f.rShoulder.y + Math.sin(sweepAngle) * 0.48),
        f.rShoulder.z + Math.cos(sweepAngle) * 0.46,
      );
      return {
        ...f,
        leftArm: makeArm(
          f.lShoulder,
          v3(0.3, RIG_DIMENSIONS.handFloorY, -0.16),
          v3(-0.4, 0.2, -0.85),
        ),
        rightArm: makeArm(f.rShoulder, reachHand, v3(-0.92, -0.25, -0.25)),
        // Back (left) leg stays long and active; front (right) foot steps wide outside the torso/hand line.
        leftLeg: makeLeg(f.lHip, v3(-0.82, 0.06, -0.14), v3(0.3, -0.95, 0), v3(0.2, -0.98, 0)),
        rightLeg: makeLeg(
          f.rHip,
          v3(0.34, RIG_DIMENSIONS.footSoleY, 0.27),
          v3(0.62, 0.72, 0.32),
          v3(0.96, -0.15, 0.2),
        ),
        cameraPreset: 'floor-three-quarter',
        prop: { kind: 'none' },
      };
    },
  },

  'childs-pose': {
    id: 'childs-pose',
    cameraPreset: 'floor-low',
    computePose: (p) => {
      const breathLift = lerp(0, 0.055, p);
      // Exact horizontal-shin kneeling triangle: knees, shins, flat feet, forehead, and palms all rest flush on y = 0.
      const pelvis = v3(-0.3, 0.255, 0);
      const chest = v3(pelvis.x + 0.458, 0.26 + breathLift, 0);
      const head = v3(chest.x + 0.195, 0.225 + breathLift * 0.45, 0);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, -1, 0),
        chestForward: v3(0.01, -1, 0),
        headForward: v3(-0.18, -0.98, 0),
      });

      return {
        ...f,
        // Arms reach long on the mat within real avatar arm reach; knees, shins, and tops of feet rest flat on y = 0.
        leftArm: makeArm(
          f.lShoulder,
          v3(lerp(0.42, 0.45, p), RIG_DIMENSIONS.handFloorY, -0.18),
          v3(0, -0.25, -0.97),
        ),
        rightArm: makeArm(
          f.rShoulder,
          v3(lerp(0.42, 0.45, p), RIG_DIMENSIONS.handFloorY, 0.18),
          v3(0, -0.25, 0.97),
        ),
        leftLeg: makeLeg(f.lHip, v3(-0.34, 0.055, -0.12), v3(0.96, -0.26, 0), v3(-1, 0.02, 0)),
        rightLeg: makeLeg(f.rHip, v3(-0.34, 0.055, 0.12), v3(0.96, -0.26, 0), v3(-1, 0.02, 0)),
        cameraPreset: 'floor-low',
        prop: { kind: 'none' },
      };
    },
  },
};
