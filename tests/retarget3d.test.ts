import { describe, expect, it } from 'vitest';
import {
  ALL_3D_ANIMATION_IDS,
  ANATOMY_SAMPLE_PHASES,
  computeAnimation3DFrame,
  computeRetargetFrame,
  cross3,
  dot3,
  len3,
  resolveHandGripPose,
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

describe('Pure RigPose3D -> Humanoid Bone Retargeting (ADR-0008)', () => {
  it('produces finite, right-handed orthonormal bases and unit limb vectors across every AnimationId', () => {
    for (const animationId of ALL_3D_ANIMATION_IDS) {
      for (const rawT of ANATOMY_SAMPLE_PHASES) {
        const { pose } = computeAnimation3DFrame(animationId, rawT);
        const retarget = computeRetargetFrame(pose, animationId);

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
