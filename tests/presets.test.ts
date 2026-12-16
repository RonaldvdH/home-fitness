import { describe, expect, it } from 'vitest';
import { DEFAULT_SPACES } from '../src/domain/defaults';
import {
  generateWorkoutPreset,
  getExerciseCatalog,
  orderExercisesForRecovery,
  TARGET_MUSCLE_GROUP_OPTIONS,
  WORKOUT_DURATIONS,
} from '../src/domain/presets';
import {
  DEFAULT_SETTINGS,
  isAnimationId,
  isExerciseEligibleForSpace,
  type Exercise,
  type WorkoutSpace,
} from '../src/domain/schema';

function createSeededRandom(seed = 42): () => number {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

function makeStubExercise(
  id: string,
  muscleGroup: string,
  muscleGroups: Exercise['muscleGroups'],
): Exercise {
  return {
    id,
    name: id,
    muscleGroup,
    muscleGroups,
    durations: [10, 15, 20],
    requiredEquipment: [],
    styles: ['strength'],
    equipment: { kind: 'bodyweight', label: 'Bodyweight' },
    animationType: 'squat',
    active: true,
    steps: ['Step 1', 'Step 2', 'Step 3'],
    tip: 'Keep form controlled.',
  };
}

describe('tag-driven & space-aware workout preset generator', () => {
  it('generates calibrated workouts within 1 minute of target across all duration x muscle combinations', () => {
    for (const durationMin of WORKOUT_DURATIONS) {
      for (const option of TARGET_MUSCLE_GROUP_OPTIONS) {
        const preset = generateWorkoutPreset({
          durationMin,
          target: option.id,
          currentSettings: {
            ...DEFAULT_SETTINGS,
            soundEnabled: false,
            voiceEnabled: false,
            demoSpeed: 0.65,
          },
          random: createSeededRandom(durationMin + option.id.length),
        });

        expect(preset.routineName).toContain(`${durationMin} min`);
        expect(preset.routineName).toContain(option.label);
        expect(preset.exercises.length).toBeGreaterThanOrEqual(4);
        expect(preset.settings.soundEnabled).toBe(false);
        expect(preset.settings.voiceEnabled).toBe(false);
        expect(preset.settings.demoSpeed).toBe(0.65);

        const targetSec = durationMin * 60;
        expect(Math.abs(preset.estimatedDurationSec - targetSec)).toBeLessThanOrEqual(60);

        for (const ex of preset.exercises) {
          expect(isAnimationId(ex.animationType)).toBe(true);
          expect(ex.durations).toContain(durationMin);
          if (option.id !== 'full') {
            expect(ex.muscleGroups).toContain(option.id);
          }
        }
      }
    }
  });

  it('strictly enforces Space equipment subsets across every (Default Space x Duration x Muscle Group)', () => {
    for (const space of DEFAULT_SPACES) {
      for (const durationMin of WORKOUT_DURATIONS) {
        for (const option of TARGET_MUSCLE_GROUP_OPTIONS) {
          const preset = generateWorkoutPreset({
            durationMin,
            target: option.id,
            currentSettings: DEFAULT_SETTINGS,
            space,
            random: createSeededRandom(durationMin + space.name.length + option.id.length),
          });

          expect(preset.spaceId).toBe(space.id);
          expect(preset.exercises.length).toBeGreaterThanOrEqual(4);

          for (const ex of preset.exercises) {
            expect(isExerciseEligibleForSpace(ex, space)).toBe(true);
            if (!space.availableEquipment.includes('dumbbells')) {
              expect(ex.equipment.kind).not.toBe('dumbbells');
              expect(ex.requiredEquipment).not.toContain('dumbbells');
            }
          }
        }
      }
    }
  });

  it('substitutes the active Space dumbbellWeightKg into generated dumbbell exercises', () => {
    const heavyHomeGym: WorkoutSpace = {
      id: 'space-heavy',
      name: 'Heavy Home Gym',
      availableEquipment: ['dumbbells'],
      dumbbellWeightKg: 7.5,
    };

    const preset = generateWorkoutPreset({
      durationMin: 15,
      target: 'upper',
      currentSettings: DEFAULT_SETTINGS,
      space: heavyHomeGym,
      random: createSeededRandom(3),
    });

    expect(preset.exercises.length).toBeGreaterThanOrEqual(4);
    const dumbbellExercises = preset.exercises.filter((ex) => ex.equipment.kind === 'dumbbells');
    expect(dumbbellExercises.length).toBeGreaterThanOrEqual(3);
    for (const ex of dumbbellExercises) {
      expect(ex.equipment.weightKg).toBe(7.5);
      expect(ex.equipment.label).toContain('7.5kg');
    }
  });

  it('handles sparse or empty equipment combinations gracefully without leaking unavailable gear', () => {
    const standingOnlySpace: WorkoutSpace = {
      id: 'space-standing-only',
      name: 'Hallway',
      availableEquipment: [],
      dumbbellWeightKg: 5,
    };

    // Standing-only abs must only return zero-equipment exercises (e.g. High Knees), never leaking floor/dumbbell gear
    const absStanding = generateWorkoutPreset({
      durationMin: 10,
      target: 'abs',
      currentSettings: DEFAULT_SETTINGS,
      space: standingOnlySpace,
      random: createSeededRandom(5),
    });
    expect(absStanding.exercises.every((e) => e.requiredEquipment.length === 0)).toBe(true);

    // Lower body still has standing bodyweight squats & lunges
    const lowerStanding = generateWorkoutPreset({
      durationMin: 10,
      target: 'lower',
      currentSettings: DEFAULT_SETTINGS,
      space: standingOnlySpace,
      random: createSeededRandom(5),
    });
    expect(lowerStanding.exercises.length).toBeGreaterThanOrEqual(2);
    for (const ex of lowerStanding.exercises) {
      expect(ex.requiredEquipment).toEqual([]);
    }
  });

  it('guarantees upper, lower, and abs coverage for Full Body workouts', () => {
    const preset = generateWorkoutPreset({
      durationMin: 15,
      target: 'full',
      currentSettings: DEFAULT_SETTINGS,
      random: createSeededRandom(7),
    });

    const coveredTags = new Set(preset.exercises.flatMap((ex) => ex.muscleGroups));
    expect(coveredTags.has('upper')).toBe(true);
    expect(coveredTags.has('lower')).toBe(true);
    expect(coveredTags.has('abs')).toBe(true);
  });

  it('varies exercise selection when previousExerciseIds are provided', () => {
    const first = generateWorkoutPreset({
      durationMin: 15,
      target: 'upper',
      currentSettings: DEFAULT_SETTINGS,
      random: createSeededRandom(11),
    });

    const second = generateWorkoutPreset({
      durationMin: 15,
      target: 'upper',
      currentSettings: DEFAULT_SETTINGS,
      previousExerciseIds: first.exercises.map((e) => e.id),
      random: createSeededRandom(12),
    });

    expect(first.matchingPoolSize).toBeGreaterThan(first.exercises.length);
    const firstIds = new Set(first.exercises.map((e) => e.id));
    const freshInSecond = second.exercises.filter((e) => !firstIds.has(e.id));
    expect(freshInSecond.length).toBeGreaterThanOrEqual(3);
  });

  it('includes custom user-created exercises when their Space, duration, and muscle tags match', () => {
    const customAbMove: Exercise = {
      id: 'ex-user-hollow-hold',
      name: 'Hollow Body Dumbbell Hold',
      muscleGroup: 'Deep Core',
      muscleGroups: ['abs'],
      durations: [10],
      requiredEquipment: ['dumbbells', 'floor'],
      styles: ['strength'],
      equipment: { kind: 'dumbbells', weightKg: 5, count: 1, label: '1x 5kg Dumbbell' },
      animationType: 'leg-raise',
      active: true,
      steps: ['Press lower back into floor', 'Lift legs and shoulders', 'Hold steadily'],
      tip: 'Breathe steadily while bracing.',
    };

    const match10 = generateWorkoutPreset({
      durationMin: 10,
      target: 'abs',
      currentSettings: DEFAULT_SETTINGS,
      space: DEFAULT_SPACES[0], // Home Gym has dumbbells + floor
      userExercises: [customAbMove],
      previousExerciseIds: [
        'ex-crunch',
        'ex-russian-twist',
        'ex-leg-raise',
        'ex-plank-tap',
        'ex-glute-bridge',
        'ex-bird-dog',
        'ex-dead-bug',
        'ex-superman',
        'ex-bw-glute-bridge',
        'ex-roller-dead-bug',
      ],
      random: createSeededRandom(1),
    });
    expect(match10.exercises.some((e) => e.id === 'ex-user-hollow-hold')).toBe(true);

    // Travel Space has no dumbbells -> custom dumbbell move must NOT appear
    const excludedInTravel = generateWorkoutPreset({
      durationMin: 10,
      target: 'abs',
      currentSettings: DEFAULT_SETTINGS,
      space: DEFAULT_SPACES[2], // Travel
      userExercises: [customAbMove],
      random: createSeededRandom(1),
    });
    expect(excludedInTravel.exercises.some((e) => e.id === 'ex-user-hollow-hold')).toBe(false);

    const noMatch20 = generateWorkoutPreset({
      durationMin: 20,
      target: 'abs',
      currentSettings: DEFAULT_SETTINGS,
      userExercises: [customAbMove],
      random: createSeededRandom(1),
    });
    expect(noMatch20.exercises.some((e) => e.id === 'ex-user-hollow-hold')).toBe(false);
  });

  it('builds valid Pilates and Mobility circuits across all default Spaces with slower breath cadence', () => {
    const styles = ['strength', 'pilates', 'mobility'] as const;
    for (const style of styles) {
      for (const space of DEFAULT_SPACES) {
        for (const durationMin of WORKOUT_DURATIONS) {
          const preset = generateWorkoutPreset({
            durationMin,
            target: 'full',
            style,
            currentSettings: DEFAULT_SETTINGS,
            space,
            random: createSeededRandom(31),
          });

          expect(preset.style).toBe(style);
          expect(
            preset.exercises.length,
            `${style} / ${space.name} / ${durationMin}m should have matches`,
          ).toBeGreaterThan(0);

          for (const ex of preset.exercises) {
            expect(ex.styles).toContain(style);
            for (const req of ex.requiredEquipment) {
              expect(space.availableEquipment).toContain(req);
            }
          }

          if (style === 'pilates') {
            expect(preset.settings.demoSpeed).toBe(0.7);
            expect(preset.routineName).toContain('Pilates');
          } else if (style === 'mobility') {
            expect(preset.settings.demoSpeed).toBe(0.65);
            expect(preset.routineName).toContain('Mobility');
          }
        }
      }
    }
  });

  it('builds a 1-round all-unique exercise session when formatMode is single-round or settings.rounds === 1', () => {
    const preset = generateWorkoutPreset({
      durationMin: 15,
      target: 'full',
      style: 'strength',
      formatMode: 'single-round',
      currentSettings: DEFAULT_SETTINGS,
      random: createSeededRandom(42),
    });

    expect(preset.formatMode).toBe('single-round');
    expect(preset.settings.rounds).toBe(1);
    expect(preset.exercises.length).toBeGreaterThanOrEqual(10);
    // Every exercise in the 1-round session must be unique
    const uniqueIds = new Set(preset.exercises.map((ex) => ex.id));
    expect(uniqueIds.size).toBe(preset.exercises.length);

    // Automatically defaults to single-round when user previously saved rounds = 1 in Settings
    const autoSingle = generateWorkoutPreset({
      durationMin: 10,
      target: 'full',
      style: 'strength',
      currentSettings: { ...DEFAULT_SETTINGS, rounds: 1 },
      random: createSeededRandom(42),
    });
    expect(autoSingle.formatMode).toBe('single-round');
    expect(autoSingle.settings.rounds).toBe(1);
    expect(autoSingle.exercises.length).toBeGreaterThanOrEqual(6);
  });

  it('alternates primary muscle groups without consecutive repeats in 20 min single-round Full Body workouts', () => {
    for (const space of DEFAULT_SPACES) {
      for (const seed of [1, 7, 19, 42, 99]) {
        const preset = generateWorkoutPreset({
          durationMin: 20,
          target: 'full',
          style: 'strength',
          formatMode: 'single-round',
          currentSettings: DEFAULT_SETTINGS,
          space,
          random: createSeededRandom(seed),
        });

        expect(preset.exercises.length).toBeGreaterThanOrEqual(8);

        const counts = new Map<string, number>();
        for (const ex of preset.exercises) {
          const primary = ex.muscleGroups[0]!;
          counts.set(primary, (counts.get(primary) ?? 0) + 1);
        }
        const maxBucket = Math.max(...counts.values());
        const canAvoidAllRepeats = maxBucket <= Math.ceil(preset.exercises.length / 2);

        if (canAvoidAllRepeats) {
          for (let i = 1; i < preset.exercises.length; i++) {
            expect(
              preset.exercises[i]!.muscleGroups[0],
              `${space.name} seed=${seed} repeated ${preset.exercises[i]!.muscleGroups[0]} at index ${i}`,
            ).not.toBe(preset.exercises[i - 1]!.muscleGroups[0]);
          }
        }
      }
    }
  });

  it('alternates muscle groups including round wrap-around for multi-round Full Body circuits and uneven pools', () => {
    const circuit = generateWorkoutPreset({
      durationMin: 20,
      target: 'full',
      style: 'strength',
      formatMode: 'circuit',
      currentSettings: DEFAULT_SETTINGS,
      random: createSeededRandom(123),
    });

    expect(circuit.exercises.length).toBe(6);
    for (let i = 1; i < circuit.exercises.length; i++) {
      expect(circuit.exercises[i]!.muscleGroups[0]).not.toBe(
        circuit.exercises[i - 1]!.muscleGroups[0],
      );
    }
    // Last exercise of Round 1 should not match first exercise of Round 2 when primary buckets are balanced
    const balanced6 = [
      makeStubExercise('u1', 'Chest • Triceps', ['upper']),
      makeStubExercise('u2', 'Back • Biceps', ['upper']),
      makeStubExercise('l1', 'Quadriceps • Glutes', ['lower']),
      makeStubExercise('l2', 'Hamstrings • Glutes', ['lower']),
      makeStubExercise('a1', 'Upper Abs • Core', ['abs']),
      makeStubExercise('a2', 'Obliques • Core', ['abs']),
    ];
    const orderedMulti = orderExercisesForRecovery(balanced6, true);
    expect(orderedMulti[orderedMulti.length - 1]!.muscleGroups[0]).not.toBe(
      orderedMulti[0]!.muscleGroups[0],
    );

    // Uneven pool (5 upper, 2 lower, 2 abs including dual-tagged moves): maxBucket = 5 <= ceil(9/2) = 5
    const uneven = [
      makeStubExercise('u1', 'Chest • Triceps', ['upper']),
      makeStubExercise('u2', 'Back • Biceps', ['upper']),
      makeStubExercise('u3', 'Shoulders • Delts', ['upper']),
      makeStubExercise('u4', 'Triceps • Arms', ['upper']),
      makeStubExercise('u5', 'Lower Back • Upper', ['upper', 'abs']),
      makeStubExercise('l1', 'Quadriceps • Glutes', ['lower']),
      makeStubExercise('l2', 'Glutes • Core', ['lower', 'abs']),
      makeStubExercise('a1', 'Upper Abs • Core', ['abs']),
      makeStubExercise('a2', 'Obliques • Core', ['abs']),
    ];

    const ordered = orderExercisesForRecovery(uneven, false);
    expect(ordered).toHaveLength(uneven.length);
    for (let i = 1; i < ordered.length; i++) {
      expect(ordered[i]!.muscleGroups[0]).not.toBe(ordered[i - 1]!.muscleGroups[0]);
    }
  });

  it('filters strictly to single-dumbbell and bodyweight exercises when Space dumbbellCount is 1', () => {
    const singleDumbbellSpace: WorkoutSpace = {
      id: 'space-single-db',
      name: 'Single Dumbbell Corner',
      availableEquipment: ['dumbbells', 'floor'],
      dumbbellWeightKg: 8,
      dumbbellCount: 1,
    };

    for (const target of ['upper', 'lower', 'abs', 'full'] as const) {
      const preset = generateWorkoutPreset({
        durationMin: 15,
        target,
        currentSettings: DEFAULT_SETTINGS,
        space: singleDumbbellSpace,
        random: createSeededRandom(11),
      });

      expect(preset.exercises.length).toBeGreaterThan(0);
      for (const ex of preset.exercises) {
        if (ex.equipment.kind === 'dumbbells') {
          expect(
            ex.equipment.count ?? 2,
            `${ex.id} requires 2 dumbbells in a 1-dumbbell Space`,
          ).toBe(1);
          expect(ex.equipment.weightKg).toBe(8);
        }
      }
    }

    // Confirm single-dumbbell catalog exercises (e.g. Dumbbell Glute Bridges & Russian Twists) remain eligible
    const eligibleSingleDb = getExerciseCatalog().filter(
      (ex) =>
        ex.equipment.kind === 'dumbbells' &&
        ex.equipment.count === 1 &&
        isExerciseEligibleForSpace(ex, singleDumbbellSpace),
    );
    expect(eligibleSingleDb.length).toBeGreaterThanOrEqual(3);
  });
});
