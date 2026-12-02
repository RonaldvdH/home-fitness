/**
 * Skinned 3D human trainer avatar rig (`public/models/trainer-male.glb`, ADR-0008).
 * Loads the Mixamo-named GLB lazily, retargets `RigPose3D` onto its humanoid skeleton
 * at 60 FPS with zero per-frame allocations, supports 2-pose hands (`closed-grip` vs `open-flat`),
 * and exposes live `MannequinVectors` so dumbbells/bands/roller snap to the trainer's hands & feet.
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
  disposeObjectTree,
  fetchTrainerGlbBuffer,
  findBone,
} from './skinnedAvatarLoader';

export interface SkinnedAvatarRig {
  isReady: () => boolean;
  setVisible: (visible: boolean) => void;
  applyPose: (pose: RigPose3D, animationType: AnimationId) => void;
  vectors: MannequinVectors;
  dispose: () => void;
}

interface BoneRestData {
  bone: Bone;
  restLocalQuat: Quaternion;
  restWorldQuat: Quaternion;
  restWorldDir: Vector3;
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

  // Named skeleton bone references
  let hipsBone: Bone | null = null;
  let spine1Bone: Bone | null = null;
  let spine2Bone: Bone | null = null;
  let neckBone: Bone | null = null;
  let headBone: Bone | null = null;
  let leftHandBone: Bone | null = null;
  let rightHandBone: Bone | null = null;
  let leftKneeBone: Bone | null = null;
  let rightKneeBone: Bone | null = null;
  let leftAnkleBone: Bone | null = null;
  let rightAnkleBone: Bone | null = null;
  let leftToeBone: Bone | null = null;
  let rightToeBone: Bone | null = null;

  const restMap = new Map<Bone, BoneRestData>();
  const limbChain: Array<{
    key: keyof ReturnType<typeof computeRetargetFrame>['limbDirs'];
    bone: Bone;
  }> = [];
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
  const tmpWorldPos = new Vector3();
  const curlAxis = new Vector3(0, 0, 1);

  const captureBoneRest = (
    bone: Bone | null,
    child: Bone | null,
    fallbackDir: Vec3,
  ): BoneRestData | null => {
    if (!bone) return null;
    const restLocalQuat = bone.quaternion.clone();
    const restWorldQuat = new Quaternion();
    bone.getWorldQuaternion(restWorldQuat);

    const headW = new Vector3();
    bone.getWorldPosition(headW);
    const restWorldDir = new Vector3(fallbackDir.x, fallbackDir.y, fallbackDir.z).normalize();
    if (child) {
      const childW = new Vector3();
      child.getWorldPosition(childW);
      if (childW.distanceToSquared(headW) > 1e-6) {
        restWorldDir.copy(childW).sub(headW).normalize();
      }
    }
    const data: BoneRestData = { bone, restLocalQuat, restWorldQuat, restWorldDir };
    restMap.set(bone, data);
    return data;
  };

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

  const alignBoneToWorldDir = (bone: Bone, targetDir: Vec3): void => {
    const rest = restMap.get(bone);
    if (!rest) return;
    if (bone.parent) {
      bone.parent.updateWorldMatrix(true, false);
      bone.parent.getWorldQuaternion(tmpParentWorldQ);
    } else {
      tmpParentWorldQ.identity();
    }
    // Current world quaternion if bone sits at its rest local rotation under its posed parent
    tmpCurrentWorldQ.copy(tmpParentWorldQ).multiply(rest.restLocalQuat);
    // Compute where the bone's rest world direction currently points under the posed parent
    tmpDeltaWorldQ.copy(rest.restWorldQuat).invert().premultiply(tmpCurrentWorldQ);
    tmpCurDir.copy(rest.restWorldDir).applyQuaternion(tmpDeltaWorldQ).normalize();
    tmpDir.set(targetDir.x, targetDir.y, targetDir.z).normalize();

    tmpDeltaWorldQ.setFromUnitVectors(tmpCurDir, tmpDir);
    tmpDesiredWorldQ.copy(tmpDeltaWorldQ).multiply(tmpCurrentWorldQ);
    tmpParentWorldInvQ.copy(tmpParentWorldQ).invert();
    bone.quaternion.copy(tmpParentWorldInvQ).multiply(tmpDesiredWorldQ);
    bone.updateMatrixWorld(true);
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

  // Start async load of trainer-male.glb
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
                  // Prevent Three.js from frustum-culling the skinned body during floor/lying poses
                  mesh.frustumCulled = false;
                }
              }
            });

            // Normalize height to match our ~1.72m rig so dumbbells, mat, and camera framing match
            rootGroup.add(model);
            rootGroup.updateMatrixWorld(true);

            hipsBone = findBone(model, 'Hips');
            const spineBone = findBone(model, 'Spine');
            spine1Bone = findBone(model, 'Spine1');
            spine2Bone = findBone(model, 'Spine2');
            neckBone = findBone(model, 'Neck');
            headBone = findBone(model, 'Head');
            const headTop = findBone(model, 'HeadTop_End');

            const leftArm = findBone(model, 'LeftArm');
            const leftForeArm = findBone(model, 'LeftForeArm');
            leftHandBone = findBone(model, 'LeftHand');
            const rightArm = findBone(model, 'RightArm');
            const rightForeArm = findBone(model, 'RightForeArm');
            rightHandBone = findBone(model, 'RightHand');

            const leftUpLeg = findBone(model, 'LeftUpLeg');
            leftKneeBone = findBone(model, 'LeftLeg');
            leftAnkleBone = findBone(model, 'LeftFoot');
            leftToeBone = findBone(model, 'LeftToeBase');

            const rightUpLeg = findBone(model, 'RightUpLeg');
            rightKneeBone = findBone(model, 'RightLeg');
            rightAnkleBone = findBone(model, 'RightFoot');
            rightToeBone = findBone(model, 'RightToeBase');

            if (hipsBone && leftAnkleBone) {
              const hipW = new Vector3();
              const ankleW = new Vector3();
              hipsBone.getWorldPosition(hipW);
              leftAnkleBone.getWorldPosition(ankleW);
              const rawHipHeight = Math.max(0.5, hipW.y);
              // Target standing pelvis height in RigPose3D is ~0.88m
              modelScale = 0.88 / rawHipHeight;
              model.scale.setScalar(modelScale);
              rootGroup.updateMatrixWorld(true);
            }

            // Capture rest pose data AFTER applying scale
            captureBoneRest(hipsBone, spineBone, { x: 0, y: 1, z: 0 });
            captureBoneRest(spineBone, spine1Bone, { x: 0, y: 1, z: 0 });
            captureBoneRest(spine1Bone, spine2Bone, { x: 0, y: 1, z: 0 });
            captureBoneRest(spine2Bone, neckBone, { x: 0, y: 1, z: 0 });
            captureBoneRest(neckBone, headBone, { x: 0, y: 1, z: 0 });
            captureBoneRest(headBone, headTop, { x: 0, y: 1, z: 0 });

            const registerLimb = (
              key: keyof ReturnType<typeof computeRetargetFrame>['limbDirs'],
              bone: Bone | null,
              child: Bone | null,
              fallback: Vec3,
            ) => {
              if (!bone) return;
              captureBoneRest(bone, child, fallback);
              limbChain.push({ key, bone });
            };

            registerLimb('leftUpperArm', leftArm, leftForeArm, { x: 0.7, y: -0.7, z: 0 });
            registerLimb('leftForearm', leftForeArm, leftHandBone, { x: 0.7, y: -0.7, z: 0 });
            registerLimb('rightUpperArm', rightArm, rightForeArm, { x: -0.7, y: -0.7, z: 0 });
            registerLimb('rightForearm', rightForeArm, rightHandBone, { x: -0.7, y: -0.7, z: 0 });

            registerLimb('leftThigh', leftUpLeg, leftKneeBone, { x: 0, y: -1, z: 0 });
            registerLimb('leftShin', leftKneeBone, leftAnkleBone, { x: 0, y: -1, z: 0 });
            registerLimb('leftFoot', leftAnkleBone, leftToeBone, { x: 0, y: -0.25, z: 0.97 });

            registerLimb('rightThigh', rightUpLeg, rightKneeBone, { x: 0, y: -1, z: 0 });
            registerLimb('rightShin', rightKneeBone, rightAnkleBone, { x: 0, y: -1, z: 0 });
            registerLimb('rightFoot', rightAnkleBone, rightToeBone, { x: 0, y: -0.25, z: 0.97 });

            // Optional finger curl bones (Meshy Mixamo template)
            for (const name of [
              'Bone_025',
              'Bone_024',
              'Bone_029',
              'LeftHandIndex1',
              'LeftHandMiddle1',
              'LeftHandRing1',
              'LeftHandPinky1',
            ]) {
              const b = findBone(model, name);
              if (b) {
                captureBoneRest(b, null, { x: 1, y: 0, z: 0 });
                leftFingerBones.push(b);
              }
            }
            for (const name of [
              'Bone_020',
              'Bone_019',
              'Bone_030',
              'RightHandIndex1',
              'RightHandMiddle1',
              'RightHandRing1',
              'RightHandPinky1',
            ]) {
              const b = findBone(model, name);
              if (b) {
                captureBoneRest(b, null, { x: -1, y: 0, z: 0 });
                rightFingerBones.push(b);
              }
            }

            loadedModel = model;
            ready = true;
            rootGroup.visible = desiredVisible;
            options.onReady?.();
            resolve();
          },
          (err) => {
            reject(err);
          },
        );
      });
    })
    .catch(() => {
      if (!disposed) {
        options.onError?.();
      }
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

      // 1. Reset pelvis to target world position and orientation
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

      // 2. Apply upper-torso twist/lean smoothly across Spine1 & Spine2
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

      // 3. Apply neck & head gaze smoothly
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

      // 4. Align all limb bones in strict top-down hierarchy order
      for (const entry of limbChain) {
        alignBoneToWorldDir(entry.bone, frame.limbDirs[entry.key]);
      }

      // 5. Apply 2-pose hand grip (`closed-grip` vs `open-flat`)
      applyFingerPose(frame.handGrip);

      rootGroup.updateMatrixWorld(true);

      // 6. Sync live world hand/knee/ankle/toe vectors for propsRig (dumbbells, band, roller)
      if (leftHandBone) leftHandBone.getWorldPosition(vectors.vLHd);
      else vectors.vLHd.set(pose.leftArm.hand.x, pose.leftArm.hand.y, pose.leftArm.hand.z);

      if (rightHandBone) rightHandBone.getWorldPosition(vectors.vRHd);
      else vectors.vRHd.set(pose.rightArm.hand.x, pose.rightArm.hand.y, pose.rightArm.hand.z);

      if (leftKneeBone) leftKneeBone.getWorldPosition(vectors.vLKn);
      else vectors.vLKn.set(pose.leftLeg.knee.x, pose.leftLeg.knee.y, pose.leftLeg.knee.z);

      if (rightKneeBone) rightKneeBone.getWorldPosition(vectors.vRKn);
      else vectors.vRKn.set(pose.rightLeg.knee.x, pose.rightLeg.knee.y, pose.rightLeg.knee.z);

      if (leftAnkleBone) leftAnkleBone.getWorldPosition(vectors.vLAn);
      else vectors.vLAn.set(pose.leftLeg.ankle.x, pose.leftLeg.ankle.y, pose.leftLeg.ankle.z);

      if (rightAnkleBone) rightAnkleBone.getWorldPosition(vectors.vRAn);
      else vectors.vRAn.set(pose.rightLeg.ankle.x, pose.rightLeg.ankle.y, pose.rightLeg.ankle.z);

      if (leftToeBone) leftToeBone.getWorldPosition(vectors.vLTo);
      else vectors.vLTo.set(pose.leftLeg.toe.x, pose.leftLeg.toe.y, pose.leftLeg.toe.z);

      if (rightToeBone) rightToeBone.getWorldPosition(vectors.vRTo);
      else vectors.vRTo.set(pose.rightLeg.toe.x, pose.rightLeg.toe.y, pose.rightLeg.toe.z);

      // Keep tmpWorldPos referenced for future grounding extensions if needed
      void tmpWorldPos;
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
      limbChain.length = 0;
      leftFingerBones.length = 0;
      rightFingerBones.length = 0;
    },
  };
}
