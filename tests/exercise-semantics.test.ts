import { describe, expect, it } from 'vitest';
import { getExerciseCatalog } from '../src/domain/presets';
import { computeAnimation3DFrame } from '../src/engine/kinematics3d';
import { dist3, dot3, normalize3, sub3 } from '../src/engine/kinematics3d/ik';
import type { Vec3 } from '../src/engine/kinematics3d/types';

const SAMPLE_PHASES = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875];

function bendAngleDeg(root: Vec3, mid: Vec3, end: Vec3): number {
  const u = normalize3(sub3(mid, root));
  const v = normalize3(sub3(end, mid));
  const cos = Math.max(-1, Math.min(1, dot3(u, v)));
  return (Math.acos(cos) * 180) / Math.PI;
}

describe('Exercise Instruction-to-Kinematics Semantic Audit', () => {
  it('verifies every built-in exercise animation matches the key movement cues in its name & steps', () => {
    const failures: string[] = [];

    for (const exercise of getExerciseCatalog()) {
      const text = `${exercise.name} ${exercise.steps.join(' ')} ${exercise.tip}`.toLowerCase();
      const frames = SAMPLE_PHASES.map(
        (t) => computeAnimation3DFrame(exercise.animationType, t).pose,
      );

      // 1. Wide push-up / archer stance: hands must be genuinely wider than shoulder width (> 0.55m)
      const nameLower = exercise.name.toLowerCase();
      const isPushup = nameLower.includes('push-up') || nameLower.includes('pushup');
      if (
        isPushup &&
        (nameLower.includes('wide') ||
          nameLower.includes('archer') ||
          text.includes('much wider') ||
          text.includes('very wide'))
      ) {
        const maxHandSpan = Math.max(...frames.map((f) => dist3(f.leftArm.hand, f.rightArm.hand)));
        if (maxHandSpan < 0.55) {
          failures.push(
            `${exercise.id} (${exercise.animationType}): steps specify wide hand stance, but max hand span is only ${maxHandSpan.toFixed(2)}m (< 0.55m)`,
          );
        }
      }

      // 2. Diamond / narrow push-up: hands must be close together (< 0.28m)
      if (isPushup && (nameLower.includes('diamond') || text.includes('thumbs and index'))) {
        const minHandSpan = Math.min(...frames.map((f) => dist3(f.leftArm.hand, f.rightArm.hand)));
        if (minHandSpan > 0.28) {
          failures.push(
            `${exercise.id} (${exercise.animationType}): steps specify diamond/narrow hands, but min hand span is ${minHandSpan.toFixed(2)}m (> 0.28m)`,
          );
        }
      }

      // 3. Archer push-up: must shift laterally toward one hand AND bend one arm significantly more than the straight arm
      if (nameLower.includes('archer')) {
        const chestZs = frames.map((f) => f.chest.z);
        const lateralShift = Math.max(...chestZs) - Math.min(...chestZs);
        const maxArmBendDiff = Math.max(
          ...frames.map((f) => {
            const lBend = bendAngleDeg(f.leftArm.shoulder, f.leftArm.elbow, f.leftArm.hand);
            const rBend = bendAngleDeg(f.rightArm.shoulder, f.rightArm.elbow, f.rightArm.hand);
            return Math.abs(lBend - rBend);
          }),
        );
        if (lateralShift < 0.14) {
          failures.push(
            `${exercise.id} (${exercise.animationType}): archer push-up lateral chest shift is only ${lateralShift.toFixed(2)}m (< 0.14m)`,
          );
        }
        if (maxArmBendDiff < 18) {
          failures.push(
            `${exercise.id} (${exercise.animationType}): archer push-up arm bend asymmetry is only ${maxArmBendDiff.toFixed(1)}° (< 18°)`,
          );
        }
      }

      // 4. Jump / hop exercises: must show real vertical foot lift (>= 0.03m)
      const isJump =
        nameLower.includes('jump') || text.includes('jump off') || text.includes('jump feet');
      if (isJump) {
        const footYs = frames.flatMap((f) => [f.leftLeg.ankle.y, f.rightLeg.ankle.y]);
        const footLift = Math.max(...footYs) - Math.min(...footYs);
        if (footLift < 0.03) {
          failures.push(
            `${exercise.id} (${exercise.animationType}): jump exercise has only ${footLift.toFixed(3)}m vertical foot lift (< 0.03m)`,
          );
        }
      }

      // 5. Unilateral / alternating leg drive: left and right legs must diverge meaningfully
      const isUnilateralLeg =
        text.includes('single-leg') ||
        text.includes('pistol') ||
        text.includes('spiderman') ||
        text.includes('high knees') ||
        text.includes('mountain climber');
      if (isUnilateralLeg) {
        const maxLegAsym = Math.max(
          ...frames.map((f) => {
            const dy = Math.abs(f.leftLeg.ankle.y - f.rightLeg.ankle.y);
            const dx = Math.abs(f.leftLeg.ankle.x - f.rightLeg.ankle.x);
            const dz = Math.abs(f.leftLeg.ankle.z - f.rightLeg.ankle.z);
            return Math.hypot(dx, dy, dz);
          }),
        );
        if (maxLegAsym < 0.18) {
          failures.push(
            `${exercise.id} (${exercise.animationType}): unilateral/alternating leg exercise has only ${maxLegAsym.toFixed(2)}m left-right ankle asymmetry (< 0.18m)`,
          );
        }
      }

      // 5b. Alternating arm exercises: left and right hands must diverge meaningfully
      if (
        nameLower.includes('alternating') &&
        (nameLower.includes('raise') || nameLower.includes('curl') || nameLower.includes('press'))
      ) {
        const maxHandAsym = Math.max(
          ...frames.map((f) => Math.abs(f.leftArm.hand.y - f.rightArm.hand.y)),
        );
        if (maxHandAsym < 0.18) {
          failures.push(
            `${exercise.id} (${exercise.animationType}): alternating arm exercise has only ${maxHandAsym.toFixed(2)}m left-right hand height asymmetry (< 0.18m)`,
          );
        }
      }

      // 6. Non-isometric exercises must have visible motion across the cycle
      const isIsometric =
        nameLower.includes('hold') ||
        nameLower.includes('wall sit') ||
        exercise.animationType === 'forearm-plank' ||
        exercise.animationType === 'side-plank';
      if (!isIsometric) {
        const base = frames[0]!;
        const maxDisp = Math.max(
          ...frames.map((f) =>
            Math.max(
              dist3(f.pelvis, base.pelvis),
              dist3(f.chest, base.chest),
              dist3(f.leftArm.hand, base.leftArm.hand),
              dist3(f.rightArm.hand, base.rightArm.hand),
              dist3(f.leftLeg.knee, base.leftLeg.knee),
              dist3(f.rightLeg.knee, base.rightLeg.knee),
              dist3(f.leftLeg.ankle, base.leftLeg.ankle),
              dist3(f.rightLeg.ankle, base.rightLeg.ankle),
            ),
          ),
        );
        if (maxDisp < 0.04) {
          failures.push(
            `${exercise.id} (${exercise.animationType}): dynamic exercise has only ${maxDisp.toFixed(2)}m max joint excursion (< 0.04m)`,
          );
        }
      }
    }

    expect(failures, failures.join('\n')).toEqual([]);
  });

  it('verifies pose-specific form semantics for cobra-stretch, torso-twist, twists, and single-arm rows', () => {
    // cobra-stretch: elbows must extend measurably from floor start to peak lift
    const cobraLow = computeAnimation3DFrame('cobra-stretch', 0).pose;
    const cobraHigh = computeAnimation3DFrame('cobra-stretch', 0.5).pose;
    const lowReach = dist3(cobraLow.leftArm.shoulder, cobraLow.leftArm.hand);
    const highReach = dist3(cobraHigh.leftArm.shoulder, cobraHigh.leftArm.hand);
    expect(highReach - lowReach, 'cobra-stretch elbow extension').toBeGreaterThanOrEqual(0.08);

    // torso-twist: hands must stay elevated near chest/shoulder height during rotation
    const twistPose = computeAnimation3DFrame('torso-twist', 0.25).pose;
    expect(twistPose.leftArm.hand.y).toBeGreaterThan(twistPose.pelvis.y + 0.15);

    // Rotational / twist exercises must show visible cross-body hand or torso sweep (>= 0.12m)
    for (const id of ['side-plank-twist', 'russian-twist', 'woodchopper'] as const) {
      const frames = SAMPLE_PHASES.map((t) => computeAnimation3DFrame(id, t).pose);
      const handXs = frames.map((f) => f.leftArm.hand.x);
      const handZs = frames.map((f) => f.leftArm.hand.z);
      const sweep = Math.hypot(
        Math.max(...handXs) - Math.min(...handXs),
        Math.max(...handZs) - Math.min(...handZs),
      );
      expect(sweep, `${id} horizontal rotational sweep`).toBeGreaterThanOrEqual(0.12);
    }

    // single-arm-row: single dumbbell must attach explicitly to the rowing hand
    const rowPose = computeAnimation3DFrame('single-arm-row', 0.5).pose;
    expect(rowPose.prop).toEqual({ kind: 'dumbbells', count: 1, hand: 'right' });
  });
});
