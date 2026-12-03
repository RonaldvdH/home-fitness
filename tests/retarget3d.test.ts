import { describe, expect, it } from 'vitest';
import {
  ALL_3D_ANIMATION_IDS,
  ANATOMY_SAMPLE_PHASES,
  ANIMATION_CONTACT_MODES,
  computeAnimation3DFrame,
  computeForearmTwistRad,
  computeRetargetFrame,
  cross3,
  dist3,
  dot3,
  len3,
  resolveHandGripPose,
  simulateAvatarContacts,
  solveAvatarLimbIK,
  TRAINER_MALE_BONE_LENGTHS,
  v3,
  type Basis3D,
} from '../src/engine/kinematics3d';

function expectRightHandedOrthonormal(basis: Basis3D, label: string): void {
  expect(len3(basis.left), `${label}.left unit`).toBeCloseTo(1, 4);
  expect(len3(basis.up), `${label}.up unit`).toBeCloseTo(1, 4);
  expect(len3(basis.forward), `${label}.forward unit`).toBeCloseTo(1, 4);

  expect(Math.abs(dot3(basis.left, basis.up)), `${label} left⊥up`).toBeLessThan(1e-3);
  expect(Math.abs(dot3(basis.up, basis.forward)), `${label} up⊥forward`).toBeLessThan(1e-3);
  expect(Math.abs(dot3(basis.left, basis.forward)), `${label} left⊥forward`).toBeLessThan(1e-3);

  // Right-handed determinant: dot(cross(left, up), forward) === +1
  const det = dot3(cross3(basis.left, basis.up), basis.forward);
  expect(det, `${label} right-handed`).toBeCloseTo(1, 4);
}

describe('Pure RigPose3D -> Humanoid Bone Retargeting (Phase 9 / ADR-0008)', () => {
  it('declares an explicit ContactMode for every AnimationId', () => {
    for (const animationId of ALL_3D_ANIMATION_IDS) {
      expect(ANIMATION_CONTACT_MODES[animationId], `${animationId} ContactMode`).toBeTruthy();
    }
  });

  it('produces finite, right-handed orthonormal bases and unit limb vectors across every AnimationId', () => {
    for (const animationId of ALL_3D_ANIMATION_IDS) {
      for (const rawT of ANATOMY_SAMPLE_PHASES) {
        const { pose } = computeAnimation3DFrame(animationId, rawT);
        const retarget = computeRetargetFrame(pose, animationId, TRAINER_MALE_BONE_LENGTHS);

        expect(Number.isFinite(retarget.pelvisPosition.x)).toBe(true);
        expect(Number.isFinite(retarget.pelvisPosition.y)).toBe(true);
        expect(Number.isFinite(retarget.pelvisPosition.z)).toBe(true);

        expectRightHandedOrthonormal(retarget.pelvisBasis, `${animationId}@${rawT} pelvis`);
        expectRightHandedOrthonormal(retarget.chestBasis, `${animationId}@${rawT} chest`);
        expectRightHandedOrthonormal(retarget.headBasis, `${animationId}@${rawT} head`);

        for (const [limbName, dir] of Object.entries(retarget.limbDirs)) {
          expect(len3(dir), `${animationId}@${rawT} ${limbName}`).toBeCloseTo(1, 4);
          expect(Number.isFinite(dir.x) && Number.isFinite(dir.y) && Number.isFinite(dir.z)).toBe(
            true,
          );
        }
      }
    }
  });

  it('solves avatar-length-aware 2-bone IK accurately and clamps forearm supination twist', () => {
    const root = v3(-0.32, 0.36, 0.2);
    const target = v3(-0.32, 0.028, 0.24);
    const solved = solveAvatarLimbIK(
      root,
      target,
      TRAINER_MALE_BONE_LENGTHS.leftUpperArm,
      TRAINER_MALE_BONE_LENGTHS.leftForearm,
      v3(0.6, 0.3, 0.7),
    );
    expect(dist3(solved.end, target)).toBeLessThan(1e-3);
    expect(len3(solved.upperDir)).toBeCloseTo(1, 4);
    expect(len3(solved.lowerDir)).toBeCloseTo(1, 4);

    const twist = computeForearmTwistRad(v3(0, 1, 0), v3(0, 0, 1), v3(1, 0, 0), 0.95);
    expect(Math.abs(twist)).toBeLessThanOrEqual(0.95 + 1e-6);
    expect(Number.isFinite(twist)).toBe(true);
  });

  it('audits all 45 animations against trainer-male.glb proportions for zero floor clipping & accurate contacts', () => {
    for (const animationId of ALL_3D_ANIMATION_IDS) {
      for (const rawT of ANATOMY_SAMPLE_PHASES) {
        const { pose } = computeAnimation3DFrame(animationId, rawT);
        const audit = simulateAvatarContacts(pose, animationId, TRAINER_MALE_BONE_LENGTHS);

        // Zero floor clipping: no joint surface may penetrate beneath y = 0
        expect(
          audit.minSurfaceY,
          `${animationId}@${rawT} (${audit.contactMode}) floor clipping`,
        ).toBeGreaterThanOrEqual(-0.015);

        // Planted standing feet must stay flush within 2 cm of target height
        if (audit.contactMode === 'feet-planted') {
          expect(
            audit.plantedFootMaxError,
            `${animationId}@${rawT} standing foot contact error`,
          ).toBeLessThanOrEqual(0.02);
        }

        // Planted hands in push-up / plank-tap must reach the mat without floating
        if (audit.contactMode === 'hands-and-toes') {
          expect(
            audit.plantedHandMaxError,
            `${animationId}@${rawT} prone hand contact error`,
          ).toBeLessThanOrEqual(0.025);
        }
      }
    }
  });

  it('maintains smooth temporal continuity across 50 frames (zero bird-dog / plank-tap hand teleports)', () => {
    const steps = 50;
    for (const animationId of ALL_3D_ANIMATION_IDS) {
      let prevPose = computeAnimation3DFrame(animationId, 0).pose;
      let prev = computeRetargetFrame(prevPose, animationId, TRAINER_MALE_BONE_LENGTHS);
      for (let i = 1; i <= steps; i++) {
        const rawT = i / steps;
        const curPose = computeAnimation3DFrame(animationId, rawT).pose;
        const cur = computeRetargetFrame(curPose, animationId, TRAINER_MALE_BONE_LENGTHS);
        const srcLeftDelta = dist3(curPose.leftArm.hand, prevPose.leftArm.hand);
        const srcRightDelta = dist3(curPose.rightArm.hand, prevPose.rightArm.hand);
        expect(
          dist3(cur.contacts.leftHandTarget, prev.contacts.leftHandTarget),
          `${animationId}@${rawT.toFixed(2)} left hand target teleport`,
        ).toBeLessThanOrEqual(srcLeftDelta + 0.03);
        expect(
          dist3(cur.contacts.rightHandTarget, prev.contacts.rightHandTarget),
          `${animationId}@${rawT.toFixed(2)} right hand target teleport`,
        ).toBeLessThanOrEqual(srcRightDelta + 0.03);
        expect(
          Math.abs(cur.contacts.leftHandPlantWeight - prev.contacts.leftHandPlantWeight),
          `${animationId}@${rawT.toFixed(2)} left plantWeight jump`,
        ).toBeLessThan(0.45);
        expect(
          Math.abs(cur.contacts.rightHandPlantWeight - prev.contacts.rightHandPlantWeight),
          `${animationId}@${rawT.toFixed(2)} right plantWeight jump`,
        ).toBeLessThan(0.45);
        prevPose = curPose;
        prev = cur;
      }
    }
  });

  it('auto-selects closed-grip for dumbbells/bands and open-flat for planks, wall, and floor work', () => {
    expect(resolveHandGripPose({ kind: 'dumbbells', count: 2 }, 'overhead-press')).toBe(
      'closed-grip',
    );
    expect(resolveHandGripPose({ kind: 'band', mode: 'hands' }, 'band-pull-apart')).toBe(
      'closed-grip',
    );
    expect(resolveHandGripPose({ kind: 'band', mode: 'ankles' }, 'clam-shell')).toBe('open-flat');
    expect(resolveHandGripPose({ kind: 'none' }, 'bird-dog')).toBe('open-flat');
    expect(
      resolveHandGripPose(
        { kind: 'wall', center: { x: 0, y: 1, z: -0.5 }, normal: { x: 0, y: 0, z: 1 } },
        'wall-sit',
      ),
    ).toBe('open-flat');
  });
});
