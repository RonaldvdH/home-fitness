import {
  AmbientLight,
  Bone,
  CircleGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  Quaternion,
  Scene,
  Vector3,
} from 'three';
import { describe, expect, it } from 'vitest';
import type { MannequinVectors } from '../src/components/stage3d/mannequinRig';
import {
  bindAvatarSkeleton,
  type BoneRestData,
} from '../src/components/stage3d/skinnedAvatarLoader';
import { createAvatarPoseApplier } from '../src/components/stage3d/skinnedAvatarRig';
import { createStageEnvironments } from '../src/components/stage3d/stageEnvironments';
import { createResourceTracker } from '../src/components/stage3d/stageHelpers';
import { ALL_3D_ANIMATION_IDS, computeAnimation3DFrame } from '../src/engine/kinematics3d';
import { loadRealTrainerSkeleton } from './helpers/skinnedRigTestHelper';

describe('Real Three.js Skinned Trainer Rig — Joint ROM, Clipping & Environments', () => {
  it('audits anatomical Joint ROM & sideways ankle/knee/neck twist across all animations', () => {
    const rootGroup = new Group();
    const model = loadRealTrainerSkeleton();
    rootGroup.add(model);
    rootGroup.updateMatrixWorld(true);

    const restMap = new Map<Bone, BoneRestData>();
    const skel = bindAvatarSkeleton(model, rootGroup, restMap);
    const vectors: MannequinVectors = {
      vLHd: new Vector3(),
      vRHd: new Vector3(),
      vLKn: new Vector3(),
      vRKn: new Vector3(),
      vLAn: new Vector3(),
      vRAn: new Vector3(),
      vLTo: new Vector3(),
      vRTo: new Vector3(),
    };
    const applyPose = createAvatarPoseApplier(rootGroup, skel, restMap, vectors);

    const hipPos = new Vector3();
    const kneePos = new Vector3();
    const anklePos = new Vector3();
    const toePos = new Vector3();
    const thighDir = new Vector3();
    const shinDir = new Vector3();
    const footDir = new Vector3();
    const hingeAxis = new Vector3();

    const romLimits: Array<{ name: string; bone: Bone | null; maxDeg: number }> = [
      { name: 'leftAnkle', bone: skel.leftAnkle, maxDeg: 120 },
      { name: 'rightAnkle', bone: skel.rightAnkle, maxDeg: 120 },
      { name: 'leftKnee', bone: skel.leftKnee, maxDeg: 158 },
      { name: 'rightKnee', bone: skel.rightKnee, maxDeg: 158 },
      { name: 'leftForeArm', bone: skel.leftForeArm, maxDeg: 158 },
      { name: 'rightForeArm', bone: skel.rightForeArm, maxDeg: 158 },
      { name: 'neck', bone: skel.neck, maxDeg: 85 },
      { name: 'head', bone: skel.head, maxDeg: 95 },
      { name: 'spine1', bone: skel.spine1, maxDeg: 85 },
      { name: 'spine2', bone: skel.spine2, maxDeg: 85 },
    ];

    const issues: string[] = [];
    const sampleSteps = 20;

    for (const animationId of ALL_3D_ANIMATION_IDS) {
      let worstAnkleSideways = 0;
      let worstAnkleTag = '';
      let worstElbowMisalignDeg = 0;
      let worstElbowTag = '';
      const worstRom = new Map<string, { deg: number; tag: string }>();

      const armShPos = new Vector3();
      const armElPos = new Vector3();
      const armHdPos = new Vector3();
      const armUpper = new Vector3();
      const armLower = new Vector3();
      const armBendOut = new Vector3();
      const armCurQ = new Quaternion();
      const armBindDelta = new Quaternion();
      const armAnatBack = new Vector3();

      for (let i = 0; i <= sampleSteps; i++) {
        const rawT = (i % sampleSteps) / sampleSteps;
        const { pose } = computeAnimation3DFrame(animationId, rawT);
        applyPose(pose, animationId);
        rootGroup.updateMatrixWorld(true);
        const tag = `${animationId}@${rawT.toFixed(2)}`;

        // 1. Local joint ROM deviation from anatomical rest pose
        for (const { name, bone, maxDeg } of romLimits) {
          if (!bone) continue;
          const rest = restMap.get(bone);
          if (!rest) continue;
          const deg = (bone.quaternion.angleTo(rest.restLocalQuat) * 180) / Math.PI;
          if (deg > maxDeg) {
            const prev = worstRom.get(name);
            if (!prev || deg > prev.deg) worstRom.set(name, { deg, tag });
          }
        }

        // 2. World-space bent-knee sagittal ankle alignment (catches sideways-cranked ankles)
        const legPairs: Array<[string, Bone | null, Bone | null, Bone | null, Bone | null]> = [
          ['left', skel.leftUpLeg, skel.leftKnee, skel.leftAnkle, skel.leftToe],
          ['right', skel.rightUpLeg, skel.rightKnee, skel.rightAnkle, skel.rightToe],
        ];
        for (const [side, hip, knee, ankle, toe] of legPairs) {
          if (!hip || !knee || !ankle || !toe) continue;
          hip.getWorldPosition(hipPos);
          knee.getWorldPosition(kneePos);
          ankle.getWorldPosition(anklePos);
          toe.getWorldPosition(toePos);

          thighDir.subVectors(kneePos, hipPos).normalize();
          shinDir.subVectors(anklePos, kneePos).normalize();
          footDir.subVectors(toePos, anklePos).normalize();
          hingeAxis.crossVectors(thighDir, shinDir);
          const bendSin = hingeAxis.length();
          if (bendSin > 0.3) {
            hingeAxis.divideScalar(bendSin);
            const sidewaysDeg =
              (Math.asin(Math.min(1, Math.abs(footDir.dot(hingeAxis)))) * 180) / Math.PI;
            if (sidewaysDeg > worstAnkleSideways) {
              worstAnkleSideways = sidewaysDeg;
              worstAnkleTag = `${tag} (${side})`;
            }
          }
        }

        // 3. Universal elbow-hinge alignment check (catches backward-breaking / sideways-twisted elbows)
        const armPairs: Array<[string, Bone | null, Bone | null, Bone | null]> = [
          ['left', skel.leftArm, skel.leftForeArm, skel.leftHand],
          ['right', skel.rightArm, skel.rightForeArm, skel.rightHand],
        ];
        for (const [side, upper, fore, hand] of armPairs) {
          if (!upper || !fore || !hand) continue;
          const rest = restMap.get(upper);
          if (!rest) continue;
          upper.getWorldPosition(armShPos);
          fore.getWorldPosition(armElPos);
          hand.getWorldPosition(armHdPos);
          armUpper.subVectors(armElPos, armShPos).normalize();
          armLower.subVectors(armHdPos, armElPos).normalize();
          // Elbow apex points opposite the forearm flexion component perpendicular to upper arm
          armBendOut.copy(armLower).addScaledVector(armUpper, -armLower.dot(armUpper));
          const bendLen = armBendOut.length();
          if (bendLen > 0.3) {
            armBendOut.divideScalar(-bendLen); // points outward toward olecranon (back of elbow)
            upper.getWorldQuaternion(armCurQ);
            armBindDelta.copy(rest.restWorldQuat).invert().premultiply(armCurQ);
            // In standing A-pose, the back of the elbow (olecranon) faces world -Z
            armAnatBack.set(0, 0, -1).applyQuaternion(armBindDelta);
            armAnatBack.addScaledVector(armUpper, -armAnatBack.dot(armUpper));
            if (armAnatBack.lengthSq() > 1e-4) {
              armAnatBack.normalize();
              const misalignDeg =
                (Math.acos(Math.max(-1, Math.min(1, armAnatBack.dot(armBendOut)))) * 180) / Math.PI;
              if (misalignDeg > worstElbowMisalignDeg) {
                worstElbowMisalignDeg = misalignDeg;
                worstElbowTag = `${tag} (${side})`;
              }
            }
          }
          // 4. Structural horizontal-arm shoulder-line alignment check:
          // Whenever an upright torso extends an arm horizontally at shoulder height, the
          // shoulder joint must not sag below spine2 and the elbow/hand must stay level.
          const poseShoulder = side === 'left' ? pose.leftArm.shoulder : pose.rightArm.shoulder;
          const poseHand = side === 'left' ? pose.leftArm.hand : pose.rightArm.hand;
          const isUprightTorso = pose.chest.y - pose.pelvis.y > 0.4;
          const horizReach = Math.hypot(poseHand.x - poseShoulder.x, poseHand.z - poseShoulder.z);
          const handDeltaY = poseHand.y - poseShoulder.y;
          if (isUprightTorso && horizReach > 0.42 && handDeltaY > -0.045 && handDeltaY < 0.09) {
            if (skel.spine2) {
              skel.spine2.getWorldPosition(hipPos);
              if (armShPos.y < hipPos.y - 0.025) {
                issues.push(
                  `${tag} (${side}): horizontal-arm shoulder sags below chest line (shY=${armShPos.y.toFixed(3)}m vs spine2Y=${hipPos.y.toFixed(3)}m)`,
                );
              }
            }
            if (armElPos.y < armShPos.y - 0.025) {
              issues.push(
                `${tag} (${side}): horizontal-arm elbow droops below shoulder (elY=${armElPos.y.toFixed(3)}m vs shY=${armShPos.y.toFixed(3)}m)`,
              );
            }
            if (armHdPos.y < armShPos.y - 0.045 || armHdPos.y > armShPos.y + 0.12) {
              issues.push(
                `${tag} (${side}): horizontal-arm hand misaligned with shoulder (hdY=${armHdPos.y.toFixed(3)}m vs shY=${armShPos.y.toFixed(3)}m)`,
              );
            }
          }
        }
      }

      for (const [name, { deg, tag }] of worstRom) {
        issues.push(`${tag}: ${name} exceeded anatomical ROM (${deg.toFixed(1)}deg)`);
      }
      if (worstAnkleSideways > 32) {
        issues.push(
          `${worstAnkleTag}: ankle bent sideways ${worstAnkleSideways.toFixed(1)}deg out of leg sagittal plane (max 32deg)`,
        );
      }
      if (worstElbowMisalignDeg > 35) {
        issues.push(
          `${worstElbowTag}: elbow bent ${worstElbowMisalignDeg.toFixed(1)}deg out of anatomical hinge plane (max 35deg)`,
        );
      }
    }

    expect(issues, issues.join('\n')).toEqual([]);
  });

  it('audits 3D capsule-to-capsule body-vs-limb self-clipping across all animations', () => {
    const rootGroup = new Group();
    const model = loadRealTrainerSkeleton();
    rootGroup.add(model);
    rootGroup.updateMatrixWorld(true);

    const restMap = new Map<Bone, BoneRestData>();
    const skel = bindAvatarSkeleton(model, rootGroup, restMap);
    const vectors: MannequinVectors = {
      vLHd: new Vector3(),
      vRHd: new Vector3(),
      vLKn: new Vector3(),
      vRKn: new Vector3(),
      vLAn: new Vector3(),
      vRAn: new Vector3(),
      vLTo: new Vector3(),
      vRTo: new Vector3(),
    };
    const applyPose = createAvatarPoseApplier(rootGroup, skel, restMap, vectors);

    // Exact 3D closest distance between line segments P0-P1 and Q0-Q1
    const u = new Vector3();
    const v = new Vector3();
    const w = new Vector3();
    const c1 = new Vector3();
    const c2 = new Vector3();
    const segDist = (p0: Vector3, p1: Vector3, q0: Vector3, q1: Vector3): number => {
      u.subVectors(p1, p0);
      v.subVectors(q1, q0);
      w.subVectors(p0, q0);
      const a = u.dot(u);
      const b = u.dot(v);
      const c = v.dot(v);
      const d = u.dot(w);
      const e = v.dot(w);
      const D = a * c - b * b;
      let sN: number;
      let sD = D;
      let tN: number;
      let tD = D;
      if (D < 1e-8) {
        sN = 0;
        sD = 1;
        tN = e;
        tD = c;
      } else {
        sN = b * e - c * d;
        tN = a * e - b * d;
        if (sN < 0) {
          sN = 0;
          tN = e;
          tD = c;
        } else if (sN > sD) {
          sN = sD;
          tN = e + b;
          tD = c;
        }
      }
      if (tN < 0) {
        tN = 0;
        if (-d < 0) sN = 0;
        else if (-d > a) sN = sD;
        else {
          sN = -d;
          sD = a;
        }
      } else if (tN > tD) {
        tN = tD;
        if (-d + b < 0) sN = 0;
        else if (-d + b > a) sN = sD;
        else {
          sN = -d + b;
          sD = a;
        }
      }
      const sc = Math.abs(sN) < 1e-8 ? 0 : sN / sD;
      const tc = Math.abs(tN) < 1e-8 ? 0 : tN / tD;
      c1.copy(p0).addScaledVector(u, sc);
      c2.copy(q0).addScaledVector(v, tc);
      return c1.distanceTo(c2);
    };

    const sp1 = new Vector3();
    const sp2 = new Vector3();
    const hd = new Vector3();
    const lHip = new Vector3();
    const rHip = new Vector3();
    const lKnee = new Vector3();
    const rKnee = new Vector3();
    const lAnk = new Vector3();
    const rAnk = new Vector3();
    const lThigh0 = new Vector3();
    const rThigh0 = new Vector3();
    const lShin0 = new Vector3();
    const rShin0 = new Vector3();
    const lElb = new Vector3();
    const rElb = new Vector3();
    const lHand = new Vector3();
    const rHand = new Vector3();

    const issues: string[] = [];
    const sampleSteps = 20;

    for (const animationId of ALL_3D_ANIMATION_IDS) {
      let worstMsg = '';
      let worstExcess = 0;
      const record = (msg: string, excess: number) => {
        if (excess > worstExcess) {
          worstExcess = excess;
          worstMsg = msg;
        }
      };

      for (let i = 0; i <= sampleSteps; i++) {
        const rawT = (i % sampleSteps) / sampleSteps;
        const { pose } = computeAnimation3DFrame(animationId, rawT);
        applyPose(pose, animationId);
        rootGroup.updateMatrixWorld(true);

        if (
          !skel.spine1 ||
          !skel.spine2 ||
          !skel.head ||
          !skel.leftUpLeg ||
          !skel.rightUpLeg ||
          !skel.leftKnee ||
          !skel.rightKnee ||
          !skel.leftAnkle ||
          !skel.rightAnkle ||
          !skel.leftForeArm ||
          !skel.rightForeArm ||
          !skel.leftHand ||
          !skel.rightHand
        ) {
          continue;
        }

        skel.spine1.getWorldPosition(sp1);
        skel.spine2.getWorldPosition(sp2);
        skel.head.getWorldPosition(hd);
        skel.leftUpLeg.getWorldPosition(lHip);
        skel.rightUpLeg.getWorldPosition(rHip);
        skel.leftKnee.getWorldPosition(lKnee);
        skel.rightKnee.getWorldPosition(rKnee);
        skel.leftAnkle.getWorldPosition(lAnk);
        skel.rightAnkle.getWorldPosition(rAnk);
        skel.leftForeArm.getWorldPosition(lElb);
        skel.rightForeArm.getWorldPosition(rElb);
        skel.leftHand.getWorldPosition(lHand);
        skel.rightHand.getWorldPosition(rHand);

        // Start thigh capsule at 35% down from hip socket to avoid pelvis-hip junction false positives
        lThigh0.lerpVectors(lHip, lKnee, 0.35);
        rThigh0.lerpVectors(rHip, rKnee, 0.35);
        lShin0.lerpVectors(lKnee, lAnk, 0.25);
        rShin0.lerpVectors(rKnee, rAnk, 0.25);

        const tag = `${animationId}@${rawT.toFixed(2)}`;

        // 1. Torso (spine1 -> spine2) vs mid-to-distal thighs
        const dTorsoL = segDist(sp1, sp2, lThigh0, lKnee);
        if (dTorsoL < 0.115) {
          record(
            `${tag}: torso clips into left thigh (dist=${dTorsoL.toFixed(3)}m < 0.115m)`,
            0.115 - dTorsoL,
          );
        }
        const dTorsoR = segDist(sp1, sp2, rThigh0, rKnee);
        if (dTorsoR < 0.115) {
          record(
            `${tag}: torso clips into right thigh (dist=${dTorsoR.toFixed(3)}m < 0.115m)`,
            0.115 - dTorsoR,
          );
        }

        // 2. Head vs mid-to-distal thighs
        const dHeadL = segDist(hd, hd, lThigh0, lKnee);
        if (dHeadL < 0.115) {
          record(
            `${tag}: head clips into left thigh (dist=${dHeadL.toFixed(3)}m < 0.115m)`,
            0.115 - dHeadL,
          );
        }
        const dHeadR = segDist(hd, hd, rThigh0, rKnee);
        if (dHeadR < 0.115) {
          record(
            `${tag}: head clips into right thigh (dist=${dHeadR.toFixed(3)}m < 0.115m)`,
            0.115 - dHeadR,
          );
        }

        // 3. Lower legs crossing / clipping into each other
        const dShins = segDist(lShin0, lAnk, rShin0, rAnk);
        if (dShins < 0.065) {
          record(
            `${tag}: shins clip into each other (dist=${dShins.toFixed(3)}m < 0.065m)`,
            0.065 - dShins,
          );
        }

        // 4. Forearms slicing through thighs
        const dArmLThighL = segDist(lElb, lHand, lThigh0, lKnee);
        if (dArmLThighL < 0.06) {
          record(
            `${tag}: left forearm clips into left thigh (dist=${dArmLThighL.toFixed(3)}m < 0.060m)`,
            0.06 - dArmLThighL,
          );
        }
        const dArmRThighR = segDist(rElb, rHand, rThigh0, rKnee);
        if (dArmRThighR < 0.06) {
          record(
            `${tag}: right forearm clips into right thigh (dist=${dArmRThighR.toFixed(3)}m < 0.060m)`,
            0.06 - dArmRThighR,
          );
        }
      }

      if (worstMsg) issues.push(worstMsg);
    }

    expect(issues, issues.join('\n')).toEqual([]);
  });

  it('builds low-poly Phase 10 stage environments (terrace, zen-loft, dark) within 60 FPS polygon budget', () => {
    const scene = new Scene();
    const tracker = createResourceTracker();
    const lights = {
      hemi: new HemisphereLight(),
      ambient: new AmbientLight(),
      key: new DirectionalLight(),
      fill: new DirectionalLight(),
      rim: new DirectionalLight(),
    };
    const darkRing = new Mesh(new CircleGeometry(1.2, 16), new MeshStandardMaterial());
    scene.add(darkRing);

    const env = createStageEnvironments(scene, tracker, lights, darkRing, 'terrace');
    expect(scene.background).not.toBeNull();
    expect(darkRing.visible).toBe(false);

    // Verify total static triangle budget across BOTH rooms combined stays ultra-lightweight (< 3500 tris)
    let totalTriangles = 0;
    scene.traverse((obj) => {
      if ((obj as Mesh).isMesh) {
        const geo = (obj as Mesh).geometry;
        const count = geo.index ? geo.index.count : (geo.attributes.position?.count ?? 0);
        totalTriangles += Math.floor(count / 3);
      }
    });
    expect(totalTriangles).toBeLessThan(3500);

    env.setTheme('zen-loft');
    expect(scene.background).not.toBeNull();
    expect(darkRing.visible).toBe(false);
    env.setWallExerciseActive(true);
    env.setWallExerciseActive(false);

    env.setTheme('dark');
    expect(scene.background).toBeNull();
    expect(darkRing.visible).toBe(true);

    env.dispose();
    tracker.disposeAll();
  });
});
