import { createDefaultAppData } from '../domain/defaults';
import {
  normalizeExercise,
  normalizeSessionRecord,
  normalizeSettings,
  parseAppData,
  type ParseImportResult,
} from '../domain/migrations';
import { SCHEMA_VERSION, type AppDataV4 } from '../domain/schema';

export const V4_STORAGE_KEY = 'home_fitness_app_v4';
export const V3_STORAGE_KEY = 'home_fitness_app_v3';
export const SESSION_CHECKPOINT_KEY = 'home_fitness_session_checkpoint_v1';
export const INSTALL_BANNER_DISMISSED_KEY = 'home_fitness_install_banner_dismissed_v1';

export const LEGACY_V2_KEYS = {
  EXERCISES: 'db5kg_studio_exercises_v2',
  SETTINGS: 'db5kg_studio_settings_v2',
  HISTORY: 'db5kg_studio_history_v2',
} as const;

export interface SessionCheckpoint {
  routineId: string;
  stepIndex: number;
  remainingMs: number;
  updatedAt: number;
}

export interface StorageAdapter {
  load: () => AppDataV4;
  save: (data: AppDataV4) => boolean;
  loadCheckpoint?: () => SessionCheckpoint | null;
  saveCheckpoint?: (checkpoint: SessionCheckpoint | null) => void;
}

function safeParseJson(raw: string | null): unknown {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function parseSessionCheckpoint(raw: unknown): SessionCheckpoint | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  if (
    typeof obj.routineId !== 'string' ||
    typeof obj.stepIndex !== 'number' ||
    !Number.isInteger(obj.stepIndex) ||
    obj.stepIndex < 0 ||
    typeof obj.remainingMs !== 'number' ||
    !Number.isFinite(obj.remainingMs) ||
    obj.remainingMs < 0 ||
    typeof obj.updatedAt !== 'number' ||
    !Number.isFinite(obj.updatedAt)
  ) {
    return null;
  }
  return {
    routineId: obj.routineId,
    stepIndex: obj.stepIndex,
    remainingMs: obj.remainingMs,
    updatedAt: obj.updatedAt,
  };
}

/**
 * Migrate independently from legacy v2 localStorage keys so a single corrupt key
 * never discards valid custom exercises or settings.
 */
function migrateFromLegacyV2(storage: Pick<Storage, 'getItem'>): AppDataV4 | null {
  const rawEx = safeParseJson(storage.getItem(LEGACY_V2_KEYS.EXERCISES));
  const rawSet = safeParseJson(storage.getItem(LEGACY_V2_KEYS.SETTINGS));
  const rawHist = safeParseJson(storage.getItem(LEGACY_V2_KEYS.HISTORY));

  if (rawEx === null && rawSet === null && rawHist === null) {
    return null;
  }

  const base = createDefaultAppData();
  const baseRoutine = base.routines[0]!;

  const exercises = Array.isArray(rawEx)
    ? rawEx
        .map((item, idx) => normalizeExercise(item, idx))
        .filter((item): item is NonNullable<typeof item> => item !== null)
    : [];

  const settings = rawSet !== null ? normalizeSettings(rawSet) : baseRoutine.settings;

  const history = Array.isArray(rawHist)
    ? rawHist
        .map((item, idx) => normalizeSessionRecord(item, baseRoutine.id, baseRoutine.name, idx))
        .filter((item): item is NonNullable<typeof item> => item !== null)
    : [];

  return {
    schemaVersion: SCHEMA_VERSION,
    activeRoutineId: baseRoutine.id,
    routines: [
      {
        ...baseRoutine,
        exercises: exercises.length > 0 ? exercises : baseRoutine.exercises,
        settings,
        updatedAt: new Date().toISOString(),
      },
    ],
    spaces: base.spaces,
    activeSpaceId: base.activeSpaceId,
    history,
  };
}

export function createLocalStorageAdapter(
  storage:
    | (Pick<Storage, 'getItem' | 'setItem'> & Partial<Pick<Storage, 'removeItem'>>)
    | null = typeof window !== 'undefined' ? window.localStorage : null,
): StorageAdapter {
  return {
    load(): AppDataV4 {
      const fallback = createDefaultAppData();
      if (!storage) return fallback;

      try {
        const rawV4 = safeParseJson(storage.getItem(V4_STORAGE_KEY));
        if (rawV4 !== null) {
          const parsed = parseAppData(rawV4, fallback);
          if (parsed.ok) return parsed.data;
        }

        const rawV3 = safeParseJson(storage.getItem(V3_STORAGE_KEY));
        if (rawV3 !== null) {
          const parsedV3 = parseAppData(rawV3, fallback);
          if (parsedV3.ok) {
            this.save(parsedV3.data);
            return parsedV3.data;
          }
        }

        const migratedV2 = migrateFromLegacyV2(storage);
        if (migratedV2) {
          this.save(migratedV2);
          return migratedV2;
        }
      } catch {
        return fallback;
      }

      return fallback;
    },

    save(data: AppDataV4): boolean {
      if (!storage) return false;
      try {
        storage.setItem(V4_STORAGE_KEY, JSON.stringify(data));
        return true;
      } catch {
        return false;
      }
    },

    loadCheckpoint(): SessionCheckpoint | null {
      if (!storage) return null;
      try {
        return parseSessionCheckpoint(safeParseJson(storage.getItem(SESSION_CHECKPOINT_KEY)));
      } catch {
        return null;
      }
    },

    saveCheckpoint(checkpoint: SessionCheckpoint | null): void {
      if (!storage) return;
      try {
        if (checkpoint === null) {
          storage.removeItem?.(SESSION_CHECKPOINT_KEY);
        } else {
          storage.setItem(SESSION_CHECKPOINT_KEY, JSON.stringify(checkpoint));
        }
      } catch {
        // Ephemeral checkpoints fail silently if storage quota is full.
      }
    },
  };
}

export function serializeBackupJson(data: AppDataV4): string {
  return JSON.stringify(data, null, 2);
}

export function parseBackupJson(jsonText: string, fallbackData: AppDataV4): ParseImportResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    return { ok: false, error: 'File is not valid JSON.' };
  }
  return parseAppData(parsed, fallbackData);
}

/**
 * Safely capture raw localStorage entries for emergency recovery exports inside ErrorBoundary.
 */
export function readRawStorageSnapshot(
  storage: Pick<Storage, 'getItem'> | null = typeof window !== 'undefined'
    ? window.localStorage
    : null,
): string | null {
  if (!storage) return null;
  try {
    const rawV4 = storage.getItem(V4_STORAGE_KEY);
    if (rawV4) return rawV4;
    const rawV3 = storage.getItem(V3_STORAGE_KEY);
    if (rawV3) return rawV3;
    const legacy = {
      exercises: safeParseJson(storage.getItem(LEGACY_V2_KEYS.EXERCISES)),
      settings: safeParseJson(storage.getItem(LEGACY_V2_KEYS.SETTINGS)),
      history: safeParseJson(storage.getItem(LEGACY_V2_KEYS.HISTORY)),
    };
    if (legacy.exercises || legacy.settings || legacy.history) {
      return JSON.stringify(legacy, null, 2);
    }
    return null;
  } catch {
    return null;
  }
}

export function loadInstallBannerDismissed(
  storage: Pick<Storage, 'getItem'> | null = typeof window !== 'undefined'
    ? window.localStorage
    : null,
): boolean {
  if (!storage) return false;
  try {
    return storage.getItem(INSTALL_BANNER_DISMISSED_KEY) === '1';
  } catch {
    return false;
  }
}

export function saveInstallBannerDismissed(
  dismissed: boolean,
  storage: Pick<Storage, 'setItem' | 'removeItem'> | null = typeof window !== 'undefined'
    ? window.localStorage
    : null,
): void {
  if (!storage) return;
  try {
    if (dismissed) storage.setItem(INSTALL_BANNER_DISMISSED_KEY, '1');
    else storage.removeItem(INSTALL_BANNER_DISMISSED_KEY);
  } catch {
    // Ignore storage errors for non-critical banner preference.
  }
}

/**
 * Remove all Home Fitness Studio localStorage keys during an explicit user-confirmed reset.
 */
export function clearAppStorage(
  storage: Pick<Storage, 'removeItem'> | null = typeof window !== 'undefined'
    ? window.localStorage
    : null,
): void {
  if (!storage) return;
  try {
    storage.removeItem(V4_STORAGE_KEY);
    storage.removeItem(V3_STORAGE_KEY);
    storage.removeItem(SESSION_CHECKPOINT_KEY);
    storage.removeItem(INSTALL_BANNER_DISMISSED_KEY);
    storage.removeItem(LEGACY_V2_KEYS.EXERCISES);
    storage.removeItem(LEGACY_V2_KEYS.SETTINGS);
    storage.removeItem(LEGACY_V2_KEYS.HISTORY);
  } catch {
    // Ignore storage errors when clearing during recovery.
  }
}
