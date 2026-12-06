/**
 * Skinned 3D human trainer avatar rig (`public/models/trainer-male.glb`, Phase 9 / ADR-0008).
 * Loads the Mixamo-named GLB lazily, retargets `RigPose3D` using explicit ContactMode
 * contracts, avatar-length-aware 2-bone IK, clamped forearm supination, universal
 * floor-clipping prevention, 2-pose hands, and live prop sockets at 60 FPS.
 */

import {
  Bone,
  Group,
  Matrix4,
  Mesh,
  Quaternion,
  SkinnedMesh,
  Vector3,
  type Object3D,
  type Scene,
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { AnimationId } from '../../domain/schema';
import {
  computeRetargetFrame,
  solveAvatarLimbIK,
  type RigPose3D,
  type Vec3,
} from '../../engine/kinematics3d';
import type { MannequinVectors } from './mannequinRig';
import {
  applyContactGrounding,
  clampAvatarAboveFloor,
  solveMatClampedLegDirs,
} from './skinnedAvatarGrounding';
import {
  alignThighKneecap,
  alignUpperArmElbow,
  applyFingerPose,
  applyForearmTwist,
  clampBoneLocalRom,
  flattenFootToMat,
  resolveContactFootSpec,
} from './skinnedAvatarLimbs';
import {
  basisToQuat,
  bindAvatarSkeleton,
  disposeObjectTree,
  fetchTrainerGlbBuffer,
  syncPropVectors,
  type BoneRestData,
  type BoundSkeleton,
} from './skinnedAvatarLoader';

export interface SkinnedAvatarRig {
  isReady: () => boolean;
  setVisible: (visible: boolean) => void;
  applyPose: (pose: RigPose3D, animationType: AnimationId) => void;
  vectors: MannequinVectors;
  dispose: () => void;
}

export function createAvatarPoseApplier(
  rootGroup: Group,
  skel: BoundSkeleton,
  restMap: Map<Bone, BoneRestData>,
  vectors: MannequinVectors,
): (pose: RigPose3D, animationType: AnimationId) => void {
  // Reusable scratch math objects (zero per-frame allocations)
  const tmpMat = new Matrix4();
  const tmpVx = new Vector3();
  const tmpVy = new Vector3();
  const tmpVz = new Vector3();
  const tmpDir = new Vector3();
  const tmpCurDir = new Vector3();
  const tmpParentWorldQ = new Quaternion();
  const tmpParentWorldInvQ = new Quaternion();
  const tmpCurrentWorldQ = new Quaternion();
  const tmpDeltaWorldQ = new Quaternion();
  const tmpDesiredWorldQ = new Quaternion();
  const tmpTargetBasisQ = new Quaternion();
  const tmpChestQ = new Quaternion();
  const tmpHeadQ = new Quaternion();
  const tmpChestDeltaQ = new Quaternion();
  const tmpHeadDeltaQ = new Quaternion();
  const tmpIdentityQ = new Quaternion();
  const tmpLocalPos = new Vector3();
  const tmpBindDeltaQ = new Quaternion();

  const applyWorldDeltaToBone = (bone: Bone, worldDelta: Quaternion): void => {
    const rest = restMap.get(bone);
    if (!rest) return;
    if (bone.parent) {
      bone.parent.updateWorldMatrix(true, false);
      bone.parent.getWorldQuaternion(tmpParentWorldQ);
    } else {
      tmpParentWorldQ.identity();
    }
    tmpCurrentWorldQ.copy(tmpParentWorldQ).multiply(rest.restLocalQuat);
    tmpDesiredWorldQ.copy(worldDelta).multiply(tmpCurrentWorldQ);
    tmpParentWorldInvQ.copy(tmpParentWorldQ).invert();
    bone.quaternion.copy(tmpParentWorldInvQ).multiply(tmpDesiredWorldQ);
    bone.updateMatrixWorld(true);
  };

  const alignBoneToWorldDir = (bone: Bone | null, targetDir: Vec3, weight = 1): void => {
    if (!bone) return;
    const rest = restMap.get(bone);
    if (!rest) return;
    if (bone.parent) {
      bone.parent.updateWorldMatrix(true, false);
      bone.parent.getWorldQuaternion(tmpParentWorldQ);
    } else {
      tmpParentWorldQ.identity();
    }
    tmpCurrentWorldQ.copy(tmpParentWorldQ).multiply(rest.restLocalQuat);
    tmpBindDeltaQ.copy(rest.restWorldQuat).invert().premultiply(tmpCurrentWorldQ);
    tmpCurDir.copy(rest.restWorldDir).applyQuaternion(tmpBindDeltaQ).normalize();
    tmpDir.set(targetDir.x, targetDir.y, targetDir.z).normalize();

    const dot = tmpCurDir.dot(tmpDir);
    if (dot < -0.999) {
      tmpVx.set(0, 0, 1);
      if (Math.abs(tmpCurDir.z) > 0.9) tmpVx.set(0, 1, 0);
      tmpVx.cross(tmpCurDir).normalize();
      tmpDeltaWorldQ.setFromAxisAngle(tmpVx, Math.PI * weight);
    } else {
      tmpDeltaWorldQ.setFromUnitVectors(tmpCurDir, tmpDir);
      if (weight < 1) {
        tmpDeltaWorldQ.slerp(tmpIdentityQ, 1 - weight);
      }
    }

    tmpDesiredWorldQ.copy(tmpDeltaWorldQ).multiply(tmpCurrentWorldQ);
    tmpParentWorldInvQ.copy(tmpParentWorldQ).invert();
    bone.quaternion.copy(tmpParentWorldInvQ).multiply(tmpDesiredWorldQ);
    bone.updateMatrixWorld(true);
  };

  /**
   * Solve 2-bone IK with the avatar's measured arm lengths and smoothly blend with FK
   * via `plantWeight` (0..1) so lifting/landing hands never teleport.
   */
  const solvePlantedArmIK = (
    upperBone: Bone | null,
    lowerBone: Bone | null,
    targetWorld: Vec3,
    len1: number,
    len2: number,
    poleDir: Vec3,
    fkUpper: Vec3,
    fkLower: Vec3,
    plantWeight: number,
  ): void => {
    if (!upperBone || !lowerBone) return;
    upperBone.getWorldPosition(tmpLocalPos);
    const solved = solveAvatarLimbIK(
      { x: tmpLocalPos.x, y: tmpLocalPos.y, z: tmpLocalPos.z },
      targetWorld,
      len1,
      len2,
      poleDir,
    );
    const w = plantWeight;
    const upperDir =
      w >= 0.999
        ? solved.upperDir
        : {
            x: fkUpper.x + (solved.upperDir.x - fkUpper.x) * w,
            y: fkUpper.y + (solved.upperDir.y - fkUpper.y) * w,
            z: fkUpper.z + (solved.upperDir.z - fkUpper.z) * w,
          };
    const lowerDir =
      w >= 0.999
        ? solved.lowerDir
        : {
            x: fkLower.x + (solved.lowerDir.x - fkLower.x) * w,
            y: fkLower.y + (solved.lowerDir.y - fkLower.y) * w,
            z: fkLower.z + (solved.lowerDir.z - fkLower.z) * w,
          };
    alignBoneToWorldDir(upperBone, upperDir);
    alignUpperArmElbow(upperBone, restMap.get(upperBone)?.restWorldQuat, upperDir, poleDir);
    alignBoneToWorldDir(lowerBone, lowerDir);
  };

  /**
   * Share ~28% of UPWARD upper-arm elevation with the clavicle (`LeftShoulder`/`RightShoulder`).
   * Never depress clavicles downward when arms hang at rest (prevents arms clipping into hips/torso).
   */
  const alignClavicleForArm = (
    clavicle: Bone | null,
    upperArm: Bone | null,
    targetArmDir: Vec3,
    chestUp: Vec3,
  ): void => {
    if (!clavicle || !upperArm) return;
    const armRest = restMap.get(upperArm);
    const clavRest = restMap.get(clavicle);
    if (!armRest || !clavRest) return;

    const elevation =
      targetArmDir.x * chestUp.x + targetArmDir.y * chestUp.y + targetArmDir.z * chestUp.z;
    const clavWeight =
      elevation <= -0.4 ? 0 : elevation >= 0.2 ? 0.28 : 0.28 * ((elevation + 0.4) / 0.6);
    if (clavWeight <= 0.001) {
      clavicle.quaternion.copy(clavRest.restLocalQuat);
      clavicle.updateMatrixWorld(true);
      return;
    }

    if (clavicle.parent) {
      clavicle.parent.updateWorldMatrix(true, false);
      clavicle.parent.getWorldQuaternion(tmpParentWorldQ);
    } else {
      tmpParentWorldQ.identity();
    }
    tmpCurrentWorldQ.copy(tmpParentWorldQ).multiply(clavRest.restLocalQuat);
    tmpBindDeltaQ.copy(clavRest.restWorldQuat).invert().premultiply(tmpCurrentWorldQ);
    tmpCurDir.copy(armRest.restWorldDir).applyQuaternion(tmpBindDeltaQ).normalize();
    tmpDir.set(targetArmDir.x, targetArmDir.y, targetArmDir.z).normalize();

    tmpDeltaWorldQ.setFromUnitVectors(tmpCurDir, tmpDir);
    tmpDeltaWorldQ.slerp(tmpIdentityQ, 1 - clavWeight);
    tmpDesiredWorldQ.copy(tmpDeltaWorldQ).multiply(tmpCurrentWorldQ);
    tmpParentWorldInvQ.copy(tmpParentWorldQ).invert();
    clavicle.quaternion.copy(tmpParentWorldInvQ).multiply(tmpDesiredWorldQ);
    clavicle.updateMatrixWorld(true);
  };

  return function applyPose(pose: RigPose3D, animationType: AnimationId): void {
    if (!skel.hips) return;

    const frame = computeRetargetFrame(pose, animationType, skel.boneLengths);
    rootGroup.position.set(0, 0, 0);
    rootGroup.quaternion.identity();
    rootGroup.updateMatrixWorld(true);

    // 1. Position & orient pelvis
    const pelvisQ = basisToQuat(frame.pelvisBasis, tmpTargetBasisQ, tmpMat, tmpVx, tmpVy, tmpVz);
    if (skel.hips.parent) {
      skel.hips.parent.updateWorldMatrix(true, false);
      tmpLocalPos.set(frame.pelvisPosition.x, frame.pelvisPosition.y, frame.pelvisPosition.z);
      skel.hips.parent.worldToLocal(tmpLocalPos);
      skel.hips.position.copy(tmpLocalPos);
    } else {
      skel.hips.position.set(
        frame.pelvisPosition.x,
        frame.pelvisPosition.y,
        frame.pelvisPosition.z,
      );
    }
    applyWorldDeltaToBone(skel.hips, pelvisQ);

    // 2. Upper-torso twist/lean across Spine1 & Spine2
    const chestQ = basisToQuat(frame.chestBasis, tmpChestQ, tmpMat, tmpVx, tmpVy, tmpVz);
    tmpChestDeltaQ.copy(pelvisQ).invert().premultiply(chestQ);
    if (skel.spine1) {
      tmpDeltaWorldQ.copy(tmpIdentityQ).slerp(tmpChestDeltaQ, 0.4);
      applyWorldDeltaToBone(skel.spine1, tmpDeltaWorldQ);
    }
    if (skel.spine2) {
      tmpDeltaWorldQ.copy(tmpIdentityQ).slerp(tmpChestDeltaQ, 0.6);
      applyWorldDeltaToBone(skel.spine2, tmpDeltaWorldQ);
    }

    // 3. Neck & head gaze
    const headQ = basisToQuat(frame.headBasis, tmpHeadQ, tmpMat, tmpVx, tmpVy, tmpVz);
    tmpHeadDeltaQ.copy(chestQ).invert().premultiply(headQ);
    if (skel.neck) {
      tmpDeltaWorldQ.copy(tmpIdentityQ).slerp(tmpHeadDeltaQ, 0.35);
      applyWorldDeltaToBone(skel.neck, tmpDeltaWorldQ);
    }
    if (skel.head) {
      tmpDeltaWorldQ.copy(tmpIdentityQ).slerp(tmpHeadDeltaQ, 0.65);
      applyWorldDeltaToBone(skel.head, tmpDeltaWorldQ);
    }

    // 4. Arms with upward-only clavicle sharing, smooth IK/FK blend & forearm supination
    const poseArmSide = (isLeft: boolean, postGroundOnly = false) => {
      if (!skel) return;
      const clav = isLeft ? skel.leftShoulder : skel.rightShoulder;
      const upper = isLeft ? skel.leftArm : skel.rightArm;
      const lower = isLeft ? skel.leftForeArm : skel.rightForeArm;
      const fkUpper = isLeft ? frame.limbDirs.leftUpperArm : frame.limbDirs.rightUpperArm;
      const fkLower = isLeft ? frame.limbDirs.leftForearm : frame.limbDirs.rightForearm;
      const planted = isLeft ? frame.contacts.leftHandPlanted : frame.contacts.rightHandPlanted;
      const weight = isLeft
        ? frame.contacts.leftHandPlantWeight
        : frame.contacts.rightHandPlantWeight;
      const target = isLeft ? frame.contacts.leftHandTarget : frame.contacts.rightHandTarget;
      const len1 = isLeft ? skel.boneLengths.leftUpperArm : skel.boneLengths.rightUpperArm;
      const len2 = isLeft ? skel.boneLengths.leftForearm : skel.boneLengths.rightForearm;
      const pole = isLeft ? frame.limbPoles.leftArm : frame.limbPoles.rightArm;
      const dbAxis = isLeft ? frame.leftDumbbellAxis : frame.rightDumbbellAxis;

      if (!postGroundOnly) alignClavicleForArm(clav, upper, fkUpper, frame.chestBasis.up);
      if (planted) {
        solvePlantedArmIK(upper, lower, target, len1, len2, pole, fkUpper, fkLower, weight);
      } else if (!postGroundOnly) {
        alignBoneToWorldDir(upper, fkUpper);
        alignUpperArmElbow(
          upper,
          upper ? restMap.get(upper)?.restWorldQuat : undefined,
          fkUpper,
          pole,
        );
        alignBoneToWorldDir(lower, fkLower);
        if (frame.handGrip === 'closed-grip') applyForearmTwist(lower, fkLower, dbAxis);
      }
    };
    poseArmSide(true);
    poseArmSide(false);

    // 5. Legs (with knee-facing thigh twist) & contact-aware flat-mat feet
    const poseLegSide = (isLeft: boolean) => {
      const up = isLeft ? skel.leftUpLeg : skel.rightUpLeg;
      const knee = isLeft ? skel.leftKnee : skel.rightKnee;
      const ankle = isLeft ? skel.leftAnkle : skel.rightAnkle;
      const toe = isLeft ? skel.leftToe : skel.rightToe;
      const thighDir = isLeft ? frame.limbDirs.leftThigh : frame.limbDirs.rightThigh;
      const shinDir = isLeft ? frame.limbDirs.leftShin : frame.limbDirs.rightShin;
      const footDir = isLeft ? frame.limbDirs.leftFoot : frame.limbDirs.rightFoot;
      const pole = isLeft ? frame.limbPoles.leftLeg : frame.limbPoles.rightLeg;
      const footPlanted = isLeft ? frame.contacts.leftFootPlanted : frame.contacts.rightFootPlanted;

      alignBoneToWorldDir(up, thighDir);
      alignThighKneecap(up, up ? restMap.get(up)?.restWorldQuat : undefined, thighDir, pole);
      alignBoneToWorldDir(knee, shinDir);
      const clamped = solveMatClampedLegDirs(
        skel,
        frame.contactMode,
        pose.prop.kind === 'foam-roller',
        isLeft,
        thighDir,
        shinDir,
        pole,
      );
      if (clamped && (clamped.thighDir !== thighDir || clamped.shinDir !== shinDir)) {
        alignBoneToWorldDir(up, clamped.thighDir);
        alignThighKneecap(
          up,
          up ? restMap.get(up)?.restWorldQuat : undefined,
          clamped.thighDir,
          pole,
        );
        alignBoneToWorldDir(knee, clamped.shinDir);
      }
      const foot = resolveContactFootSpec(
        frame.contactMode,
        clamped ? clamped.shinDir : shinDir,
        footDir,
        footPlanted || Boolean(clamped?.nearMat),
      );
      if (foot.flattenDir) flattenFootToMat(ankle, toe, foot.flattenDir);
      else alignBoneToWorldDir(ankle, foot.dir, foot.weight);
      clampBoneLocalRom(
        ankle,
        ankle ? restMap.get(ankle)?.restLocalQuat : undefined,
        foot.maxRomRad,
      );
    };
    poseLegSide(true);
    poseLegSide(false);

    // 6. 2-pose hand grip + smoothly blended flat-palm contact on floor-supported hands
    applyFingerPose(skel, restMap, frame.handGrip);
    const floorFwd = { x: frame.chestBasis.up.x, y: 0, z: frame.chestBasis.up.z };
    const applyWrist = (hand: Bone | null, w: number) => {
      if (!hand) return;
      if (w > 0.01) alignBoneToWorldDir(hand, floorFwd, 0.85 * w);
      else {
        const rest = restMap.get(hand);
        if (rest) hand.quaternion.copy(rest.restLocalQuat);
      }
    };
    applyWrist(skel.leftHand, frame.contacts.leftHandPlantWeight);
    applyWrist(skel.rightHand, frame.contacts.rightHandPlantWeight);

    rootGroup.updateMatrixWorld(true);

    // 7. Explicit ContactMode grounding + final planted-hand IK lock + universal floor-clipping guard
    applyContactGrounding(rootGroup, skel, pose, frame, vectors, {
      tmpVx,
      tmpLocalPos,
      tmpDeltaWorldQ,
    });
    poseArmSide(true, true);
    poseArmSide(false, true);
    clampAvatarAboveFloor(rootGroup, skel, tmpLocalPos, pose.prop);

    // 8. Sync live world palm/knee/ankle/toe vectors for propsRig
    syncPropVectors(vectors, skel, pose, frame);
  };
}

export function createSkinnedAvatarRig(
  scene: Scene,
  options: {
    initialVisible: boolean;
    onReady?: () => void;
    onError?: () => void;
  },
): SkinnedAvatarRig {
  const rootGroup = new Group();
  rootGroup.visible = false;
  scene.add(rootGroup);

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

  let ready = false;
  let disposed = false;
  let desiredVisible = options.initialVisible;
  let loadedModel: Object3D | null = null;
  let applyPoseFn: ((pose: RigPose3D, animationType: AnimationId) => void) | null = null;
  const restMap = new Map<Bone, BoneRestData>();

  fetchTrainerGlbBuffer()
    .then((buffer) => {
      if (disposed) return;
      const loader = new GLTFLoader();
      return new Promise<void>((resolve, reject) => {
        loader.parse(
          buffer.slice(0),
          '',
          (gltf) => {
            if (disposed) {
              disposeObjectTree(gltf.scene);
              resolve();
              return;
            }
            const model = gltf.scene;
            model.traverse((obj) => {
              if ((obj as Mesh).isMesh) {
                const mesh = obj as Mesh;
                mesh.castShadow = true;
                mesh.receiveShadow = true;
                if ((mesh as SkinnedMesh).isSkinnedMesh) {
                  mesh.frustumCulled = false;
                }
              }
            });

            rootGroup.add(model);
            rootGroup.updateMatrixWorld(true);

            const skel = bindAvatarSkeleton(model, rootGroup, restMap);
            applyPoseFn = createAvatarPoseApplier(rootGroup, skel, restMap, vectors);
            loadedModel = model;
            ready = true;
            rootGroup.visible = desiredVisible;
            options.onReady?.();
            resolve();
          },
          (err) => reject(err),
        );
      });
    })
    .catch(() => {
      if (!disposed) options.onError?.();
    });

  return {
    isReady: () => ready,
    setVisible(visible: boolean) {
      desiredVisible = visible;
      rootGroup.visible = ready && visible;
    },
    applyPose(pose: RigPose3D, animationType: AnimationId) {
      if (!ready || !applyPoseFn) return;
      applyPoseFn(pose, animationType);
    },
    vectors,
    dispose() {
      disposed = true;
      ready = false;
      applyPoseFn = null;
      if (loadedModel) {
        disposeObjectTree(loadedModel);
        rootGroup.remove(loadedModel);
        loadedModel = null;
      }
      scene.remove(rootGroup);
      restMap.clear();
    },
  };
}
