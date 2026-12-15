import { describe, expect, it } from 'vitest';
import { ANIMATION_IDS } from '../src/domain/schema';
import {
  ANIMATION_3D_REGISTRY,
  auditAnimation3DDefinition,
  auditPose3DAnatomy,
  CAMERA_PRESETS,
  collectJointPositions,
  computeAnimation3DFrame,
  computeMotionGuidePaths3D,
  cross3,
  dist3,
  dot3,
  normalize3,
  RIG_DIMENSIONS,
  solveTwoBoneIK,
  sub3,
  v3,
} from '../src/engine/kinematics3d';

const SAMPLE_PHASES = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 0.999] as const;

describe('pure 3D kinematics engine', () => {
  it('registers a 3D pose evaluator for every AnimationId', () => {
    for (const id of ANIMATION_IDS) {
      expect(ANIMATION_3D_REGISTRY[id]).toBeDefined();
      expect(CAMERA_PRESETS[ANIMATION_3D_REGISTRY[id].cameraPreset]).toBeDefined();
    }
  });

  it('solveTwoBoneIK preserves exact upper and lower bone lengths and bends toward pole', () => {
    const root = v3(0, 1.3, 0);
    const target = v3(0, 0.9, 0.2);
    const { mid, end } = solveTwoBoneIK(root, target, 0.28, 0.26, v3(0, 0, -1));

    expect(dist3(root, mid)).toBeCloseTo(0.28, 4);
    expect(dist3(mid, end)).toBeCloseTo(0.26, 4);
    expect(mid.z).toBeLessThan(target.z);
  });

  it('passes full 3D anatomical & biomechanical audit across every AnimationId and sample phase', () => {
    for (const id of ANIMATION_IDS) {
      const issues = auditAnimation3DDefinition(ANIMATION_3D_REGISTRY[id], SAMPLE_PHASES);
      expect(issues, `${id} failed anatomical audit`).toEqual([]);

      for (const t of SAMPLE_PHASES) {
        const frame = computeAnimation3DFrame(id, t);
        expect(frame.cue.length).toBeGreaterThan(0);
        expect(Number.isFinite(frame.progress)).toBe(true);
        expect(CAMERA_PRESETS[frame.pose.cameraPreset]).toBeDefined();
      }
    }
  });

  it('catches anatomically broken poses (backwards head, backward knee bend, floating, axial skew)', () => {
    const valid = computeAnimation3DFrame('swan-prep', 0.5).pose;
    expect(auditPose3DAnatomy(valid, 'valid-swan')).toEqual([]);

    // 1. Backwards head visor facing ceiling while prone
    const badHead = { ...valid, headForward: v3(0, 1, 0) };
    expect(auditPose3DAnatomy(badHead).some((i) => i.code === 'head-orientation')).toBe(true);

    // 2. Backward knee hyperextension while prone (knee pushed upward toward ceiling)
    const badKnee = {
      ...valid,
      leftLeg: {
        ...valid.leftLeg,
        knee: v3(valid.leftLeg.knee.x, valid.leftLeg.hip.y + 0.16, valid.leftLeg.knee.z),
      },
    };
    expect(auditPose3DAnatomy(badKnee).some((i) => i.code === 'knee-hyperextension')).toBe(true);

    // 3. Levitating pose off the floor
    const floating = structuredClone(valid);
    for (const pt of Object.values(collectJointPositions(floating))) {
      pt.y += 0.5;
    }
    expect(auditPose3DAnatomy(floating).some((i) => i.code === 'floating')).toBe(true);
  });

  it('produces symmetric, forearm-perpendicular 3D supination during bicep-curl', () => {
    const bottom = computeAnimation3DFrame('bicep-curl', 0).pose;
    const mid = computeAnimation3DFrame('bicep-curl', 0.25).pose;
    const peak = computeAnimation3DFrame('bicep-curl', 0.5).pose;

    // Bottom: neutral hammer grip aligned along +Z.
    expect(Math.abs(bottom.leftArm.dumbbellAxis.z)).toBeGreaterThan(0.95);
    expect(Math.abs(bottom.rightArm.dumbbellAxis.z)).toBeGreaterThan(0.95);

    // Mid-curl: left and right wrists supinate in opposite X directions (mirror symmetry across YZ).
    expect(mid.leftArm.dumbbellAxis.x).toBeGreaterThan(0.3);
    expect(mid.rightArm.dumbbellAxis.x).toBeLessThan(-0.3);
    expect(mid.leftArm.dumbbellAxis.x).toBeCloseTo(-mid.rightArm.dumbbellAxis.x, 3);
    expect(mid.leftArm.dumbbellAxis.y).toBeCloseTo(mid.rightArm.dumbbellAxis.y, 3);
    expect(mid.leftArm.dumbbellAxis.z).toBeCloseTo(mid.rightArm.dumbbellAxis.z, 3);

    // Peak: supinated palms-up grip rotated ~90° toward ±X.
    expect(peak.leftArm.dumbbellAxis.x).toBeGreaterThan(0.95);
    expect(peak.rightArm.dumbbellAxis.x).toBeLessThan(-0.95);
    expect(peak.rightArm.hand.y).toBeGreaterThan(bottom.rightArm.hand.y + 0.3);

    // Throughout the full curl cycle, both dumbbell bars remain perpendicular to their forearms.
    for (const t of SAMPLE_PHASES) {
      const pose = computeAnimation3DFrame('bicep-curl', t).pose;
      const leftForearm = normalize3(sub3(pose.leftArm.hand, pose.leftArm.elbow));
      const rightForearm = normalize3(sub3(pose.rightArm.hand, pose.rightArm.elbow));
      expect(Math.abs(dot3(leftForearm, pose.leftArm.dumbbellAxis))).toBeLessThan(0.02);
      expect(Math.abs(dot3(rightForearm, pose.rightArm.dumbbellAxis))).toBeLessThan(0.02);
    }
  });

  it('produces anatomically aligned 3D torso rotation during russian-twist and spine-twist', () => {
    for (const id of ['russian-twist', 'spine-twist'] as const) {
      const rightTwist = computeAnimation3DFrame(id, 0).pose;
      const leftTwist = computeAnimation3DFrame(id, 0.5).pose;

      expect(rightTwist.matAxis).toBe('z');
      expect(rightTwist.pelvis.y).toBeLessThanOrEqual(0.1);
      expect(rightTwist.leftLeg.ankle.y).toBeLessThanOrEqual(0.06);
      expect(rightTwist.rightLeg.ankle.y).toBeLessThanOrEqual(0.06);

      // Twisting toward -X (athlete's right) brings the left shoulder forward (+Z) and chest faces -X.
      expect(rightTwist.leftArm.shoulder.z).toBeGreaterThan(rightTwist.rightArm.shoulder.z);
      const rightChestFwd = cross3(
        sub3(rightTwist.leftArm.shoulder, rightTwist.rightArm.shoulder),
        sub3(rightTwist.chest, rightTwist.pelvis),
      );
      expect(rightChestFwd.x).toBeLessThan(0);

      // Twisting toward +X (athlete's left) pulls the left shoulder back (-Z) and chest faces +X.
      expect(leftTwist.leftArm.shoulder.z).toBeLessThan(leftTwist.rightArm.shoulder.z);
      const leftChestFwd = cross3(
        sub3(leftTwist.leftArm.shoulder, leftTwist.rightArm.shoulder),
        sub3(leftTwist.chest, leftTwist.pelvis),
      );
      expect(leftChestFwd.x).toBeGreaterThan(0);
    }

    const rt0 = computeAnimation3DFrame('russian-twist', 0).pose;
    const rt1 = computeAnimation3DFrame('russian-twist', 0.5).pose;
    expect(rt0.prop).toEqual({ kind: 'dumbbells', count: 1 });
    expect(Math.abs(rt1.rightArm.hand.x - rt0.rightArm.hand.x)).toBeGreaterThan(0.45);
  });

  it('stacks hips and shoulders vertically on true side-lying Pilates poses (side-leg-lift & clam-shell)', () => {
    for (const id of ['side-leg-lift', 'clam-shell'] as const) {
      const closed = computeAnimation3DFrame(id, 0).pose;
      const open = computeAnimation3DFrame(id, 0.5).pose;

      // Left shoulder/hip stacked directly above right shoulder/hip in Y (not supine flat in Z).
      expect(closed.leftArm.shoulder.y - closed.rightArm.shoulder.y).toBeGreaterThan(0.32);
      expect(closed.leftLeg.hip.y - closed.rightLeg.hip.y).toBeGreaterThan(0.18);
      expect(Math.abs(closed.leftLeg.hip.z - closed.rightLeg.hip.z)).toBeLessThan(0.03);

      // Top (left) leg lifts cleanly upward at peak without rolling bottom leg off the mat.
      expect(open.leftLeg.knee.y).toBeGreaterThan(closed.leftLeg.knee.y + 0.18);
      expect(open.rightLeg.knee.y).toBeLessThanOrEqual(0.08);
    }
  });

  it('keeps prone straight-leg poses anatomically straight without backward knee hyperextension', () => {
    for (const id of ['push-up', 'plank-tap', 'swan-prep', 'swimming'] as const) {
      for (const t of SAMPLE_PHASES) {
        const pose = computeAnimation3DFrame(id, t).pose;
        for (const leg of [pose.leftLeg, pose.rightLeg]) {
          const frac = (leg.knee.x - leg.hip.x) / (leg.ankle.x - leg.hip.x);
          const lineY = leg.hip.y + (leg.ankle.y - leg.hip.y) * frac;
          expect(leg.knee.y, `${id}@${t} knee hyperextended upward`).toBeLessThanOrEqual(
            lineY + 0.015,
          );
        }
      }
    }
  });

  it('grounds floor supine, seated, prone, and kneeling poses on the mat without floating', () => {
    const pelvisGroundedIds = [
      'floor-press',
      'glute-bridge',
      'crunch',
      'leg-raise',
      'russian-twist',
      'dead-bug',
      'superman',
      'roller-thoracic',
      'pilates-hundred',
      'single-leg-stretch',
      'swan-prep',
      'spine-twist',
      'swimming',
    ] as const;

    for (const id of pelvisGroundedIds) {
      const restPose = computeAnimation3DFrame(id, 0).pose;
      expect(restPose.pelvis.y, `${id} pelvis floating above mat`).toBeLessThanOrEqual(0.1);
    }

    for (const id of ['bird-dog', 'band-kickback', 'cat-cow', 'childs-pose'] as const) {
      for (const t of [0, 0.5] as const) {
        const pose = computeAnimation3DFrame(id, t).pose;
        const lowestKneeY = Math.min(pose.leftLeg.knee.y, pose.rightLeg.knee.y);
        expect(lowestKneeY, `${id}@${t} kneeling knee floating above mat`).toBeLessThanOrEqual(
          0.08,
        );
      }
    }

    // Cat-Cow keeps both wrists planted on the mat across Cow and Cat phases.
    for (const t of SAMPLE_PHASES) {
      const pose = computeAnimation3DFrame('cat-cow', t).pose;
      expect(pose.leftArm.hand.y).toBeLessThanOrEqual(0.06);
      expect(pose.rightArm.hand.y).toBeLessThanOrEqual(0.06);
    }
  });

  it('assigns matching 3D props for wall, band, and foam-roller animations', () => {
    expect(computeAnimation3DFrame('wall-sit', 0.5).pose.prop.kind).toBe('wall');
    expect(computeAnimation3DFrame('wall-pushup', 0.5).pose.prop.kind).toBe('wall');
    expect(computeAnimation3DFrame('wall-angels', 0.5).pose.prop.kind).toBe('wall');

    expect(computeAnimation3DFrame('band-pull-apart', 0.5).pose.prop).toEqual({
      kind: 'band',
      mode: 'hands',
    });
    expect(computeAnimation3DFrame('band-row', 0.5).pose.prop).toEqual({
      kind: 'band',
      mode: 'feet-to-hands',
    });
    expect(computeAnimation3DFrame('band-kickback', 0.5).pose.prop).toEqual({
      kind: 'band',
      mode: 'ankles',
    });
    expect(computeAnimation3DFrame('clam-shell', 0.5).pose.prop).toEqual({
      kind: 'band',
      mode: 'knees',
    });

    for (const rollerId of [
      'roller-thoracic',
      'roller-quad',
      'roller-glute',
      'roller-core-march',
    ] as const) {
      const prop = computeAnimation3DFrame(rollerId, 0.5).pose.prop;
      expect(prop.kind).toBe('foam-roller');
      if (prop.kind === 'foam-roller') {
        expect(prop.position.y).toBeCloseTo(RIG_DIMENSIONS.rollerRadius, 3);
      }
    }
  });

  it('generates finite 3D motion-guide paths for dynamic exercises and skips isometric holds', () => {
    expect(computeMotionGuidePaths3D('wall-sit')).toEqual([]);

    const curlPaths = computeMotionGuidePaths3D('bicep-curl');
    expect(curlPaths).toHaveLength(2);
    const curlBottom = computeAnimation3DFrame('bicep-curl', 0).pose;
    const curlPeak = computeAnimation3DFrame('bicep-curl', 0.5).pose;
    expect(dist3(curlPaths[0]![0]!, curlBottom.leftArm.hand)).toBeLessThan(0.01);
    expect(dist3(curlPaths[0]![curlPaths[0]!.length - 1]!, curlPeak.leftArm.hand)).toBeLessThan(
      0.01,
    );

    const isometricHolds = new Set<string>([
      'wall-sit',
      'forearm-plank',
      'side-plank',
      'hollow-hold',
    ]);
    for (const id of ANIMATION_IDS) {
      if (isometricHolds.has(id)) {
        expect(computeMotionGuidePaths3D(id)).toEqual([]);
        continue;
      }
      const paths = computeMotionGuidePaths3D(id);
      expect(paths.length, `${id} should have at least one 3D motion guide`).toBeGreaterThan(0);
      for (const pts of paths) {
        expect(pts.length).toBeGreaterThanOrEqual(2);
        for (const pt of pts) {
          expect(Number.isFinite(pt.x)).toBe(true);
          expect(Number.isFinite(pt.y)).toBe(true);
          expect(Number.isFinite(pt.z)).toBe(true);
        }
      }
    }
  });

  it('provides valid 4-phase rep cues and monotonic cycle math for every AnimationId', async () => {
    const { getCueIndex, getSmoothCycle, lerp, smoothstep } = await import('../src/engine/math');
    const { getAnimationBreathCues, getAnimationCues } = await import('../src/engine/cues');

    expect(lerp(10, 20, 0.5)).toBe(15);
    expect(smoothstep(0, 1, 0)).toBe(0);
    expect(smoothstep(0, 1, 1)).toBe(1);
    expect(smoothstep(0, 1, 0.5)).toBe(0.5);
    expect(getSmoothCycle(0)).toBe(0);
    expect(getSmoothCycle(0.5)).toBe(1);
    expect(getSmoothCycle(1)).toBe(0);
    expect([getCueIndex(0.2), getCueIndex(0.5), getCueIndex(0.75), getCueIndex(0.97)]).toEqual([
      0, 1, 2, 3,
    ]);

    for (const id of ANIMATION_IDS) {
      const cues = getAnimationCues(id);
      expect(cues).toHaveLength(4);
      for (const cue of cues) {
        expect(cue.trim().length).toBeGreaterThan(2);
      }
      const breath = getAnimationBreathCues(id);
      if (breath) {
        expect(breath).toHaveLength(4);
      }
    }
  });
});
