# Features — Home Fitness Studio

A concise inventory of all built-in features in **Home Fitness Studio**.

## 1. Real-Time 3D Exercise Demonstrator

- **51 custom 3D animations** (31 main exercises + 7 warm-up drills + 7 cool-down stretches + mobility/Pilates flows) rendered at 60 FPS with contact-accurate 2-bone IK and floor/wall grounding.
- **Two 3D avatar styles** (configurable in Settings):
  - **Realistic 3D Trainer**: skinned humanoid (`trainer-male.glb`) with real-time bone retargeting.
  - **3D Muscle Map Mannequin**: stylized anatomical rig with live primary (emerald) and secondary (amber) muscle-group highlighting.
- **3 procedural 3D stage environments**: **Sunlit Terrace** (default), **Zen Loft**, and **Dark Studio** (zero external textures).
- **Dynamic 3D props & motion guides**: dumbbells, elastic bands, foam roller, wall plane, fitness mat, and 3D motion-path arcs.
- **Interactive camera**: exercise-specific camera presets + touch/mouse drag-to-orbit with a 1-tap **Reset View** control.
- **Live rep & breath cues**: 4-phase repetition tempo strip synchronized with the animation cycle, plus live **Inhale / Exhale** breath badges for Pilates & Mobility moves.
- **Demo speed & graceful fallback**: adjustable playback pace (Slow `0.65×` vs Normal `1×`) and a clean static fallback card if WebGL is unavailable.

## 2. Smart Workout Builder, Spaces & Curated Catalog

- **1-screen New Workout builder**: pick **Workout Space**, **Style** (`Strength`, `Pilates`, `Mobility`), **Duration** (`10`, `15`, or `20 min`), and **Target Muscle Group** (`Upper Body`, `Lower Body`, `Abs & Core`, `Full Body`), with live preview and **Shuffle** for instant variation.
- **Workout Spaces** (`Settings → Spaces`): create, edit, and delete named spaces (defaults: **Home Gym**, **Living Room**, **Travel**) with available equipment (`Dumbbells` with custom kg weight, `Elastic Bands`, `Wall`, `Floor / Mat`, `Foam Roller`). Generated workouts automatically filter to eligible exercises and substitute your Space's dumbbell weight.
- **Curated Exercise Library** (`Browse All Exercises`): 31 built-in exercises across Strength, Pilates, and Mobility — searchable and filterable by equipment, muscle group, and style, with live dark-stage 3D muscle-mannequin preview and **Preview on Stage** (without losing your active workout).
- **Context-Aware Warm-Up & Cool-Down**: automatically selects **3 matched warm-up drills** (`3 × 40s`) and **2 matched cool-down stretches** (`2 × 30s`) tailored to the workout's target muscle groups and active Space equipment, plus a **Get Ready** prep rest before Work starts.
- **Routine customization**: tap any exercise in the sidebar to preview it, or toggle **Edit** to reorder and enable/disable exercises in the current routine (auto-exits Edit when pressing Start).

## 3. Drift-Free Interval Timer & Coaching Audio

- **Wall-clock interval timer**: drift-free countdown that recovers accurately after tab backgrounding or phone sleep, with configurable work/rest durations, rounds (including **Single Round** mode), and warm-up/cool-down toggles.
- **Transport & keyboard shortcuts**: Start/Pause (`Space`), Previous/Next step (`←` / `→`), Reset (`R`), plus 6-second **Undo** toasts on destructive resets.
- **Web Audio interval chimes**: synthesized start, rest, countdown, breath, and completion tones with 1-tap mute.
- **Eyes-Free Voice Coaching** (Web Speech API): optional spoken exercise announcements, countdown cues, and transition callouts.
- **Screen Wake Lock**: keeps the screen awake during active workouts and re-acquires automatically on tab return, with a live status indicator.
- **Mid-workout checkpoint recovery**: saves in-progress session state for up to 2 hours so accidental refreshes or closes let you resume right where you left off.

## 4. Mobile-First & Foldable (Galaxy Z Flip) Ergonomics

- **Flex / Floor Mode**: automatically activates on half-folded screens (`vertical-viewport-segments: 2`) or via a 1-tap **Floor Mode** button in the header — top half displays a full-bleed 3D stage + giant countdown timer, bottom half provides oversized touch transport controls, key form tip, and Up Next.
- **360px zero-overflow mobile layout**: built for narrow unfolded phones (`360px`) through desktop (`1280px+`) with zero horizontal overflow.

## 5. Weekly Planner, History & Progression Insights

- **Weekly Workout Planner** (`History → Weekly Plan`): generates a balanced weekly schedule based on preferred weekdays, active Space, and workout style; supports per-day overrides, flexible-week completion tracking, a **Today's Plan** 1-tap launcher banner on the main stage, and **`.ics` calendar export**.
- **Workout History & Streaks** (`History`): logs completed sessions with duration, Space, and exercises; displays weekly activity heatmap, current/best streaks, and gentle per-Space dumbbell weight-progression nudges.

## 6. Offline-First PWA & Data Portability

- **Installable Offline PWA**: precaches the app shell, 3D trainer model, and assets via Service Worker for 100% offline workouts, with an offline-ready status pill, dismissible mobile install banner, and in-app **Check for Update** flow (deferring update prompts during active workouts).
- **Versioned local persistence & JSON Backup/Restore** (`Settings → Data & Backup`): automatic `localStorage` persistence (`schemaVersion: 4`) with lossless migration from v2/v3, full JSON export/import backup, and safe reset with undo.
