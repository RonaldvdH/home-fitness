# Product & Engineering Roadmap — Home Fitness Studio

This document is the authoritative, repo-resident development roadmap for **Home Fitness Studio** (built and maintained primarily by AI coding agents). Every phase below defines **User Value**, **Technical Scope**, **Data/Contract Changes**, and **Mandatory Automated Quality Guardrails** that must pass before the phase is considered complete.

> **For AI Agents**: Before implementing any phase, read the relevant Architecture Decision Records in [`docs/ADR/`](./ADR/) and follow [`AGENTS.md`](../AGENTS.md). Every phase ships on a dedicated feature branch via PR with all CI checks green, and updates the phase status table below upon completion.

---

## Roadmap Overview & Status

| Phase         | Name                                  | Primary Outcome                                                                                                                                                                    | Status        |
| ------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| **Phase 0**   | Stabilized Foundation                 | Preact + TypeScript, `AppDataV3`, drift-free timer + Wake Lock + voice cues, offline PWA, GitHub Pages CI/CD, 1-screen New Workout overlay with tag-driven variation               | **Completed** |
| **Phase 1**   | AI Quality Guardrail Foundation       | Repo-enforced Playwright viewport/overflow tests (Galaxy Z Flip 360px + desktop), `oxlint --deny-warnings`, pure-domain import boundary checks, bundle-size budget                 | **Completed** |
| **Phase 2**   | Flip Phone Flex / Floor Mode          | Auto-detected foldable split (`vertical-viewport-segments: 2`) + manual 1-tap Floor Mode toggle: top half full-bleed animation + giant timer, bottom half thumb controls & cues    | **Completed** |
| **Phase 3**   | Workout Spaces & Expanded Equipment   | Schema v4 (`spaces[]`, `requiredEquipment[]`, `styles[]`), named Spaces in New Workout overlay, expanded catalog for elastic bands, wall, floor/mat, foam roller, bodyweight       | **Completed** |
| **Phase 4**   | Real-Time 3D Exercise Demonstrator    | Lazy-loaded Three.js WebGL stylized 3D mannequin with mat/wall/props, true 3D joint biomechanics, auto camera angles + touch-to-orbit, graceful 2D SVG fallback                    | **Completed** |
| **Phase 4.5** | Production Hardening & Modularization | Error boundaries, offline assets/E2E, modular domain/engine/stage3d/state/UI splits (<=500 lines/file), `useStoreSelector` render isolation, `ActiveModal` union (`ADR-0007`)      | **Completed** |
| **Phase 5**   | Pilates & Mobility / Recovery Track   | Workout Style selector (`Strength`, `Pilates`, `Mobility`) in New Workout overlay, partner-friendly Pilates/mat/roller/band catalog, slower breath-paced tempo cues                | **Completed** |
| **Phase 6**   | Progression & Delight Polish          | Streaks/weekly history heatmap from ISO `history[]`, gentle weight-progression nudges per Space, refined breath/transition audio chimes, optional sync via `StorageAdapter`        | **Completed** |
| **Phase 7**   | v1.0 Stability, Resilience & Polish   | Split Cool-Down stretches (`2 × 30s`), 2h mid-workout checkpoint recovery, 6s Undo toasts (Delete/Reset), live Offline/Wake-Lock status, PWA install UX, v1.0 E2E/a11y polish      | **Completed** |
| **Phase 8**   | Weekly Workout Planner & Reminders    | Balanced weekly schedule generator (preferred weekdays, style & Space aware, per-day override), flexible-week completion tracking, 1-tap `.ics` calendar export, Today's Plan chip | **Completed** |
| **Phase 9**   | 3D Avatar Contact-Accurate IK Polish  | Explicit `ContactMode` per animation, avatar-length-aware 2-bone IK for planted limbs, clamped forearm supination, universal floor-clipping clamp & 45-animation contact audit     | **Completed** |
| **Phase 10**  | Procedural 3D Stage Environments      | Low-poly procedural 3D environments (`Sunlit Terrace` default, `Zen Loft`, `Dark Studio`) with 0 KB CanvasTextures, dynamic lighting presets & Settings selector                   | **Completed** |

---

## Operational Principles: Token, Build-Minute & Rule Efficiency

Because this repository is AI-developed and hosted on GitHub's free tier:

1. **Shift-Left & Zero-Token Rule Checking**:
   - Enforce architectural rules with deterministic scripts and Vitest tests (`pnpm typecheck`, `pnpm lint`, `pnpm fmt:check`, `pnpm test`, `pnpm check:budget`) rather than repetitive manual LLM audits.
   - AI agents must run fast local checks before pushing so GitHub Actions is never burned on trial-and-error retries.
2. **GitHub Actions Build-Minute Efficiency**:
   - Cancel superseded CI runs automatically (`concurrency: { cancel-in-progress: true }`).
   - Skip full build/deploy CI on pure documentation edits (`docs/**`, `**/*.md`).
   - Cache `pnpm` store and Playwright Chromium binaries (`~/.cache/ms-playwright`), install **Chromium only** (`--project=chromium`), and run Playwright only when UI/layout/E2E paths change.
3. **Strict Architecture, Pragmatic Exceptions**:
   - Enforce architectural boundaries strictly; allow documented 1-off trivial exceptions in [`docs/EXCEPTIONS.md`](./EXCEPTIONS.md) so future AI agents never repeatedly re-flag decided items.
   - Follow the 3-option resolution protocol in [`AGENTS.md`](../AGENTS.md): **1. Refactor to comply** -> **2. Document new pattern or approved 1-off exception** -> **3. Stop & escalate recurring friction**.
4. **Standardized UI Primitives (`shadcn` + Base UI)**:
   - Never hand-roll reusable interactive primitives (dialogs, sheets, switches, selects, tabs, toggle groups); generate them via `shadcn` + Base UI into `src/components/ui/` per [`ADR-0005`](./ADR/0005-shadcn-base-ui-component-primitives.md).

---

## Phase 1 — AI Quality Guardrail Foundation

### Goal & User Value

Make the repository self-governing so every future AI-authored feature automatically validates architectural compliance, mobile layout integrity (Galaxy Z Flip unfolded ~360px), and bundle efficiency—while minimizing CI build minutes and AI token overhead.

### Scope

1. **Strict Zero-Warning Lint Policy**:
   - Update `pnpm lint` to `oxlint --deny-warnings` so warnings cannot accumulate across AI PRs.
2. **Automated Architectural & Repo-Rule Tests** (`tests/architecture.test.ts`):
   - Deterministic Vitest check enforcing repo rules on every PR at zero LLM token cost:
     - `src/domain/` and `src/engine/` never import from `src/components/`, `src/services/`, `src/state/`, or `preact`, and never reference DOM/storage globals (`window`, `document`, `localStorage`).
     - Supports explicit documented allowlist references (`EX-xxx` in [`docs/EXCEPTIONS.md`](./EXCEPTIONS.md)) only for approved non-architectural exceptions.
3. **Catalog & Tag Contract Tests** (`tests/catalog.contract.test.ts`):
   - Validate every built-in exercise has a unique `id`, valid `animationType`, non-empty `muscleGroups` and `durations`, ≥ 3 non-empty `steps`, and a non-empty `tip`.
4. **Build-Minute-Efficient Playwright E2E & Mobile Overflow Suite** (`e2e/` + `playwright.config.ts` + CI job):
   - Chromium-only (`--project=chromium`), with cached Playwright browser binary in CI and path filtering so E2E runs only when UI/styles/HTML/E2E/config files change.
   - Asserts zero console/page errors, **zero horizontal overflow** (`document.documentElement.scrollWidth <= window.innerWidth`) at Galaxy Z Flip unfolded (`360×800`), standard phone (`390×844`), and desktop (`1280×800`), plus core New Workout + preview + modal flows.
5. **Bundle Size Budget Check** (`scripts/check-bundle-budget.mjs`):
   - Verify after `pnpm build` that the initial entry JS chunk stays under a strict gzipped ceiling (`<= 55 kB` gzip), forcing heavy Phase 4 subsystems (Three.js) to stay lazy-loaded in an async chunk.

### Mandatory Guardrails & Definition of Done

- Fast local gate (`pnpm check`: `typecheck` + `lint --deny-warnings` + `fmt:check` + `test` + `build` + `check:budget`) runs in seconds and passes with 0 errors and 0 warnings.
- `pnpm test:e2e` passes in CI when UI paths change, with cached Chromium and `cancel-in-progress: true` enabled.
- Any layout change causing horizontal scroll on a 360px viewport or violating pure-domain boundaries fails CI automatically.

---

## Phase 2 — Flip Phone Flex / Floor Mode

### Goal & User Value

Allow placing a Galaxy Z Flip half-folded (~90°–110°) on the floor beside a workout mat so the **top half** acts as an effortless eye-level display and the **bottom half** acts as an accessible flat control deck. (See [`ADR-0003`](./ADR/0003-foldable-flex-mode-layout.md).)

### Scope

1. **Flex Mode Detection + Manual Override** (`src/services/foldable.ts`):
   - Auto-detect foldable tabletop posture using `@media (vertical-viewport-segments: 2)` / `window.matchMedia('(vertical-viewport-segments: 2)')`.
   - Provide a 1-tap manual **Floor Mode** toggle button in `HeaderBar` (works in every Android browser including Ecosia/WebViews that don't expose Viewport Segments API).
   - Persist preference optionally or keep session-scoped with clear "Exit Floor Mode" button.
2. **Dedicated Split-Screen Layout** (`src/components/FlexWorkoutView.tsx`):
   - **Top Segment** (`height: env(viewport-segment-height 0 0, 50dvh)`):
     - Full-bleed exercise animation stage (maximum readability from the floor)
     - High-contrast giant countdown timer + phase badge + live rep/movement cue overlaid cleanly without obscuring the athlete
   - **Bottom Segment** (`height: env(viewport-segment-height 0 1, 50dvh)`):
     - Oversized touch transport controls (`Prev`, giant `Start/Pause`, `Next`, `Reset`)
     - Active exercise title + current key form tip
     - Compact `Up Next` card + quick Mute / Voice / Exit Floor Mode toggles
3. **Scroll Lock & Viewport Polish**:
   - In Floor Mode, lock the view to `100dvh` with zero page scroll so tapping the bottom half never shifts the top-half visual.

### Mandatory Guardrails & Definition of Done

- Unit tests for foldable media-query detection & manual toggle state transitions.
- Playwright E2E test at `360×780` toggling **Floor Mode**: asserts zero vertical/horizontal overflow, top half contains animation + countdown within top 50% of viewport, bottom half contains transport controls within bottom 50% of viewport.

---

## Phase 3 — Workout Spaces & Expanded Equipment Catalog

### Goal & User Value

Let users define named **Workout Spaces** (e.g., `"Home Gym"`, `"Living Room"`, `"Travel"`) with the exact equipment and surfaces available there, and expand the exercise catalog to include **elastic/resistance bands**, **wall**, **floor/mat**, **foam roller**, and **bodyweight** exercises. (See [`ADR-0004`](./ADR/0004-spaces-equipment-and-workout-styles.md).)

### Scope

1. **Schema Evolution (`schemaVersion: 4`)** (`src/domain/schema.ts`):
   - Introduce `EquipmentTag = 'dumbbells' | 'bands' | 'wall' | 'floor' | 'foam-roller' | 'kettlebell'` (`[]` = standing bodyweight).
   - Introduce `WorkoutStyle = 'strength' | 'pilates' | 'mobility'` (added now so Phase 5 requires zero breaking schema migration!).
   - Introduce `WorkoutSpace`:
     ```ts
     export interface WorkoutSpace {
       id: string;
       name: string;
       availableEquipment: EquipmentTag[];
       dumbbellWeightKg: number; // Drives dynamic weight labels in 2D/3D!
     }
     ```
   - Add `spaces: WorkoutSpace[]` and `activeSpaceId: string` to `AppDataV4`, with automatic lossless migration from `AppDataV3` (creating sensible default spaces: `"Home Gym"`, `"Living Room"`, `"Travel"`).
   - Extend `Exercise` with `requiredEquipment: EquipmentTag[]` and `styles: WorkoutStyle[]` (inferred automatically on migration from legacy exercises).
2. **Spaces UI & Integration into 1-Screen New Workout Overlay**:
   - Add a compact **Space Selector** row at the top of `NewWorkoutModal` (e.g., `Home Gym`, `Living Room`, `Travel` + quick gear icon to edit/add a Space).
   - Generator filters strictly by `activeSpace.availableEquipment ⊇ exercise.requiredEquipment` in addition to `durations` and `muscleGroups`, and automatically substitutes the Space's `dumbbellWeightKg` into dumbbell exercises.
   - Add `SpacesModal` (or inline drawer in Settings/New Workout) to add, rename, edit equipment checkboxes, and set dumbbell weight per Space.
3. **Expanded Exercise Catalog & Procedural Animations**:
   - Add curated exercises + animations for:
     - **Elastic / Resistance Bands**: Band Pull-Aparts, Banded Rows, Banded Glute Kickbacks, Banded Bicep Curls
     - **Wall**: Wall Sits, Wall Push-Ups, Wall Angels (mobility)
     - **Floor / Mat (Bodyweight)**: Push-Ups, Bird-Dogs, Dead Bugs, Superman Holds
     - **Foam Roller**: Thoracic Spine Extensions, Quad/IT-Band Roll, Glute Roll, Roller Core Dead Bugs

### Mandatory Guardrails & Definition of Done

- `tests/schema.test.ts`: full v2 -> v3 -> v4 migration tests + corrupt-data recovery.
- `tests/presets.test.ts`: matrix test proving **every** `(Default Space × Duration × Muscle Group)` only returns exercises whose `requiredEquipment` is a subset of `Space.availableEquipment`, and gracefully explains/handles empty equipment combinations.
- Playwright E2E test switching Space in New Workout overlay (e.g., `"Travel"` with no dumbbells -> confirms zero dumbbell exercises appear in the generated circuit).

---

## Phase 4 — Real-Time 3D Exercise Demonstrator (Three.js)

### Goal & User Value

Upgrade the visual demonstrator from 2D stick-figure SVG to a smooth, real-time **3D procedural gym stage** using Three.js with a stylized articulated 3D mannequin, mat/wall environment, realistic 3D props (dumbbells, elastic bands, foam roller), true 3D joint rotations (including authentic wrist supination, torso rotation, and depth), automatic best camera angle per exercise, and optional touch-to-orbit. (See [`ADR-0002`](./ADR/0002-procedural-3d-mannequin-demonstrator.md).)

### Scope

1. **Pure 3D Kinematics Engine** (`src/engine/kinematics3d.ts` — zero DOM/WebGL imports):
   - Define typed `RigPose3D` (pelvis position/rotation, spine/chest/head Euler rotations, bilateral shoulder/elbow/wrist/hip/knee/ankle joint rotations, active props + attachment targets, and recommended `CameraPreset`).
   - Implement clean 3D pose evaluators for all catalog animations, sharing the same `getSmoothCycle(t)` easing and rep cues.
2. **Lazy-Loaded Three.js Renderer Component** (`src/components/Stage3D.tsx` + `src/engine/threeScene.ts`):
   - Dynamically imported (`import('./Stage3D')`) so initial app boot & bundle budget stay tiny.
   - Procedural stylized 3D mannequin (capsule limbs, sphere joints, clear torso/head silhouette, subtle rim lighting & floor shadow on a dark slate mat + optional wall backdrop).
   - Dynamic 3D props bound to the active exercise & Space:
     - Dumbbells (with crisp texture/badge reflecting Space `dumbbellWeightKg`)
     - Elastic resistance band (curved dynamic tube stretching between anchor/hands/feet)
     - Foam roller cylinder positioned accurately under thoracic spine / legs / hips
     - Wall plane automatically faded in for wall exercises (`wall-sit`, `wall-pushup`, `wall-angels`)
   - Smooth camera interpolation between exercise camera presets (`front`, `side`, `three-quarter`, `floor-low`) + lightweight touch-drag orbit with a 1-tap "Reset View" button.
   - Automatic `document.hidden` rAF pause, proper GPU geometry/material/renderer disposal on unmount, and clean automatic fallback to `AthleteSvg` if WebGL context creation fails or is disabled.
3. **Unified Demonstrator Seam** (`src/components/ExerciseDemonstrator.tsx`):
   - Single component consumed by both `WorkoutStage` and `FlexWorkoutView` (works seamlessly in Flex / Floor Mode!).

### Mandatory Guardrails & Definition of Done

- Pure unit tests (`tests/kinematics3d.test.ts`) verifying every animation's `RigPose3D` across `t ∈ [0, 1]` produces finite rotations/positions, valid joint angle ranges, valid prop specs, and non-floor-clipping pelvis/foot heights.
- Initial entry bundle size stays within the Phase 1 budget (Three.js verified in a separate async chunk).
- Playwright E2E test verifies canvas renders without WebGL/console errors (and verifies graceful 2D fallback when WebGL is mocked unavailable).

---

## Phase 5 — Pilates & Mobility / Recovery Track (Partner Onboarding)

### Goal & User Value

Onboard your partner cleanly on their own phone by introducing **Pilates** and **Mobility / Recovery** workout styles—complete with slower breath-paced tempos, gentle breathing cues, and a dedicated mat/foam-roller/band Pilates exercise library.

### Scope

1. **Workout Style Selector in New Workout Overlay**:
   - Add a sleek compact pill switcher at the top of `NewWorkoutModal`: `Strength` | `Pilates` | `Mobility` (remembers last chosen style per device so your partner's phone defaults straight to `Pilates` once picked!).
   - Preset timing adapts naturally per style:
     - `Strength`: energetic HIIT/circuit intervals (`35–45s` work / `15–20s` rest)
     - `Pilates`: slower controlled flow (`45–50s` work / `10–15s` smooth transition, slower `0.7x` animation cadence by default)
     - `Mobility`: unhurried holds & foam rolling (`45–60s` per move / `10s` transition)
2. **Breath-Paced Coaching Cues**:
   - Optional `breathCue` phases (`Inhale Prepare`, `Exhale Engage`) on Pilates & Mobility animations, reflected cleanly in the live stage cue pill and optional calm voice guidance.
3. **Curated Pilates & Mobility Exercise Catalog + 3D Animations**:
   - Pilates Mat & Props: The Hundred, Single-Leg Stretch, Pilates Shoulder Bridge, Swan Prep, Side-Lying Leg Lifts, Spine Twist, Banded Clam Shells, Foam Roller Core March, Swimming.
   - Mobility / Recovery: Cat-Cow, Thoracic Foam Roller Opener, World's Greatest Stretch, Wall Angels, Child's Pose Breathing.

### Mandatory Guardrails & Definition of Done

- Catalog contract tests verify every Pilates & Mobility exercise has valid `styles`, `requiredEquipment`, `muscleGroups`, `durations`, and valid 3D + 2D fallback animations.
- Preset matrix tests confirm `(Style × Space × Duration × Muscle Group)` builds valid circuits (with smart UX feedback if a Space lacks equipment for a chosen style).
- Playwright E2E test verifying selecting `Pilates` in New Workout persists across reload and runs with breath cues.

---

## Phase 6 — Progression & Delight Polish (Future Horizon)

### Goal & User Value

Reward consistency and guide gentle progression over weeks while preserving the zero-account, offline-first ethos.

### Scope

- **History Insights & Consistency Calendar**: Weekly workout streak, minutes trained, muscle-group balance summary, and calendar dots computed purely from ISO `history[]` (`SessionRecord.completedAt`).
- **Gentle Weight Progression Nudges**: After repeated completions in a Space, optionally suggest bumping the Space's dumbbell weight (e.g., `5kg -> 6kg` or `7.5kg`).
- **Refined Audio Themes**: Soft chime/breath cues option for Pilates/Mobility alongside classic interval beeps.
- **Optional Future Sync**: Because all persistence flows through [`StorageAdapter`](../src/services/storage.ts), encrypted export or opt-in cloud sync can still be added later without touching domain or UI code.

---

## Phase 8 — Weekly Workout Planner & Zero-Backend Reminders

### Goal & User Value

Help users stay consistent week-over-week by generating a personalized, balanced weekly workout schedule tailored to their preferred training days, workout style, and Space equipment—with reliable OS-level reminders via recurring `.ics` calendar export and a 1-tap **Today's Plan** launcher, all while staying 100% offline-first with zero backend server.

### Scope

- **PR A — Pure Weekly Plan Engine, Persistence & `.ics` Calendar Generator**:
  1. **Schema & Persistence**: Backwards-compatible optional `weeklyPlan` in `AppDataV4` (`src/domain/schema.ts` + `src/domain/normalizers.ts`), persisted via `StorageAdapter` and included in JSON backup/restore.
  2. **Pure Planner Engine** (`src/domain/planner.ts` — zero DOM/Preact imports):
     - Auto-generates balanced weekly splits for 1–7 preferred weekdays (respecting `WorkoutStyle` and duration), with clean per-day override (`focus`, `style`, `durationMin`).
     - Flexible-week progress tracker (`completedCount / targetCount`, `completedWeekdays`, `todaysPlan`, `isTodayCompleted`) derived purely from ISO `history[]`.
     - Pure RFC 5545 `.ics` calendar builder (`RRULE:FREQ=WEEKLY;BYDAY=...` + 15-min `VALARM`) plus thin browser download service (`src/services/calendarExport.ts`).
  3. **Store Actions & Unit Tests**: `setWeeklyPlan`, `updatePlannedDay`, `clearWeeklyPlan` in `WorkoutStore` + pure contract tests in `tests/planner.test.ts`.
- **PR B — `History | Weekly Plan` UI, Per-Day Launcher & Stage "Today's Plan" Chip**:
  1. **Tabbed `HistoryModal`**: Add `History` | `Weekly Plan` tabs with `src/components/history/WeeklyPlanPanel.tsx` (weekday chips, default duration & reminder time, balanced schedule with per-day override, 1-tap **Start** per day, and **Add to Calendar (.ics)**).
  2. **Today's Plan Launcher**: Compact 1-tap chip on the stage routine strip when today is scheduled & not yet completed (zero new header buttons, preserving the decluttered main page).
  3. **Tests**: Component + Playwright `360x800` E2E coverage.

### Mandatory Guardrails & Definition of Done

- `src/domain/planner.ts` stays 100% pure (zero DOM/Preact imports; verified by `tests/architecture.test.ts`).
- Every file under `src/` stays ≤ 500 lines.
- Pure unit tests (`tests/planner.test.ts`) verify balanced splits (1–6 days × styles), per-day overrides, flexible-week completion, schema round-trip, and valid RFC 5545 `.ics` output.

---

## Phase 9 — 3D Skinned Avatar Contact-Accurate IK & Floor-Clipping Polish

### Goal & User Value

Eliminate floating hands, sliding feet, and floor-clipping across all 45+ exercises on the realistic skinned 3D trainer (`public/models/trainer-male.glb`, [`ADR-0008`](./ADR/0008-cc0-skinned-3d-trainer-avatar.md)) by adapting retargeting directly to the avatar's measured bone lengths and explicit per-exercise contact contracts.

### Scope

1. **Explicit `ContactMode` Registry** (`src/engine/kinematics3d/contactModes.ts`):
   - Replace posture heuristics with an exhaustive `Record<AnimationId, ContactMode>` (`feet-planted`, `hands-and-toes`, `hands-and-knees`, `supine-back`, `seated-mat`, `prone-floor`, `side-lying`, `lunge-floor`) so TypeScript enforces a contact contract on every current and future animation.
2. **Avatar-Length-Aware 2-Bone IK & Proportional Pelvis Scaling** (`src/engine/kinematics3d/retarget.ts`, `src/components/stage3d/skinnedAvatarLoader.ts`, `src/components/stage3d/skinnedAvatarRig.ts`):
   - Measure the loaded avatar's real scaled bone lengths (`upperArm`, `forearm`, `thigh`, `shin`, `restSoleOffsetY`) once in `bindAvatarSkeleton`.
   - Scale pelvis height by the avatar's arm/leg reach ratio for floor-anchored poses and solve pure `solveAvatarLimbIK` directly from the avatar's world shoulder position to exact floor hand targets so planted hands stay locked in X/Y/Z without floating or drifting.
3. **Clamped Forearm Supination & Universal Floor-Clipping Guard** (`src/components/stage3d/skinnedAvatarGrounding.ts`):
   - Add smooth clamped axial forearm twist (`computeForearmTwistRad`) from `dumbbellAxis` for curls, presses, and rows.
   - Apply explicit ContactMode root grounding (standing ankle pinning, prone hand-anchor + toe-pivot, mat-resting flush alignment that preserves foam-roller clearance) plus a universal `computeMinAvatarSurfaceY >= 0` clamp across all joints.
4. **Automated 45-Animation Ground-Contact Audit** (`tests/retarget3d.test.ts`):
   - Pure deterministic forward-kinematics + avatar-IK simulator (`simulateAvatarContacts`) auditing all 45 animations × 4 cycle phases (`180` poses) against real `trainer-male.glb` bone proportions (`TRAINER_MALE_BONE_LENGTHS`) for zero floor clipping (`y >= -0.015`) and `<= 2–2.5 cm` planted contact accuracy.

### Mandatory Guardrails & Definition of Done

- `src/engine/kinematics3d/contactModes.ts` and `retarget.ts` remain 100% pure (zero DOM/Preact/Three.js imports).
- Every file under `src/` stays ≤ 500 lines (`tests/architecture.test.ts`).
- `pnpm check` (including 45-animation contact audit & 55 kB entry JS budget) and `pnpm test:e2e` pass with zero errors or warnings.

---

## Phase 10 — Procedural 3D Stage Environments (`Sunlit Terrace`, `Zen Loft`, `Dark Studio`)

### Goal & User Value

Replace the plain black void behind the 3D trainer with inviting, zero-download procedural 3D environments—defaulting to a bright **Sunlit Terrace** (cedar deck, blue sky dome, sunlit lawn & distant hills, terracotta snake plant) alongside a cozy dark-mode-friendly **Zen Loft** (walnut planks, plaster wall, instanced oak wood slats, terracotta plant & pebbles) and classic **Dark Studio**—while keeping 60 FPS smoothness and zero extra asset download size.

### Scope

1. **Procedural CanvasTextures (`src/components/stage3d/stageTextures.ts`)**:
   - Deterministic `512×512` wood plank textures (`cedar`, `walnut`), `256×256` warm plaster, sunlit grass lawn, and clear blue sky gradient (`< 1.5 MB` GPU RAM, `0 KB` network download).
2. **Switchable Low-Poly Environments (`src/components/stage3d/stageEnvironments.ts`)**:
   - ~900–1,400 static triangles, `<= 10` draw calls (instanced oak slats, solid sculptural snake plant blades with zero alpha-cutout overdraw), per-theme 3-point lighting presets, and automatic Zen Loft back-wall hiding during wall exercises (`wall-sit`, `wall-pushup`, `wall-angels`).
3. **Settings & Persistence (`stageTheme: 'terrace' | 'zen-loft' | 'dark'`)**:
   - Backwards-compatible `stageTheme` in `WorkoutSettings` (default `'terrace'`), selectable via **3D Stage** segmented control in Settings → Timer & Audio → Demo & Display.

### Mandatory Guardrails & Definition of Done

- All 3D environment geometry & textures live inside lazy-loaded `src/components/stage3d/` so initial entry JS stays `<= 55.00 kB` gzip.
- Every `src/` file stays `<= 500` lines; `pnpm check` and `pnpm test:e2e` pass cleanly.

---

## Phase 11 — Context-Aware Warm-Up & Cool-Down

### Goal & User Value

Automatically tailor every workout's **Warm-Up** (`3 × 40s = 2:00`) and **Cool-Down** (`2 × 30s = 1:00`) to the active routine's muscle focus (`upper`, `lower`, `abs`, or `full`) and Space equipment (swapping floor moves to standing alternatives when `floor` is unavailable), with 6 new 2D + 3D audited mobility/stretch animations and compact collapsible previews in the Routine sidebar.

### Scope

1. **6 New 2D + 3D Audited Animations**:
   - `hip-circles`, `knee-hug-march`, `quad-stretch`, `hamstring-fold`, `cobra-stretch`, `tricep-stretch` (all registered in `ANIMATION_IDS`, `posesWarmup.ts`, `contactModes.ts`, `motionGuides.ts`, and `muscleHighlights.ts`).
2. **Pure Deterministic Matcher (`src/domain/warmupCooldown.ts` + `src/domain/timeline.ts`)**:
   - `detectWorkoutFocus`, `selectWarmupItems`, and `selectCooldownItems` automatically match Upper, Lower, Abs, and Full Body workouts (both generated and manually edited routines) while respecting Space `floor` availability.
3. **Routine Sidebar Preview (`src/components/RoutineSidebar.tsx`)**:
   - Collapsible **Warm-Up** and **Cool-Down** summary bars at the top and bottom of the routine list with 1-tap live 3D stage preview.

### Mandatory Guardrails & Definition of Done

- All 51 animations pass 2D anatomy, 3D anatomical/motion-guide, 50-frame retarget snapping, and real Three.js `trainer-male.glb` skinned rig audits.
- `src/domain/warmupCooldown.ts` stays 100% pure; every `src/` file stays `<= 500` lines; `pnpm check` passes cleanly.
