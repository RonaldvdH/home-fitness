/**
 * Pure workout history insights, 28-day consistency calendar, and hardware-aware
 * progression nudges (Phase 6).
 * Zero DOM, UI, or storage dependencies — accepts injectable `nowMs` for deterministic tests.
 */

import {
  clampDumbbellWeight,
  type SessionRecord,
  type WorkoutSettings,
  type WorkoutSpace,
} from './schema';

export interface HeatmapDay {
  dateKey: string;
  label: string;
  count: number;
  level: 0 | 1 | 2;
}

export interface FocusSummaryItem {
  label: string;
  count: number;
}

export interface HistoryInsights {
  totalSessions: number;
  totalMinutes: number;
  sessionsThisWeek: number;
  minutesThisWeek: number;
  weeklyStreak: number;
  heatmap: HeatmapDay[];
  focusBreakdown: FocusSummaryItem[];
}

export type ProgressionNudge =
  | {
      kind: 'weight';
      spaceId: string;
      spaceName: string;
      currentKg: number;
      suggestedKg: number;
      recentSessionCount: number;
    }
  | {
      kind: 'duration';
      spaceId: string;
      spaceName: string;
      currentWorkSec: number;
      suggestedWorkSec: number;
      recentSessionCount: number;
    }
  | {
      kind: 'rounds';
      spaceId: string;
      spaceName: string;
      currentRounds: number;
      suggestedRounds: number;
      recentSessionCount: number;
    };

const DAY_MS = 24 * 60 * 60 * 1000;

function toUtcDateKey(ms: number): string {
  const d = new Date(ms);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** Monday-anchored UTC week start timestamp (00:00:00 UTC). */
function toUtcWeekStartMs(ms: number): number {
  const d = new Date(ms);
  const dayStart = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  const weekday = (d.getUTCDay() + 6) % 7; // Mon = 0 .. Sun = 6
  return dayStart - weekday * DAY_MS;
}

function classifySessionFocus(record: SessionRecord): string {
  if (record.style === 'pilates') return 'Pilates';
  if (record.style === 'mobility') return 'Mobility';
  const lower = record.routineName.toLowerCase();
  if (lower.includes('pilates')) return 'Pilates';
  if (lower.includes('mobility') || lower.includes('stretch') || lower.includes('recovery')) {
    return 'Mobility';
  }
  if (lower.includes('full body')) return 'Full Body';
  if (lower.includes('lower')) return 'Lower Body';
  if (lower.includes('abs') || lower.includes('core')) return 'Abs & Core';
  return 'Upper Body';
}

export function computeHistoryInsights(
  history: readonly SessionRecord[],
  nowMs: number = Date.now(),
): HistoryInsights {
  const todayUtcStart = Date.UTC(
    new Date(nowMs).getUTCFullYear(),
    new Date(nowMs).getUTCMonth(),
    new Date(nowMs).getUTCDate(),
  );
  const currentWeekStart = toUtcWeekStartMs(nowMs);

  let totalSeconds = 0;
  let sessionsThisWeek = 0;
  let secondsThisWeek = 0;
  const countsByDate = new Map<string, number>();
  const activeWeeks = new Set<number>();
  const focusCounts = new Map<string, number>();

  for (const record of history) {
    const duration = Math.max(0, record.durationSec);
    totalSeconds += duration;

    const parsed = Date.parse(record.completedAt);
    if (!Number.isNaN(parsed)) {
      const dateKey = toUtcDateKey(parsed);
      countsByDate.set(dateKey, (countsByDate.get(dateKey) ?? 0) + 1);

      const weekStart = toUtcWeekStartMs(parsed);
      activeWeeks.add(weekStart);

      if (weekStart === currentWeekStart) {
        sessionsThisWeek += 1;
        secondsThisWeek += duration;
      }
    }

    const focus = classifySessionFocus(record);
    focusCounts.set(focus, (focusCounts.get(focus) ?? 0) + 1);
  }

  let weeklyStreak = 0;
  let cursorWeek = activeWeeks.has(currentWeekStart)
    ? currentWeekStart
    : currentWeekStart - 7 * DAY_MS;
  while (activeWeeks.has(cursorWeek)) {
    weeklyStreak += 1;
    cursorWeek -= 7 * DAY_MS;
  }

  const heatmap: HeatmapDay[] = [];
  for (let offset = 27; offset >= 0; offset -= 1) {
    const dayMs = todayUtcStart - offset * DAY_MS;
    const dateKey = toUtcDateKey(dayMs);
    const count = countsByDate.get(dateKey) ?? 0;
    const level: 0 | 1 | 2 = count === 0 ? 0 : count === 1 ? 1 : 2;
    heatmap.push({ dateKey, label: dateKey.slice(5), count, level });
  }

  const focusBreakdown = Array.from(focusCounts.entries())
    .map(([label, count]) => ({ label, count }))
    .toSorted((a, b) => b.count - a.count || a.label.localeCompare(b.label));

  return {
    totalSessions: history.length,
    totalMinutes: Math.round(totalSeconds / 60),
    sessionsThisWeek,
    minutesThisWeek: Math.round(secondsThisWeek / 60),
    weeklyStreak,
    heatmap,
    focusBreakdown,
  };
}

export function getNextDumbbellWeightKg(currentKg: number): number {
  const clamped = clampDumbbellWeight(currentKg, 5);
  if (clamped < 6) return clampDumbbellWeight(clamped + 1);
  if (clamped < 7.5) return 7.5;
  if (clamped < 10) return 10;
  return clampDumbbellWeight(clamped + 2.5);
}

/**
 * Hardware-aware progression nudge:
 * - Only suggests heavier dumbbells when the Space explicitly has adjustable/multiple weights
 *   and >= 4 recent sessions in that Space were completed at the current weight (resets on bump!).
 * - For fixed-weight or non-dumbbell Spaces, suggests equipment-free progression:
 *   +5s work interval (up to 60s) or +1 round (up to 6) after >= 4 recent sessions at that level.
 */
export function computeProgressionNudge(
  history: readonly SessionRecord[],
  space: WorkoutSpace,
  settings: Pick<WorkoutSettings, 'workSec' | 'rounds'>,
  nowMs: number = Date.now(),
): ProgressionNudge | null {
  const cutoffMs = nowMs - 30 * DAY_MS;
  const recentInSpace = history.filter((record) => {
    const parsed = Date.parse(record.completedAt);
    if (Number.isNaN(parsed) || parsed < cutoffMs) return false;
    return record.spaceId === undefined || record.spaceId === space.id;
  });

  // 1. Adjustable dumbbells -> weight progression when >= 4 recent strength sessions match currentKg
  if (space.hasAdjustableWeights && space.availableEquipment.includes('dumbbells')) {
    const currentKg = clampDumbbellWeight(space.dumbbellWeightKg, 5);
    if (currentKg < 50) {
      const matchingWeightCount = recentInSpace.filter((record) => {
        const focus = classifySessionFocus(record);
        if (focus === 'Pilates' || focus === 'Mobility') return false;
        return record.dumbbellWeightKg !== undefined && record.dumbbellWeightKg >= currentKg;
      }).length;

      if (matchingWeightCount >= 4) {
        const suggestedKg = getNextDumbbellWeightKg(currentKg);
        if (suggestedKg > currentKg) {
          return {
            kind: 'weight',
            spaceId: space.id,
            spaceName: space.name,
            currentKg,
            suggestedKg,
            recentSessionCount: matchingWeightCount,
          };
        }
      }
    }
  }

  // 2. Fixed-weight / bodyweight Spaces -> equipment-free duration progression (+5s up to 60s)
  if (settings.workSec < 60) {
    const matchingWorkCount = recentInSpace.filter(
      (record) => record.workSec !== undefined && record.workSec >= settings.workSec,
    ).length;

    if (matchingWorkCount >= 4) {
      return {
        kind: 'duration',
        spaceId: space.id,
        spaceName: space.name,
        currentWorkSec: settings.workSec,
        suggestedWorkSec: Math.min(60, settings.workSec + 5),
        recentSessionCount: matchingWorkCount,
      };
    }
  }

  // 3. If already at >= 60s work -> suggest +1 round (up to 6 rounds)
  if (settings.workSec >= 60 && settings.rounds < 6) {
    const matchingRoundsCount = recentInSpace.filter(
      (record) => record.rounds >= settings.rounds,
    ).length;

    if (matchingRoundsCount >= 4) {
      return {
        kind: 'rounds',
        spaceId: space.id,
        spaceName: space.name,
        currentRounds: settings.rounds,
        suggestedRounds: settings.rounds + 1,
        recentSessionCount: matchingRoundsCount,
      };
    }
  }

  return null;
}
