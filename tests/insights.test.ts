import { describe, expect, it } from 'vitest';
import {
  computeHistoryInsights,
  computeProgressionNudge,
  getNextDumbbellWeightKg,
} from '../src/domain/insights';
import type { SessionRecord, WorkoutSpace } from '../src/domain/schema';
import { resolveAudioTheme } from '../src/services/audio';

const FIXED_HOME_GYM: WorkoutSpace = {
  id: 'space-home-gym',
  name: 'Home Gym',
  availableEquipment: ['dumbbells', 'bands', 'wall', 'floor', 'foam-roller'],
  dumbbellWeightKg: 5,
  hasAdjustableWeights: false,
};

const ADJUSTABLE_HOME_GYM: WorkoutSpace = {
  ...FIXED_HOME_GYM,
  hasAdjustableWeights: true,
};

function makeSession(
  id: string,
  completedAt: string,
  overrides: Partial<SessionRecord> = {},
): SessionRecord {
  return {
    id,
    routineId: 'r-1',
    routineName: '15 min • Upper Body',
    completedAt,
    durationSec: 900,
    rounds: 3,
    exerciseCount: 4,
    source: 'completed',
    spaceId: 'space-home-gym',
    style: 'strength',
    dumbbellWeightKg: 5,
    workSec: 40,
    ...overrides,
  };
}

describe('Phase 6 pure history insights, hardware-aware nudges & auto audio theme', () => {
  const nowMs = Date.parse('2026-11-28T12:00:00.000Z'); // Saturday

  it('computes weekly streaks, minutes trained, 28-day heatmap, and structured focus breakdown', () => {
    const history: SessionRecord[] = [
      makeSession('s1', '2026-11-28T09:00:00.000Z', { routineName: '15 min • Upper Body' }),
      makeSession('s2', '2026-11-28T10:30:00.000Z', {
        routineName: 'Custom Flow',
        style: 'pilates',
        durationSec: 600,
      }),
      makeSession('s3', '2026-11-20T08:00:00.000Z', {
        routineName: '20 min • Full Body',
        durationSec: 1200,
      }),
      makeSession('s4', '2026-11-12T08:00:00.000Z', {
        routineName: 'Evening Stretch',
        style: 'mobility',
      }),
    ];

    const insights = computeHistoryInsights(history, nowMs);
    expect(insights.totalSessions).toBe(4);
    expect(insights.totalMinutes).toBe(60);
    expect(insights.sessionsThisWeek).toBe(2);
    expect(insights.minutesThisWeek).toBe(25);
    expect(insights.weeklyStreak).toBe(3);
    expect(insights.heatmap).toHaveLength(28);

    const todayCell = insights.heatmap[27]!;
    expect(todayCell.dateKey).toBe('2026-11-28');
    expect(todayCell.count).toBe(2);
    expect(todayCell.level).toBe(2);

    expect(insights.focusBreakdown.map((f) => f.label)).toEqual(
      expect.arrayContaining(['Upper Body', 'Pilates', 'Full Body', 'Mobility']),
    );
  });

  it('nudges work duration (+5s) for fixed-weight Spaces and resets immediately after upgrading', () => {
    const history: SessionRecord[] = [
      makeSession('s1', '2026-11-27T09:00:00.000Z', { workSec: 40 }),
      makeSession('s2', '2026-11-24T09:00:00.000Z', { workSec: 40 }),
      makeSession('s3', '2026-11-20T09:00:00.000Z', { workSec: 40 }),
      makeSession('s4', '2026-11-15T09:00:00.000Z', { workSec: 40 }),
    ];

    const nudge = computeProgressionNudge(
      history,
      FIXED_HOME_GYM,
      { workSec: 40, rounds: 3 },
      nowMs,
    );
    expect(nudge).toEqual({
      kind: 'duration',
      spaceId: 'space-home-gym',
      spaceName: 'Home Gym',
      currentWorkSec: 40,
      suggestedWorkSec: 45,
      recentSessionCount: 4,
    });

    // Once user upgrades to 45s, the old 40s sessions do NOT trigger another immediate nudge
    expect(
      computeProgressionNudge(history, FIXED_HOME_GYM, { workSec: 45, rounds: 3 }, nowMs),
    ).toBeNull();
  });

  it('nudges heavier dumbbells ONLY for adjustable-weight Spaces and resets immediately after bumping', () => {
    const history: SessionRecord[] = [
      makeSession('s1', '2026-11-27T09:00:00.000Z', { dumbbellWeightKg: 5 }),
      makeSession('s2', '2026-11-24T09:00:00.000Z', { dumbbellWeightKg: 5 }),
      makeSession('s3', '2026-11-20T09:00:00.000Z', { dumbbellWeightKg: 5 }),
      makeSession('s4', '2026-11-15T09:00:00.000Z', { dumbbellWeightKg: 5 }),
    ];

    const nudge = computeProgressionNudge(
      history,
      ADJUSTABLE_HOME_GYM,
      { workSec: 40, rounds: 3 },
      nowMs,
    );
    expect(nudge).toEqual({
      kind: 'weight',
      spaceId: 'space-home-gym',
      spaceName: 'Home Gym',
      currentKg: 5,
      suggestedKg: 6,
      recentSessionCount: 4,
    });

    // After bumping Space to 6kg, those 5kg sessions no longer trigger a 7.5kg nudge
    const upgradedSpace: WorkoutSpace = { ...ADJUSTABLE_HOME_GYM, dumbbellWeightKg: 6 };
    const afterUpgrade = computeProgressionNudge(
      history,
      upgradedSpace,
      { workSec: 45, rounds: 3 },
      nowMs,
    );
    expect(afterUpgrade).toBeNull();
  });

  it('resolves Auto audio theme to Soft Chimes for Pilates/Mobility and Classic Beeps for Strength', () => {
    expect(resolveAudioTheme('auto', 'strength')).toBe('classic');
    expect(resolveAudioTheme('auto', 'pilates')).toBe('chime');
    expect(resolveAudioTheme('auto', 'mobility')).toBe('chime');
    expect(resolveAudioTheme('classic', 'pilates')).toBe('classic');
    expect(resolveAudioTheme('chime', 'strength')).toBe('chime');
    expect(getNextDumbbellWeightKg(5)).toBe(6);
    expect(getNextDumbbellWeightKg(6)).toBe(7.5);
  });
});
