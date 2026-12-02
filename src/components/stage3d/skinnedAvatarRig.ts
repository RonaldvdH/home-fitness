/**
 * Skinned 3D human trainer avatar rig (`public/models/trainer-male.glb`, ADR-0008).
 * Loads the Mixamo-named GLB lazily, retargets `RigPose3D` onto its humanoid skeleton
 * at 60 FPS with zero per-frame allocations, supports clavicle elevation sharing,
 * twist-stabilized limbs, flat-sole foot alignment, 2-pose hands, and live prop sockets.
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
  type HandGripPose,
  type RigPose3D,
  type Vec3,
} from '../../engine/kinematics3d';
import type { MannequinVectors } from './mannequinRig';
import {
  basisToQuat,
  captureBoneRest,
  disposeObjectTree,
  fetchTrainerGlbBuffer,
  findBone,
  syncPropVectors,
  type BoneRestData,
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
  let modelScale = 1.0;
  let restSoleOffsetY = 0.032;

  // Named skeleton bone references
  let hipsBone: Bone | null = null;
  let spine1Bone: Bone | null = null;
  let spine2Bone: Bone | null = null;
  let neckBone: Bone | null = null;
  let headBone: Bone | null = null;
  let leftShoulderBone: Bone | null = null;
  let rightShoulderBone: Bone | null = null;
  let leftArmBone: Bone | null = null;
  let rightArmBone: Bone | null = null;
  let leftForeArmBone: Bone | null = null;
  let rightForeArmBone: Bone | null = null;
  let leftHandBone: Bone | null = null;
  let rightHandBone: Bone | null = null;
  let leftUpLegBone: Bone | null = null;
  let rightUpLegBone: Bone | null = null;
  let leftKneeBone: Bone | null = null;
  let rightKneeBone: Bone | null = null;
  let leftAnkleBone: Bone | null = null;
  let rightAnkleBone: Bone | null = null;
  let leftToeBone: Bone | null = null;
  let rightToeBone: Bone | null = null;

  const restMap = new Map<Bone, BoneRestData>();
  const leftFingerBones: Bone[] = [];
  const rightFingerBones: Bone[] = [];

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

  const capture = (
    bone: Bone | null,
    child: Bone | null,
    fallbackDir: Vec3,
    overrideRestDir?: Vec3,
  ) => captureBoneRest(restMap, bone, child, fallbackDir, overrideRestDir);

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

  /**
   * Align a bone so its rest world direction points along `targetDir`,
   * optionally blending only `weight` (0..1) of the swing (used for clavicle elevation sharing).
   */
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
    // World rotation change of this bone from bind pose due to parent chain
    tmpBindDeltaQ.copy(rest.restWorldQuat).invert().premultiply(tmpCurrentWorldQ);
    tmpCurDir.copy(rest.restWorldDir).applyQuaternion(tmpBindDeltaQ).normalize();
    tmpDir.set(targetDir.x, targetDir.y, targetDir.z).normalize();

    const dot = tmpCurDir.dot(tmpDir);
    if (dot < -0.999) {
      // Anti-parallel: pick an orthogonal axis so quaternion never flips unpredictably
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
   * Share ~28% of upper-arm elevation/reach with the clavicle (`LeftShoulder`/`RightShoulder`)
   * so raising arms overhead or sideways never pinches the armpit/lat mesh.
   */
  const alignClavicleForArm = (
    clavicle: Bone | null,
    upperArm: Bone | null,
    targetArmDir: Vec3,
  ): void => {
    if (!clavicle || !upperArm) return;
    const armRest = restMap.get(upperArm);
    const clavRest = restMap.get(clavicle);
    if (!armRest || !clavRest) return;

    if (clavicle.parent) {
      clavicle.parent.updateWorldMatrix(true, false);
      clavicle.parent.getWorldQuaternion(tmpParentWorldQ);
    } else {
      tmpParentWorldQ.identity();
    }
    // Compare where the upper arm would point under the current chest vs targetArmDir
    tmpCurrentWorldQ.copy(tmpParentWorldQ).multiply(clavRest.restLocalQuat);
    tmpBindDeltaQ.copy(clavRest.restWorldQuat).invert().premultiply(tmpCurrentWorldQ);
    tmpCurDir.copy(armRest.restWorldDir).applyQuaternion(tmpBindDeltaQ).normalize();
    tmpDir.set(targetArmDir.x, targetArmDir.y, targetArmDir.z).normalize();

    tmpDeltaWorldQ.setFromUnitVectors(tmpCurDir, tmpDir);
    // Apply only 28% of the shoulder swing to the clavicle
    tmpDeltaWorldQ.slerp(tmpIdentityQ, 0.72);
    tmpDesiredWorldQ.copy(tmpDeltaWorldQ).multiply(tmpCurrentWorldQ);
    tmpParentWorldInvQ.copy(tmpParentWorldQ).invert();
    clavicle.quaternion.copy(tmpParentWorldInvQ).multiply(tmpDesiredWorldQ);
    clavicle.updateMatrixWorld(true);
  };

  const applyFingerPose = (grip: HandGripPose): void => {
    const angle = grip === 'closed-grip' ? FINGER_CURL_RAD : 0;
    for (const bone of leftFingerBones) {
      const rest = restMap.get(bone);
      if (!rest) continue;
      if (angle === 0) {
        bone.quaternion.copy(rest.restLocalQuat);
      } else {
        tmpCurlQ.setFromAxisAngle(curlAxis, -angle);
        bone.quaternion.copy(rest.restLocalQuat).multiply(tmpCurlQ);
      }
    }
    for (const bone of rightFingerBones) {
      const rest = restMap.get(bone);
      if (!rest) continue;
      if (angle === 0) {
        bone.quaternion.copy(rest.restLocalQuat);
      } else {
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

            hipsBone = findBone(model, 'Hips');
            const spineBone = findBone(model, 'Spine');
            spine1Bone = findBone(model, 'Spine1');
            spine2Bone = findBone(model, 'Spine2');
            neckBone = findBone(model, 'Neck');
            headBone = findBone(model, 'Head');
            const headTop = findBone(model, 'HeadTop_End');

            leftShoulderBone = findBone(model, 'LeftShoulder');
            leftArmBone = findBone(model, 'LeftArm');
            leftForeArmBone = findBone(model, 'LeftForeArm');
            leftHandBone = findBone(model, 'LeftHand');

            rightShoulderBone = findBone(model, 'RightShoulder');
            rightArmBone = findBone(model, 'RightArm');
            rightForeArmBone = findBone(model, 'RightForeArm');
            rightHandBone = findBone(model, 'RightHand');

            leftUpLegBone = findBone(model, 'LeftUpLeg');
            leftKneeBone = findBone(model, 'LeftLeg');
            leftAnkleBone = findBone(model, 'LeftFoot');
            leftToeBone = findBone(model, 'LeftToeBase');

            rightUpLegBone = findBone(model, 'RightUpLeg');
            rightKneeBone = findBone(model, 'RightLeg');
            rightAnkleBone = findBone(model, 'RightFoot');
            rightToeBone = findBone(model, 'RightToeBase');

            if (hipsBone && leftToeBone) {
              const hipW = new Vector3();
              const toeW = new Vector3();
              hipsBone.getWorldPosition(hipW);
              leftToeBone.getWorldPosition(toeW);
              const rawHipHeight = Math.max(0.5, hipW.y);
              modelScale = 0.88 / rawHipHeight;
              model.scale.setScalar(modelScale);
              rootGroup.updateMatrixWorld(true);
              leftToeBone.getWorldPosition(toeW);
              restSoleOffsetY = Math.max(0.015, toeW.y);
            }

            // Capture rest pose AFTER applying scale
            capture(hipsBone, spineBone, { x: 0, y: 1, z: 0 });
            capture(spineBone, spine1Bone, { x: 0, y: 1, z: 0 });
            capture(spine1Bone, spine2Bone, { x: 0, y: 1, z: 0 });
            capture(spine2Bone, neckBone, { x: 0, y: 1, z: 0 });
            capture(neckBone, headBone, { x: 0, y: 1, z: 0 });
            capture(headBone, headTop, { x: 0, y: 1, z: 0 });

            capture(leftShoulderBone, leftArmBone, { x: 1, y: 0, z: 0 });
            capture(leftArmBone, leftForeArmBone, { x: 0.7, y: -0.7, z: 0 });
            capture(leftForeArmBone, leftHandBone, { x: 0.7, y: -0.7, z: 0 });

            capture(rightShoulderBone, rightArmBone, { x: -1, y: 0, z: 0 });
            capture(rightArmBone, rightForeArmBone, { x: -0.7, y: -0.7, z: 0 });
            capture(rightForeArmBone, rightHandBone, { x: -0.7, y: -0.7, z: 0 });

            capture(leftUpLegBone, leftKneeBone, { x: 0, y: -1, z: 0 });
            capture(leftKneeBone, leftAnkleBone, { x: 0, y: -1, z: 0 });
            // Shoe sole sits flat along +Z in bind pose (even though ankle->toe slopes down -43 deg)
            capture(leftAnkleBone, leftToeBone, { x: 0, y: 0, z: 1 }, { x: 0, y: 0, z: 1 });

            capture(rightUpLegBone, rightKneeBone, { x: 0, y: -1, z: 0 });
            capture(rightKneeBone, rightAnkleBone, { x: 0, y: -1, z: 0 });
            capture(rightAnkleBone, rightToeBone, { x: 0, y: 0, z: 1 }, { x: 0, y: 0, z: 1 });

            for (const name of ['Bone_025', 'Bone_024', 'Bone_029']) {
              const b = findBone(model, name);
              if (b) {
                capture(b, null, { x: 1, y: 0, z: 0 });
                leftFingerBones.push(b);
              }
            }
            for (const name of ['Bone_020', 'Bone_019', 'Bone_030']) {
              const b = findBone(model, name);
              if (b) {
                capture(b, null, { x: -1, y: 0, z: 0 });
                rightFingerBones.push(b);
              }
            }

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
      if (!ready || !hipsBone) return;

      const frame = computeRetargetFrame(pose, animationType);
      rootGroup.position.set(0, 0, 0);
      rootGroup.updateMatrixWorld(true);

      // 1. Position & orient pelvis
      const pelvisQ = basisToQuat(frame.pelvisBasis, tmpTargetBasisQ, tmpMat, tmpVx, tmpVy, tmpVz);
      if (hipsBone.parent) {
        hipsBone.parent.updateWorldMatrix(true, false);
        tmpLocalPos.set(frame.pelvisPosition.x, frame.pelvisPosition.y, frame.pelvisPosition.z);
        hipsBone.parent.worldToLocal(tmpLocalPos);
        hipsBone.position.copy(tmpLocalPos);
      } else {
        hipsBone.position.set(
          frame.pelvisPosition.x,
          frame.pelvisPosition.y,
          frame.pelvisPosition.z,
        );
      }
      applyWorldDeltaToBone(hipsBone, pelvisQ);

      // 2. Upper-torso twist/lean across Spine1 & Spine2
      const chestQ = basisToQuat(frame.chestBasis, tmpDesiredWorldQ, tmpMat, tmpVx, tmpVy, tmpVz);
      tmpChestDeltaQ.copy(pelvisQ).invert().premultiply(chestQ);
      if (spine1Bone) {
        tmpDeltaWorldQ.copy(tmpIdentityQ).slerp(tmpChestDeltaQ, 0.4);
        applyWorldDeltaToBone(spine1Bone, tmpDeltaWorldQ);
      }
      if (spine2Bone) {
        tmpDeltaWorldQ.copy(tmpIdentityQ).slerp(tmpChestDeltaQ, 0.6);
        applyWorldDeltaToBone(spine2Bone, tmpDeltaWorldQ);
      }

      // 3. Neck & head gaze
      const headQ = basisToQuat(frame.headBasis, tmpDesiredWorldQ, tmpMat, tmpVx, tmpVy, tmpVz);
      tmpHeadDeltaQ.copy(chestQ).invert().premultiply(headQ);
      if (neckBone) {
        tmpDeltaWorldQ.copy(tmpIdentityQ).slerp(tmpHeadDeltaQ, 0.35);
        applyWorldDeltaToBone(neckBone, tmpDeltaWorldQ);
      }
      if (headBone) {
        tmpDeltaWorldQ.copy(tmpIdentityQ).slerp(tmpHeadDeltaQ, 0.65);
        applyWorldDeltaToBone(headBone, tmpDeltaWorldQ);
      }

      // 4. Arms with clavicle load-sharing so shoulders stay smooth
      alignClavicleForArm(leftShoulderBone, leftArmBone, frame.limbDirs.leftUpperArm);
      alignBoneToWorldDir(leftArmBone, frame.limbDirs.leftUpperArm);
      alignBoneToWorldDir(leftForeArmBone, frame.limbDirs.leftForearm);

      alignClavicleForArm(rightShoulderBone, rightArmBone, frame.limbDirs.rightUpperArm);
      alignBoneToWorldDir(rightArmBone, frame.limbDirs.rightUpperArm);
      alignBoneToWorldDir(rightForeArmBone, frame.limbDirs.rightForearm);

      // 5. Legs & flat-sole feet
      alignBoneToWorldDir(leftUpLegBone, frame.limbDirs.leftThigh);
      alignBoneToWorldDir(leftKneeBone, frame.limbDirs.leftShin);
      alignBoneToWorldDir(leftAnkleBone, frame.limbDirs.leftFoot, 0.75);

      alignBoneToWorldDir(rightUpLegBone, frame.limbDirs.rightThigh);
      alignBoneToWorldDir(rightKneeBone, frame.limbDirs.rightShin);
      alignBoneToWorldDir(rightAnkleBone, frame.limbDirs.rightFoot, 0.75);

      // 6. 2-pose hand grip
      applyFingerPose(frame.handGrip);

      rootGroup.updateMatrixWorld(true);

      // 7. Grounding pass: keep lowest foot/toe flush with mat on standing exercises
      if (leftToeBone && rightToeBone) {
        leftToeBone.getWorldPosition(vectors.vLTo);
        rightToeBone.getWorldPosition(vectors.vRTo);
        const currentLowestSoleY = Math.min(vectors.vLTo.y, vectors.vRTo.y) - restSoleOffsetY;
        const targetLowestY = Math.max(0, frame.lowestSupportY);
        if (Math.abs(currentLowestSoleY - targetLowestY) < 0.25) {
          rootGroup.position.y += targetLowestY - currentLowestSoleY;
          rootGroup.updateMatrixWorld(true);
        }
      }

      // 8. Sync live world palm/knee/ankle/toe vectors for propsRig
      syncPropVectors(
        vectors,
        {
          leftHand: leftHandBone,
          rightHand: rightHandBone,
          leftKnee: leftKneeBone,
          rightKnee: rightKneeBone,
          leftAnkle: leftAnkleBone,
          rightAnkle: rightAnkleBone,
          leftToe: leftToeBone,
          rightToe: rightToeBone,
        },
        pose,
        frame,
      );
    },
    vectors,
    dispose() {
      disposed = true;
      ready = false;
      if (loadedModel) {
        disposeObjectTree(loadedModel);
        rootGroup.remove(loadedModel);
        loadedModel = null;
      }
      scene.remove(rootGroup);
      restMap.clear();
      leftFingerBones.length = 0;
      rightFingerBones.length = 0;
    },
  };
}
