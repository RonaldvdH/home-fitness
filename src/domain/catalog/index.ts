/**
 * Built-in exercise catalog aggregation and user-exercise pool builder.
 * Pure domain module with zero DOM or UI dependencies.
 */

import { cloneDefaultExercises } from '../defaults';
import type { Exercise } from '../schema';
import { BAND_EXERCISES, WALL_EXERCISES } from './bandsAndWall';
import { EXPANDED_BODYWEIGHT_EXERCISES } from './bodyweightExpanded';
import { EXPANDED_BODYWEIGHT_STANDING_EXERCISES } from './bodyweightStanding';
import { ABS_EXERCISES, EXTRA_UPPER_EXERCISES, LOWER_BODY_EXERCISES } from './dumbbells';
import { DUMBBELL_LOWER_EXERCISES } from './dumbbellsExpandedLower';
import { DUMBBELL_UPPER_EXERCISES } from './dumbbellsExpandedUpper';
import { BODYWEIGHT_FLOOR_EXERCISES, FOAM_ROLLER_EXERCISES } from './floorAndRoller';
import { MOBILITY_EXERCISES, PILATES_EXERCISES } from './pilatesAndMobility';

const STATIC_CATALOG_ENTRIES: readonly Exercise[] = [
  ...EXTRA_UPPER_EXERCISES,
  ...LOWER_BODY_EXERCISES,
  ...DUMBBELL_UPPER_EXERCISES,
  ...DUMBBELL_LOWER_EXERCISES,
  ...ABS_EXERCISES,
  ...BAND_EXERCISES,
  ...WALL_EXERCISES,
  ...BODYWEIGHT_FLOOR_EXERCISES,
  ...EXPANDED_BODYWEIGHT_EXERCISES,
  ...EXPANDED_BODYWEIGHT_STANDING_EXERCISES,
  ...FOAM_ROLLER_EXERCISES,
  ...PILATES_EXERCISES,
  ...MOBILITY_EXERCISES,
];

export function getExerciseCatalog(): Exercise[] {
  return [...cloneDefaultExercises(), ...(structuredClone(STATIC_CATALOG_ENTRIES) as Exercise[])];
}

/**
 * Merge built-in catalog with user exercises so custom exercises and custom tag edits
 * participate in tag-driven workout generation without duplicating IDs.
 */
export function buildExercisePool(userExercises: readonly Exercise[] = []): Exercise[] {
  const byId = new Map<string, Exercise>();
  for (const catalogItem of getExerciseCatalog()) {
    byId.set(catalogItem.id, catalogItem);
  }
  for (const userItem of userExercises) {
    byId.set(userItem.id, { ...(structuredClone(userItem) as Exercise), active: true });
  }
  return Array.from(byId.values());
}
