/**
 * Pure 3D biomechanical & anatomical pose validator.
 * Zero DOM, WebGL, or Preact dependencies — runs deterministically in Vitest and UI checks
 * whenever new exercises or animations are created.
 */

import type { EquipmentTag } from '../../domain/schema';
import {
  add3,
  collectJointPositions,
  cross3,
  dist3,
  dot3,
  len3,
  normalize3,
  scale3,
  sub3,
  v3,
} from './ik';
import { RIG_DIMENSIONS, type Animation3DDefinition, type RigPose3D } from './types';

export interface AnatomyIssue {
  code:
    | 'non-finite'
    | 'floor-clip'
    | 'floating'
    | 'bone-length'
    | 'axial-proportion'
    | 'axis-skew'
    | 'torso-twist'
    | 'head-orientation'
    | 'head-gimbal'
    | 'neck-angle'
    | 'knee-hyperextension'
    | 'joint-flexion-limit'
    | 'prop-placement';
  message: string;
}

export const ANATOMY_SAMPLE_PHASES = [
  0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 0.999,
] as const;

const BONE_TOL = 0.015;
const MIN_FLOOR_Y = -0.02;

/**
 * Audit a single 3D mannequin pose for biomechanical and anatomical correctness.
 */
export function auditPose3DAnatomy(pose: RigPose3D, context = 'pose'): AnatomyIssue[] {
  const issues: AnatomyIssue[] = [];
  const push = (code: AnatomyIssue['code'], detail: string): void => {
    issues.push({ code, message: `${context}: ${detail}` });
  };

  // 1. Finite coordinates & floor clearance
  const joints = collectJointPositions(pose);
  let minY = Number.POSITIVE_INFINITY;
  for (const [name, pt] of Object.entries(joints)) {
    if (!Number.isFinite(pt.x) || !Number.isFinite(pt.y) || !Number.isFinite(pt.z)) {
      push('non-finite', `${name} has non-finite coordinates`);
      return issues;
    }
    if (pt.y < MIN_FLOOR_Y) {
      push('floor-clip', `${name}.y=${pt.y.toFixed(3)} clips below floor (${MIN_FLOOR_Y})`);
    }
    if (pt.y < minY) minY = pt.y;
  }

  // Ground contact check: gravity-bound poses must touch the mat/floor (or roller).
  const maxLowestY = pose.prop.kind === 'foam-roller' ? 0.16 : 0.095;
  if (minY > maxLowestY) {
    push('floating', `lowest joint floats at y=${minY.toFixed(3)} (max ${maxLowestY})`);
  }

  // 2. Limb segment lengths (exact IK integrity)
  const checkBone = (
    name: string,
    a: typeof pose.pelvis,
    b: typeof pose.pelvis,
    expected: number,
  ) => {
    const actual = dist3(a, b);
    if (Math.abs(actual - expected) > BONE_TOL) {
      push('bone-length', `${name} length=${actual.toFixed(3)}m expected ${expected.toFixed(3)}m`);
    }
  };
  checkBone('leftUpperArm', pose.leftArm.shoulder, pose.leftArm.elbow, RIG_DIMENSIONS.upperArm);
  checkBone('leftForearm', pose.leftArm.elbow, pose.leftArm.hand, RIG_DIMENSIONS.forearm);
  checkBone('rightUpperArm', pose.rightArm.shoulder, pose.rightArm.elbow, RIG_DIMENSIONS.upperArm);
  checkBone('rightForearm', pose.rightArm.elbow, pose.rightArm.hand, RIG_DIMENSIONS.forearm);
  checkBone('leftThigh', pose.leftLeg.hip, pose.leftLeg.knee, RIG_DIMENSIONS.thigh);
  checkBone('leftShin', pose.leftLeg.knee, pose.leftLeg.ankle, RIG_DIMENSIONS.shin);
  checkBone('rightThigh', pose.rightLeg.hip, pose.rightLeg.knee, RIG_DIMENSIONS.thigh);
  checkBone('rightShin', pose.rightLeg.knee, pose.rightLeg.ankle, RIG_DIMENSIONS.shin);

  // 3. Axial skeleton proportions (torso, neck, shoulders, hips)
  const torsoLen = dist3(pose.pelvis, pose.chest);
  if (torsoLen < 0.4 || torsoLen > 0.52) {
    push(
      'axial-proportion',
      `torso length=${torsoLen.toFixed(3)}m out of anatomical range [0.40, 0.52]`,
    );
  }
  const neckLen = dist3(pose.chest, pose.head);
  if (neckLen < 0.165 || neckLen > 0.25) {
    push(
      'axial-proportion',
      `neck length=${neckLen.toFixed(3)}m out of anatomical range [0.165, 0.25]`,
    );
  }
  const shWidth = dist3(pose.leftArm.shoulder, pose.rightArm.shoulder);
  if (shWidth < 0.33 || shWidth > 0.43) {
    push(
      'axial-proportion',
      `shoulder width=${shWidth.toFixed(3)}m out of anatomical range [0.33, 0.43]`,
    );
  }
  const hipWidth = dist3(pose.leftLeg.hip, pose.rightLeg.hip);
  if (hipWidth < 0.18 || hipWidth > 0.26) {
    push(
      'axial-proportion',
      `hip width=${hipWidth.toFixed(3)}m out of anatomical range [0.18, 0.26]`,
    );
  }

  const shMid = scale3(add3(pose.leftArm.shoulder, pose.rightArm.shoulder), 0.5);
  const hipMid = scale3(add3(pose.leftLeg.hip, pose.rightLeg.hip), 0.5);
  if (dist3(shMid, pose.chest) > 0.045) {
    push(
      'axis-skew',
      `shoulder midpoint offset ${dist3(shMid, pose.chest).toFixed(3)}m from chest`,
    );
  }
  if (dist3(hipMid, pose.pelvis) > 0.045) {
    push('axis-skew', `hip midpoint offset ${dist3(hipMid, pose.pelvis).toFixed(3)}m from pelvis`);
  }

  // 4. Right-handed torso / pelvis / head orientation consistency
  const spineUp = normalize3(sub3(pose.chest, pose.pelvis), v3(0, 1, 0));
  const neckUp = normalize3(sub3(pose.head, pose.chest), spineUp);
  const shLeft = normalize3(sub3(pose.leftArm.shoulder, pose.rightArm.shoulder), v3(1, 0, 0));
  const hipLeft = normalize3(sub3(pose.leftLeg.hip, pose.rightLeg.hip), v3(1, 0, 0));

  if (Math.abs(dot3(shLeft, spineUp)) > 0.32) {
    push(
      'axis-skew',
      `shoulder line skewed against spine (dot=${dot3(shLeft, spineUp).toFixed(2)})`,
    );
  }
  if (Math.abs(dot3(hipLeft, spineUp)) > 0.32) {
    push('axis-skew', `hip line skewed against spine (dot=${dot3(hipLeft, spineUp).toFixed(2)})`);
  }

  const chestFwd = normalize3(cross3(shLeft, spineUp), v3(0, 0, 1));
  const pelvisFwd = normalize3(cross3(hipLeft, spineUp), v3(0, 0, 1));
  const headFwd = normalize3(pose.headForward, chestFwd);

  const chestDotPelvis = dot3(chestFwd, pelvisFwd);
  if (chestDotPelvis < 0.15) {
    push(
      'torso-twist',
      `chestForward vs pelvisForward dot=${chestDotPelvis.toFixed(2)} exceeds anatomical twist`,
    );
  }

  const headDotChest = dot3(headFwd, chestFwd);
  if (headDotChest < 0.15) {
    push(
      'head-orientation',
      `headForward faces away from chestForward (dot=${headDotChest.toFixed(2)})`,
    );
  }

  const neckDotSpine = dot3(neckUp, spineUp);
  if (neckDotSpine < 0.2) {
    push('neck-angle', `neck bends too sharply relative to spine (dot=${neckDotSpine.toFixed(2)})`);
  }

  const headGimbal = Math.abs(dot3(headFwd, neckUp));
  if (headGimbal > 0.94) {
    push(
      'head-gimbal',
      `headForward nearly collinear with neckUp (|dot|=${headGimbal.toFixed(2)}), causes visor flip`,
    );
  }

  // 5. Universal 3D knee-hinge check (prevents backward knee hyperextension across all hip flexion angles)
  const legs = [
    { name: 'leftLeg', leg: pose.leftLeg, sideSign: 1 as const },
    { name: 'rightLeg', leg: pose.rightLeg, sideSign: -1 as const },
  ];
  for (const { name, leg, sideSign } of legs) {
    const thighDir = normalize3(sub3(leg.knee, leg.hip), v3(0, -1, 0));
    const shinDir = normalize3(sub3(leg.ankle, leg.knee), v3(0, -1, 0));

    // Extreme self-folding knee flexion (> ~160°)
    if (dot3(thighDir, shinDir) < -0.94) {
      push(
        'joint-flexion-limit',
        `${name} knee over-folded (dot=${dot3(thighDir, shinDir).toFixed(2)})`,
      );
    }

    const chord = sub3(leg.ankle, leg.hip);
    const chordDir = normalize3(chord, thighDir);
    const hk = sub3(leg.knee, leg.hip);
    const bendVec = sub3(hk, scale3(chordDir, dot3(hk, chordDir)));
    const bendMag = len3(bendVec);

    if (bendMag > 0.028) {
      const bendDir = normalize3(bendVec, pelvisFwd);
      // Anterior (kneecap) surface of thigh rotates with hip flexion around hipLeft.
      const anteriorRaw = cross3(thighDir, hipLeft);
      const anteriorOfThigh =
        len3(anteriorRaw) > 0.15 ? normalize3(anteriorRaw, pelvisFwd) : pelvisFwd;
      const outwardAxis = scale3(hipLeft, sideSign);

      const antDot = dot3(bendDir, anteriorOfThigh);
      const outDot = dot3(bendDir, outwardAxis);

      // Valid knees bend anteriorly (toward kneecap) or laterally outward under external hip rotation (e.g. clam shell).
      const validFlexion = antDot >= -0.15 || (outDot >= 0.45 && antDot >= -0.35);
      if (!validFlexion) {
        push(
          'knee-hyperextension',
          `${name} knee bends backward (antDot=${antDot.toFixed(2)}, outDot=${outDot.toFixed(2)}, bend=${bendMag.toFixed(2)}m)`,
        );
      }
    }
  }

  // 6. Elbow extreme folding guard
  for (const [name, arm] of [
    ['leftArm', pose.leftArm],
    ['rightArm', pose.rightArm],
  ] as const) {
    const upperDir = normalize3(sub3(arm.elbow, arm.shoulder), v3(0, -1, 0));
    const foreDir = normalize3(sub3(arm.hand, arm.elbow), v3(0, -1, 0));
    if (dot3(upperDir, foreDir) < -0.94) {
      push(
        'joint-flexion-limit',
        `${name} elbow over-folded (dot=${dot3(upperDir, foreDir).toFixed(2)})`,
      );
    }
  }

  // 7. Foam roller grounding check
  if (pose.prop.kind === 'foam-roller') {
    if (Math.abs(pose.prop.position.y - RIG_DIMENSIONS.rollerRadius) > 0.01) {
      push(
        'prop-placement',
        `foam-roller y=${pose.prop.position.y.toFixed(3)}m must rest at radius=${RIG_DIMENSIONS.rollerRadius}m`,
      );
    }
  }

  return issues;
}

/**
 * Audit an entire 3D animation across its rep cycle.
 */
export function auditAnimation3DDefinition(
  def: Animation3DDefinition,
  samplePhases: readonly number[] = ANATOMY_SAMPLE_PHASES,
): AnatomyIssue[] {
  const issues: AnatomyIssue[] = [];
  for (const t of samplePhases) {
    // Evaluate concentric progress directly at t = 0..1 as well as mirrored cycle samples
    const progress = t <= 0.5 ? t * 2 : (1 - t) * 2;
    const pose = def.computePose(Math.max(0, Math.min(1, progress)), t);
    issues.push(...auditPose3DAnatomy(pose, `${def.id}@${t}`));
  }
  return issues;
}

/**
 * Validate that an exercise's required equipment tags match the 3D props rendered by its animation.
 * Used both by CI catalog contract tests and by the Create/Edit Exercise form.
 */
export function checkEquipmentAnimationCompatibility(
  requiredEquipment: readonly EquipmentTag[],
  propKind: RigPose3D['prop']['kind'],
): string[] {
  const warnings: string[] = [];
  const has = (tag: EquipmentTag) => requiredEquipment.includes(tag);

  if (has('foam-roller') && propKind !== 'foam-roller') {
    warnings.push(
      'Foam Roller is required, but this animation template does not display a foam roller.',
    );
  }
  if (has('bands') && propKind !== 'band') {
    warnings.push(
      'Elastic Bands are required, but this animation template does not display a resistance band.',
    );
  }
  if (has('wall') && propKind !== 'wall') {
    warnings.push(
      'Wall is required, but this animation template does not display a wall backdrop.',
    );
  }
  if (!has('foam-roller') && propKind === 'foam-roller') {
    warnings.push('This animation uses a foam roller — add "Foam Roller" to Required Equipment.');
  }
  if (!has('bands') && propKind === 'band') {
    warnings.push(
      'This animation uses an elastic band — add "Elastic Bands" to Required Equipment.',
    );
  }
  if (!has('wall') && propKind === 'wall') {
    warnings.push('This animation uses a wall — add "Wall" to Required Equipment.');
  }

  return warnings;
}
