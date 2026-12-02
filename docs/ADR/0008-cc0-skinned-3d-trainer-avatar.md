# ADR-0008: Skinned 3D Trainer Avatar Retargeted from `RigPose3D`

- **Status**: Accepted
- **Date**: 2026-12-01

## Context

`ADR-0002` established a pure procedural Three.js mannequin driven by DOM-free 3D joint kinematics (`src/engine/kinematics3d/`). While the capsule mannequin clearly communicates active muscle groups, users also want a realistic, athletic 3D human trainer on the workout stage—without losing the ability to author new exercises purely in TypeScript or violating public GitHub repository redistribution licenses.

## Decision

1. **Permissive Public-GitHub-Safe 3D Asset Policy**:
   - The trainer `.glb` (`public/models/trainer-male.glb`) must use a permissive open license (**CC0 1.0** or **CC BY 4.0**, with attribution documented in `public/models/LICENSE.md`).
   - Proprietary or non-redistributable assets (e.g., Adobe Mixamo character/animation files, Daz3D, MetaHuman, AGPL-output generators) are prohibited in this public repository.
   - Commit `scripts/optimize-trainer-glb.py` alongside `public/models/LICENSE.md` so any future model updates can be stripped, normalized, and WebP-compressed reproducibly.

2. **Pure `RigPose3D` → Humanoid Bone Retargeting**:
   - Keep all 30+ exercises driven exclusively by `src/engine/kinematics3d/`.
   - Add a pure, DOM/WebGL-free retargeting module (`src/engine/kinematics3d/retarget.ts`) that converts `RigPose3D` joint positions and anatomical frames into humanoid bone target directions/frames and resolves between 2 hand poses (`closed-grip` for dumbbells/elastic bands, `open-flat` for planks/wall/mat work).
   - Validate finite directions, unit axes, and hand-pose selection across every `AnimationId` in Vitest.

3. **Three.js Skinned Rig + Instant Mannequin Fallback**:
   - Load `trainer-male.glb` lazily inside `src/components/stage3d/skinnedAvatarRig.ts` (`GLTFLoader`) so the initial entry JS bundle stays within the 55 kB gzip budget.
   - Render pure realistic PBR skin on the Trainer Model (no colored muscle glow) and make it the default 3D mode, while preserving `mannequinRig.ts` as both an instant loading/error fallback and a 1-tap **Muscle Map Mannequin** option in Settings (`avatarStyle: 'trainer' | 'mannequin'`).

4. **Offline-First PWA Precaching**:
   - Keep `trainer-male.glb` compact (**~2.1 MB**, 2K WebP PBR textures, no Draco WASM needed) and raise Workbox `maximumFileSizeToCacheInBytes` to `6 MiB` in `vite.config.ts` so installed PWAs automatically precache `trainer-male.glb` on update.

## Consequences

- Every existing and future exercise authored in `src/engine/kinematics3d/` automatically animates the realistic 3D trainer with zero per-exercise animation files.
- 100% offline PWA reliability and legally clean public GitHub redistribution (CC BY 4.0 with Meshy AI attribution).
- Initial PWA update downloads ~2.1 MB once for the cached `.glb`, while the initial JS entry bundle remains unaffected.
