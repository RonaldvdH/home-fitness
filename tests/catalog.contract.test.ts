/**
 * Exercise catalog & tag contract tests.
 * Ensures every built-in exercise and (Space x Duration x Muscle Group) combination satisfies data quality invariants.
 */

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  COOLDOWN_ITEMS,
  DEFAULT_EXERCISES,
  DEFAULT_SPACES,
  WARMUP_ITEMS,
} from '../src/domain/defaults';
import {
  generateWorkoutPreset,
  getExerciseCatalog,
  TARGET_MUSCLE_GROUP_OPTIONS,
} from '../src/domain/presets';
import {
  ANIMATION_IDS,
  DEFAULT_SETTINGS,
  EQUIPMENT_TAGS,
  isAnimationId,
  isExerciseEligibleForSpace,
  MUSCLE_GROUP_TAGS,
  WORKOUT_DURATIONS,
  WORKOUT_STYLES,
  type Exercise,
} from '../src/domain/schema';
import { ANIMATION_CUES } from '../src/engine/cues';
import {
  ANIMATION_3D_REGISTRY,
  ANIMATION_CONTACT_MODES,
  auditAnimation3DDefinition,
  checkEquipmentAnimationCompatibility,
  computeAnimation3DFrame,
} from '../src/engine/kinematics3d';
import { ANIMATION_MUSCLE_HIGHLIGHTS } from '../src/engine/muscleHighlights';

const VALID_MUSCLE_TAGS: ReadonlySet<string> = new Set(MUSCLE_GROUP_TAGS);
const VALID_DURATIONS: ReadonlySet<number> = new Set(WORKOUT_DURATIONS);
const VALID_EQUIPMENT_TAGS: ReadonlySet<string> = new Set(EQUIPMENT_TAGS);
const VALID_STYLES: ReadonlySet<string> = new Set(WORKOUT_STYLES);

function assertValidExerciseContract(exercise: Exercise): void {
  expect(exercise.id.trim().length).toBeGreaterThan(0);
  expect(exercise.name.trim().length).toBeGreaterThan(0);
  expect(exercise.muscleGroup.trim().length).toBeGreaterThan(0);
  expect(isAnimationId(exercise.animationType)).toBe(true);

  expect(exercise.muscleGroups.length).toBeGreaterThan(0);
  expect(new Set(exercise.muscleGroups).size).toBe(exercise.muscleGroups.length);
  for (const tag of exercise.muscleGroups) {
    expect(VALID_MUSCLE_TAGS.has(tag)).toBe(true);
  }

  expect(exercise.durations.length).toBeGreaterThan(0);
  expect(new Set(exercise.durations).size).toBe(exercise.durations.length);
  for (const mins of exercise.durations) {
    expect(VALID_DURATIONS.has(mins)).toBe(true);
  }

  expect(new Set(exercise.requiredEquipment).size).toBe(exercise.requiredEquipment.length);
  for (const eq of exercise.requiredEquipment) {
    expect(VALID_EQUIPMENT_TAGS.has(eq)).toBe(true);
  }

  expect(exercise.styles.length).toBeGreaterThan(0);
  expect(new Set(exercise.styles).size).toBe(exercise.styles.length);
  for (const style of exercise.styles) {
    expect(VALID_STYLES.has(style)).toBe(true);
  }

  expect(exercise.equipment.label.trim().length).toBeGreaterThan(0);
  if (exercise.equipment.kind === 'dumbbells') {
    expect(exercise.equipment.weightKg).toBeGreaterThan(0);
    expect(exercise.requiredEquipment).toContain('dumbbells');
  }

  expect(exercise.steps.length).toBeGreaterThanOrEqual(3);
  for (const step of exercise.steps) {
    expect(step.trim().length).toBeGreaterThan(10);
  }
  expect(exercise.tip.trim().length).toBeGreaterThan(10);

  // Every catalog exercise's animation must pass the 3D anatomical audit and match its required props.
  const def3d = ANIMATION_3D_REGISTRY[exercise.animationType];
  expect(
    auditAnimation3DDefinition(def3d, [0, 0.25, 0.5, 0.75, 0.999]),
    `${exercise.id} (${exercise.animationType}) failed 3D anatomy audit`,
  ).toEqual([]);
  const prop = computeAnimation3DFrame(exercise.animationType, 0.5).pose.prop;
  expect(
    checkEquipmentAnimationCompatibility(exercise.requiredEquipment, prop.kind),
    `${exercise.id} (${exercise.animationType}) equipment/prop mismatch`,
  ).toEqual([]);
  if (exercise.equipment.kind === 'dumbbells' && prop.kind === 'dumbbells') {
    const catalogCount = exercise.equipment.count ?? 2;
    expect(
      catalogCount,
      `${exercise.id} (${exercise.animationType}) dumbbell count mismatch: catalog=${catalogCount} vs 3D prop=${prop.count}`,
    ).toBe(prop.count);
  }
}

describe('catalog & tag contracts', () => {
  it('validates every exercise in the expanded catalog, defaults, warm-up, and cool-down', () => {
    const catalog = getExerciseCatalog();
    expect(catalog.length).toBeGreaterThanOrEqual(30);

    const ids = new Set<string>();
    const coveredEquipment = new Set<string>();
    for (const ex of catalog) {
      expect(ids.has(ex.id)).toBe(false);
      ids.add(ex.id);
      assertValidExerciseContract(ex);
      for (const eq of ex.requiredEquipment) coveredEquipment.add(eq);
    }

    // Confirm Phase 3 equipment categories are represented
    expect(coveredEquipment.has('dumbbells')).toBe(true);
    expect(coveredEquipment.has('bands')).toBe(true);
    expect(coveredEquipment.has('wall')).toBe(true);
    expect(coveredEquipment.has('floor')).toBe(true);
    expect(coveredEquipment.has('foam-roller')).toBe(true);
    expect(catalog.some((ex) => ex.requiredEquipment.length === 0)).toBe(true);

    for (const ex of DEFAULT_EXERCISES) {
      expect(ids.has(ex.id)).toBe(true);
      assertValidExerciseContract(ex);
    }

    for (const warmup of WARMUP_ITEMS) {
      assertValidExerciseContract(warmup);
    }
    for (const cooldown of COOLDOWN_ITEMS) {
      assertValidExerciseContract(cooldown);
    }
  });

  it('guarantees every (default Space x duration x target muscle group) combination has valid equipment-matched exercises', () => {
    for (const space of DEFAULT_SPACES) {
      for (const durationMin of WORKOUT_DURATIONS) {
        for (const option of TARGET_MUSCLE_GROUP_OPTIONS) {
          const preset = generateWorkoutPreset({
            durationMin,
            target: option.id,
            currentSettings: DEFAULT_SETTINGS,
            space,
            random: () => 0.5,
          });

          expect(preset.exercises.length).toBeGreaterThanOrEqual(4);
          expect(preset.matchingPoolSize).toBeGreaterThanOrEqual(preset.exercises.length);
          expect(Math.abs(preset.estimatedDurationSec - durationMin * 60)).toBeLessThanOrEqual(60);

          for (const ex of preset.exercises) {
            expect(isExerciseEligibleForSpace(ex, space)).toBe(true);
          }
        }
      }
    }
  });

  it('keeps docs/EXERCISE_CATALOG_ROADMAP.md in sync with getExerciseCatalog()', () => {
    const catalog = getExerciseCatalog();
    const byId = new Map(catalog.map((ex) => [ex.id, ex]));
    const roadmapPath = resolve(process.cwd(), 'docs/EXERCISE_CATALOG_ROADMAP.md');
    const lines = readFileSync(roadmapPath, 'utf8').split('\n');
    const implementedRows = lines.filter((line) => /^\|\s*`implemented`\s*\|/.test(line));

    const seenIds = new Set<string>();
    const mismatches: string[] = [];

    for (const row of implementedRows) {
      const cols = row
        .split('|')
        .map((c) => c.trim())
        .slice(1, -1);
      const [
        ,
        name,
        appIdRaw = '',
        mgRaw = '',
        ,
        eqRaw = '',
        stylesRaw = '',
        durRaw = '',
        animRaw = '',
      ] = cols;
      const appId = appIdRaw.replace(/`/g, '');
      if (seenIds.has(appId)) {
        mismatches.push(`Duplicate implemented row for ${appId}`);
        continue;
      }
      seenIds.add(appId);

      const ex = byId.get(appId);
      if (!ex) {
        mismatches.push(
          `Roadmap lists "${appId}" (${name}) as implemented, but it is not in catalog`,
        );
        continue;
      }

      const docMg = mgRaw
        .replace(/`/g, '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const docEq = eqRaw
        .replace(/`/g, '')
        .split(',')
        .map((s) => s.trim())
        .filter((s) => Boolean(s) && s !== 'none');
      const docStyles = stylesRaw
        .replace(/`/g, '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const docDur = durRaw
        .replace(/`/g, '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .map(Number);
      const docAnim = animRaw.replace(/`/g, '');

      if (JSON.stringify(docMg) !== JSON.stringify(ex.muscleGroups)) {
        mismatches.push(
          `${appId}: muscleGroups doc=${JSON.stringify(docMg)} code=${JSON.stringify(ex.muscleGroups)}`,
        );
      }
      if (JSON.stringify(docEq) !== JSON.stringify(ex.requiredEquipment)) {
        mismatches.push(
          `${appId}: requiredEquipment doc=${JSON.stringify(docEq)} code=${JSON.stringify(ex.requiredEquipment)}`,
        );
      }
      if (JSON.stringify(docStyles) !== JSON.stringify(ex.styles)) {
        mismatches.push(
          `${appId}: styles doc=${JSON.stringify(docStyles)} code=${JSON.stringify(ex.styles)}`,
        );
      }
      if (JSON.stringify(docDur) !== JSON.stringify(ex.durations)) {
        mismatches.push(
          `${appId}: durations doc=${JSON.stringify(docDur)} code=${JSON.stringify(ex.durations)}`,
        );
      }
      if (docAnim !== ex.animationType) {
        mismatches.push(`${appId}: animationType doc=${docAnim} code=${ex.animationType}`);
      }
    }

    for (const ex of catalog) {
      if (!seenIds.has(ex.id)) {
        mismatches.push(
          `Catalog exercise "${ex.id}" (${ex.name}) is missing from docs/EXERCISE_CATALOG_ROADMAP.md`,
        );
      }
    }

    expect(mismatches).toEqual([]);
  });

  it('guarantees every AnimationId has explicit entries in all 3D, cue, contact, and muscle registries', () => {
    const missing: string[] = [];
    for (const id of ANIMATION_IDS) {
      if (!ANIMATION_3D_REGISTRY[id]) missing.push(`ANIMATION_3D_REGISTRY missing "${id}"`);
      if (!ANIMATION_CUES[id]) missing.push(`ANIMATION_CUES missing "${id}"`);
      if (!ANIMATION_CONTACT_MODES[id]) missing.push(`ANIMATION_CONTACT_MODES missing "${id}"`);
      if (!ANIMATION_MUSCLE_HIGHLIGHTS[id]) {
        missing.push(`ANIMATION_MUSCLE_HIGHLIGHTS missing "${id}"`);
      }
    }
    expect(missing).toEqual([]);
  });
});
