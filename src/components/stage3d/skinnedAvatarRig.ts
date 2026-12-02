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
  computeForearmTwistRad,
  computeRetargetFrame,
  solveAvatarLimbIK,
  type HandGripPose,
  type RigPose3D,
  type Vec3,
} from '../../engine/kinematics3d';
import type { MannequinVectors } from './mannequinRig';
import { applyContactGrounding } from './skinnedAvatarGrounding';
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

const FINGER_CURL_RAD = 1.05;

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
  let skel: BoundSkeleton | null = null;

  const restMap = new Map<Bone, BoneRestData>();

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
  const tmpChestDeltaQ = new Quaternion();
  const tmpHeadDeltaQ = new Quaternion();
  const tmpIdentityQ = new Quaternion();
  const tmpCurlQ = new Quaternion();
  const tmpLocalPos = new Vector3();
  const tmpBindDeltaQ = new Quaternion();
  const curlAxis = new Vector3(0, 0, 1);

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

  /** Apply a clamped axial supination/pronation twist around a forearm's world axis. */
  const applyForearmSupination = (
    foreArm: Bone | null,
    forearmDir: Vec3,
    targetAxis: Vec3,
  ): void => {
    if (!foreArm) return;
    foreArm.getWorldQuaternion(tmpCurrentWorldQ);
    tmpVx.set(0, 0, 1).applyQuaternion(tmpCurrentWorldQ);
    const twistRad = computeForearmTwistRad(
      forearmDir,
      { x: tmpVx.x, y: tmpVx.y, z: tmpVx.z },
      targetAxis,
      0.95,
    );
    if (Math.abs(twistRad) < 0.02) return;
    tmpDir.set(forearmDir.x, forearmDir.y, forearmDir.z).normalize();
    tmpDeltaWorldQ.setFromAxisAngle(tmpDir, twistRad * 0.65);
    tmpDesiredWorldQ.copy(tmpDeltaWorldQ).multiply(tmpCurrentWorldQ);
    if (foreArm.parent) {
      foreArm.parent.getWorldQuaternion(tmpParentWorldQ);
      tmpParentWorldInvQ.copy(tmpParentWorldQ).invert();
      foreArm.quaternion.copy(tmpParentWorldInvQ).multiply(tmpDesiredWorldQ);
    } else {
      foreArm.quaternion.copy(tmpDesiredWorldQ);
    }
    foreArm.updateMatrixWorld(true);
  };

  /**
   * Solve 2-bone IK directly with the avatar's measured arm lengths so a planted hand
   * stays locked onto its exact floor target without floating or sliding.
   */
  const solvePlantedArmIK = (
    upperBone: Bone | null,
    lowerBone: Bone | null,
    targetWorld: Vec3,
    len1: number,
    len2: number,
    poleDir: Vec3,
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
    alignBoneToWorldDir(upperBone, solved.upperDir);
    alignBoneToWorldDir(lowerBone, solved.lowerDir);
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
    if (elevation <= -0.35) {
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
    tmpDeltaWorldQ.slerp(tmpIdentityQ, 0.72);
    tmpDesiredWorldQ.copy(tmpDeltaWorldQ).multiply(tmpCurrentWorldQ);
    tmpParentWorldInvQ.copy(tmpParentWorldQ).invert();
    clavicle.quaternion.copy(tmpParentWorldInvQ).multiply(tmpDesiredWorldQ);
    clavicle.updateMatrixWorld(true);
  };

  const applyFingerPose = (grip: HandGripPose): void => {
    if (!skel) return;
    const angle = grip === 'closed-grip' ? FINGER_CURL_RAD : 0;
    for (const bone of skel.leftFingers) {
      const rest = restMap.get(bone);
      if (!rest) continue;
      if (angle === 0) bone.quaternion.copy(rest.restLocalQuat);
      else {
        tmpCurlQ.setFromAxisAngle(curlAxis, -angle);
        bone.quaternion.copy(rest.restLocalQuat).multiply(tmpCurlQ);
      }
    }
    for (const bone of skel.rightFingers) {
      const rest = restMap.get(bone);
      if (!rest) continue;
      if (angle === 0) bone.quaternion.copy(rest.restLocalQuat);
      else {
        tmpCurlQ.setFromAxisAngle(curlAxis, angle);
        bone.quaternion.copy(rest.restLocalQuat).multiply(tmpCurlQ);
      }
    }
  };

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

            skel = bindAvatarSkeleton(model, rootGroup, restMap);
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
      if (!ready || !skel?.hips) return;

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
      const chestQ = basisToQuat(frame.chestBasis, tmpDesiredWorldQ, tmpMat, tmpVx, tmpVy, tmpVz);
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
      const headQ = basisToQuat(frame.headBasis, tmpDesiredWorldQ, tmpMat, tmpVx, tmpVy, tmpVz);
      tmpHeadDeltaQ.copy(chestQ).invert().premultiply(headQ);
      if (skel.neck) {
        tmpDeltaWorldQ.copy(tmpIdentityQ).slerp(tmpHeadDeltaQ, 0.35);
        applyWorldDeltaToBone(skel.neck, tmpDeltaWorldQ);
      }
      if (skel.head) {
        tmpDeltaWorldQ.copy(tmpIdentityQ).slerp(tmpHeadDeltaQ, 0.65);
        applyWorldDeltaToBone(skel.head, tmpDeltaWorldQ);
      }

      // 4. Arms with upward-only clavicle sharing, avatar-length IK for planted hands & forearm supination
      alignClavicleForArm(
        skel.leftShoulder,
        skel.leftArm,
        frame.limbDirs.leftUpperArm,
        frame.chestBasis.up,
      );
      if (frame.contacts.leftHandPlanted) {
        solvePlantedArmIK(
          skel.leftArm,
          skel.leftForeArm,
          frame.contacts.leftHandTarget,
          skel.boneLengths.leftUpperArm,
          skel.boneLengths.leftForearm,
          frame.limbPoles.leftArm,
        );
      } else {
        alignBoneToWorldDir(skel.leftArm, frame.limbDirs.leftUpperArm);
        alignBoneToWorldDir(skel.leftForeArm, frame.limbDirs.leftForearm);
        if (frame.handGrip === 'closed-grip') {
          applyForearmSupination(
            skel.leftForeArm,
            frame.limbDirs.leftForearm,
            frame.leftDumbbellAxis,
          );
        }
      }

      alignClavicleForArm(
        skel.rightShoulder,
        skel.rightArm,
        frame.limbDirs.rightUpperArm,
        frame.chestBasis.up,
      );
      if (frame.contacts.rightHandPlanted) {
        solvePlantedArmIK(
          skel.rightArm,
          skel.rightForeArm,
          frame.contacts.rightHandTarget,
          skel.boneLengths.rightUpperArm,
          skel.boneLengths.rightForearm,
          frame.limbPoles.rightArm,
        );
      } else {
        alignBoneToWorldDir(skel.rightArm, frame.limbDirs.rightUpperArm);
        alignBoneToWorldDir(skel.rightForeArm, frame.limbDirs.rightForearm);
        if (frame.handGrip === 'closed-grip') {
          applyForearmSupination(
            skel.rightForeArm,
            frame.limbDirs.rightForearm,
            frame.rightDumbbellAxis,
          );
        }
      }

      // 5. Legs & flat-sole feet
      alignBoneToWorldDir(skel.leftUpLeg, frame.limbDirs.leftThigh);
      alignBoneToWorldDir(skel.leftKnee, frame.limbDirs.leftShin);
      alignBoneToWorldDir(skel.leftAnkle, frame.limbDirs.leftFoot, 0.75);

      alignBoneToWorldDir(skel.rightUpLeg, frame.limbDirs.rightThigh);
      alignBoneToWorldDir(skel.rightKnee, frame.limbDirs.rightShin);
      alignBoneToWorldDir(skel.rightAnkle, frame.limbDirs.rightFoot, 0.75);

      // 6. 2-pose hand grip + flat-palm contact on floor-supported hands
      applyFingerPose(frame.handGrip);
      const floorFwd = { x: frame.chestBasis.up.x, y: 0, z: frame.chestBasis.up.z };
      if (frame.contacts.leftHandPlanted && skel.leftHand) {
        alignBoneToWorldDir(skel.leftHand, floorFwd, 0.85);
      } else if (skel.leftHand) {
        const rest = restMap.get(skel.leftHand);
        if (rest) skel.leftHand.quaternion.copy(rest.restLocalQuat);
      }
      if (frame.contacts.rightHandPlanted && skel.rightHand) {
        alignBoneToWorldDir(skel.rightHand, floorFwd, 0.85);
      } else if (skel.rightHand) {
        const rest = restMap.get(skel.rightHand);
        if (rest) skel.rightHand.quaternion.copy(rest.restLocalQuat);
      }

      rootGroup.updateMatrixWorld(true);

      // 7. Explicit ContactMode grounding + universal floor-clipping guard + final planted-hand IK lock
      applyContactGrounding(rootGroup, skel, pose, frame, vectors, {
        tmpVx,
        tmpLocalPos,
        tmpDeltaWorldQ,
      });
      if (frame.contacts.leftHandPlanted) {
        solvePlantedArmIK(
          skel.leftArm,
          skel.leftForeArm,
          frame.contacts.leftHandTarget,
          skel.boneLengths.leftUpperArm,
          skel.boneLengths.leftForearm,
          frame.limbPoles.leftArm,
        );
      }
      if (frame.contacts.rightHandPlanted) {
        solvePlantedArmIK(
          skel.rightArm,
          skel.rightForeArm,
          frame.contacts.rightHandTarget,
          skel.boneLengths.rightUpperArm,
          skel.boneLengths.rightForearm,
          frame.limbPoles.rightArm,
        );
      }

      // 8. Sync live world palm/knee/ankle/toe vectors for propsRig
      syncPropVectors(vectors, skel, pose, frame);
    },
    vectors,
    dispose() {
      disposed = true;
      ready = false;
      skel = null;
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
