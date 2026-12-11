/**
 * Pure 3D pose definitions for expanded Mobility exercises:
 * Lunge and Reach, Table Twists, Glutes Stretch (Figure-4), and Standing Leg Swings.
 * Zero DOM, WebGL, or Three.js dependencies.
 */

import { lerp } from '../math';
import { add3, buildAnatomicalFrame, makeArm, makeLeg, scale3, v3 } from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition } from './types';

function buildSideFrame(
  pelvis: ReturnType<typeof v3>,
  chest: ReturnType<typeof v3>,
  head: ReturnType<typeof v3>,
  facingDir: ReturnType<typeof v3>,
) {
  return buildAnatomicalFrame({
    pelvis,
    chest,
    head,
    pelvisForward: facingDir,
    chestForward: facingDir,
    headForward: facingDir,
  });
}

export const EXPANDED_MOBILITY_3D_ANIMATIONS: Record<string, Animation3DDefinition> = {
  'lunge-and-reach': {
    id: 'lunge-and-reach',
    cameraPreset: 'three-quarter',
    computePose: (p) => {
      const pelvis = v3(lerp(0.12, -0.05, p), lerp(0.85, 0.56, p), 0);
      const chest = v3(pelvis.x + lerp(0, -0.02, p), pelvis.y + 0.455, 0);
      const head = v3(chest.x + lerp(0.02, -0.01, p), chest.y + RIG_DIMENSIONS.neckHeadOffset, 0);
      const f = buildSideFrame(pelvis, chest, head, v3(1, lerp(0, 0.16, p), 0));

      // Front foot stays anchored; back foot steps cleanly behind into a hip-flexor opening lunge.
      const frontAnkle = v3(0.18, RIG_DIMENSIONS.footSoleY, 0.12);
      const backAnkle = v3(lerp(0.06, -0.45, p), lerp(RIG_DIMENSIONS.footSoleY, 0.095, p), -0.12);

      // Sweep both arms from neutral sides through a front arc to a tall overhead thoracic reach.
      const armAngle = lerp(-1.42, 1.48, p);
      const reachRadius = 0.48;
      const handX = chest.x + Math.cos(armAngle) * reachRadius * 0.72;
      const handY = chest.y + Math.sin(armAngle) * reachRadius;

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, v3(handX, handY, -0.22), v3(0.2, -0.35, -0.92)),
        rightArm: makeArm(f.rShoulder, v3(handX, handY, 0.22), v3(0.2, -0.35, 0.92)),
        leftLeg: makeLeg(f.lHip, backAnkle, v3(0.65, -0.75, 0), v3(0.6, -0.8, 0)),
        rightLeg: makeLeg(f.rHip, frontAnkle, v3(1, 0.2, 0), v3(1, 0, 0)),
        cameraPreset: 'three-quarter',
        prop: { kind: 'none' },
      };
    },
  },

  'table-twist': {
    id: 'table-twist',
    cameraPreset: 'floor-three-quarter',
    computePose: (p) => {
      // Reverse tabletop bridge with smooth overhead thoracic reach.
      const pelvis = v3(lerp(0.0, 0.05, p), lerp(0.22, 0.38, p), 0);
      const torsoPitch = lerp(0.62, 0.18, p);
      const chest = v3(
        pelvis.x - Math.cos(torsoPitch) * RIG_DIMENSIONS.torsoLength,
        pelvis.y + Math.sin(torsoPitch) * RIG_DIMENSIONS.torsoLength,
        0,
      );
      const head = v3(
        chest.x - Math.cos(torsoPitch) * RIG_DIMENSIONS.neckHeadOffset * 0.45,
        chest.y + Math.max(0.16, Math.sin(torsoPitch) * RIG_DIMENSIONS.neckHeadOffset),
        0,
      );

      // Pelvis faces upward-forward; chest opens smoothly toward the reaching side (+Z) at peak.
      const pelvisFwd = v3(Math.sin(torsoPitch), Math.cos(torsoPitch), 0);
      const twist = lerp(0, 0.42, p);
      const chestFwd = add3(scale3(pelvisFwd, Math.cos(twist)), v3(0, 0, Math.sin(twist)));
      const headFwd = add3(scale3(chestFwd, 0.8), v3(0.35, 0.2, 0.15));

      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: pelvisFwd,
        chestForward: chestFwd,
        headForward: headFwd,
      });

      // Left hand stays grounded behind the hip as the support pillar; right arm sweeps smoothly
      // along a wide front-overhead arc without passing through its elbow pole.
      const leftSupportHand = v3(lerp(-0.38, -0.42, p), RIG_DIMENSIONS.handFloorY, -0.18);
      const reachAngle = lerp(-0.55, 1.32, p);
      const rightHand = v3(
        f.rShoulder.x + Math.cos(reachAngle) * 0.34,
        f.rShoulder.y + Math.sin(reachAngle) * 0.42,
        f.rShoulder.z + lerp(0.18, -0.06, p),
      );

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, leftSupportHand, v3(-0.75, 0.1, -0.65)),
        rightArm: makeArm(f.rShoulder, rightHand, v3(-0.25, -0.35, 0.9)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0.54, RIG_DIMENSIONS.footSoleY, -0.14),
          v3(0.35, 0.94, 0),
          v3(1, 0, 0),
        ),
        rightLeg: makeLeg(
          f.rHip,
          v3(0.54, RIG_DIMENSIONS.footSoleY, 0.14),
          v3(0.35, 0.94, 0),
          v3(1, 0, 0),
        ),
        cameraPreset: 'floor-three-quarter',
        prop: { kind: 'none' },
      };
    },
  },

  'glute-stretch': {
    id: 'glute-stretch',
    cameraPreset: 'floor-three-quarter',
    computePose: (p) => {
      // Supine Figure-4 Glute Stretch: back & head grounded on mat, right ankle crossed over left thigh,
      // gently drawing the left thigh toward the chest in a breath-paced stretch.
      const pelvis = v3(-0.04, 0.08, 0);
      const chest = v3(pelvis.x - RIG_DIMENSIONS.torsoLength, 0.08, 0);
      const head = v3(chest.x - RIG_DIMENSIONS.neckHeadOffset, 0.09, 0);
      const f = buildAnatomicalFrame({
        pelvis,
        chest,
        head,
        pelvisForward: v3(0, 1, 0),
        chestForward: v3(0, 1, 0),
        headForward: v3(0.22, 0.97, 0),
      });

      // Left (base) leg draws knee and shin smoothly toward the torso.
      const leftAnkle = v3(lerp(0.52, 0.38, p), lerp(0.14, 0.42, p), -0.14);
      // Right ankle rests cleanly across the distal left thigh without slicing into the left shin.
      const rightAnkle = v3(lerp(0.18, 0.06, p), lerp(0.46, 0.56, p), -0.08);

      const leftHand = v3(lerp(-0.02, -0.08, p), lerp(0.24, 0.36, p), -0.2);
      const rightHand = v3(lerp(-0.02, -0.08, p), lerp(0.24, 0.36, p), 0.08);

      return {
        ...f,
        leftArm: makeArm(f.lShoulder, leftHand, v3(0.1, -0.45, -0.88)),
        rightArm: makeArm(f.rShoulder, rightHand, v3(0.1, -0.45, 0.88)),
        leftLeg: makeLeg(f.lHip, leftAnkle, v3(0.15, 0.98, -0.08), v3(0.92, 0.38, 0)),
        rightLeg: makeLeg(f.rHip, rightAnkle, v3(0.12, 0.32, 0.94), v3(0.2, 0.95, -0.2)),
        cameraPreset: 'floor-three-quarter',
        prop: { kind: 'none' },
      };
    },
  },

  'leg-swings': {
    id: 'leg-swings',
    cameraPreset: 'side',
    computePose: (_p, rawT) => {
      // Standing single-leg sagittal pendulum swing (hamstring kick forward -> hip-flexor sweep back).
      const swing = Math.sin(rawT * Math.PI * 2);
      const pelvis = v3(0, 0.86, 0);
      const chest = v3(-swing * 0.025, 1.32, 0);
      const head = v3(chest.x + 0.01, chest.y + RIG_DIMENSIONS.neckHeadOffset, 0);
      const f = buildSideFrame(pelvis, chest, head, v3(1, 0, 0));

      const swingAngle = swing * 0.78;
      const swingLen = 0.77;
      const rightAnkle = v3(
        f.rHip.x + Math.sin(swingAngle) * swingLen,
        Math.max(0.09, f.rHip.y - Math.cos(swingAngle) * swingLen),
        0.12,
      );

      return {
        ...f,
        // Hands steady near hips/sides for athletic single-leg balance.
        leftArm: makeArm(f.lShoulder, v3(0.04, 0.92, -0.28), v3(-0.35, -0.1, -0.93)),
        rightArm: makeArm(f.rShoulder, v3(0.04, 0.92, 0.28), v3(-0.35, -0.1, 0.93)),
        leftLeg: makeLeg(
          f.lHip,
          v3(0, RIG_DIMENSIONS.footSoleY, -0.12),
          v3(1, 0.08, 0),
          v3(1, 0, 0),
        ),
        rightLeg: makeLeg(
          f.rHip,
          rightAnkle,
          v3(Math.cos(swingAngle), Math.sin(swingAngle) * 0.3 + 0.15, 0),
          v3(Math.cos(swingAngle), Math.sin(swingAngle) * 0.5, 0),
        ),
        cameraPreset: 'side',
        prop: { kind: 'none' },
      };
    },
  },
};
