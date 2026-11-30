import { describe, expect, it } from 'vitest';
import { createDefaultAppData } from '../src/domain/defaults';
import { parseAppData } from '../src/domain/migrations';
import {
  buildWeeklyPlanIcs,
  computeWeeklyPlanProgress,
  DEFAULT_WEEKDAYS_BY_FREQUENCY,
  generateWeeklyPlan,
  updatePlannedDay,
} from '../src/domain/planner';
import type { AppDataV4, SessionRecord } from '../src/domain/schema';
import type { StorageAdapter } from '../src/services/storage';
import { createWorkoutStore } from '../src/state/workoutStore';

function createMemoryStorage(initial?: AppDataV4): StorageAdapter {
  let stored = initial ?? createDefaultAppData('2026-01-01T00:00:00.000Z');
  return {
    load: () => structuredClone(stored),
    save: (next) => {
      stored = structuredClone(next);
      return true;
    },
  };
}

function makeSession(completedAt: string): SessionRecord {
  return {
    id: `sess-${completedAt}`,
    routineId: 'routine-1',
    routineName: 'Test Circuit',
    completedAt,
    durationSec: 900,
    rounds: 3,
    exerciseCount: 6,
    source: 'completed',
  };
}

describe('Phase 8 PR A — Pure Weekly Workout Planner & .ics Calendar Export', () => {
  it('auto-generates balanced Monday-first splits across frequencies and styles with deduplication', () => {
    const strength3 = generateWeeklyPlan({
      weekdays: [5, 1, 3, 1], // unsorted + duplicate Monday
      defaultDurationMin: 20,
      defaultStyle: 'strength',
      reminderTime: '18:30',
      updatedAt: '2026-05-01T10:00:00.000Z',
    });

    expect(strength3.days.map((d) => d.weekday)).toEqual([1, 3, 5]);
    expect(strength3.days.map((d) => d.focus)).toEqual(['upper', 'lower', 'full']);
    expect(strength3.days.every((d) => d.durationMin === 20 && d.style === 'strength')).toBe(true);
    expect(strength3.reminderTime).toBe('18:30');

    const pilates4 = generateWeeklyPlan({
      weekdays: DEFAULT_WEEKDAYS_BY_FREQUENCY[4]!,
      defaultDurationMin: 15,
      defaultStyle: 'pilates',
      reminderTime: 'invalid-time',
    });
    expect(pilates4.days.map((d) => d.weekday)).toEqual([1, 2, 4, 6]);
    expect(pilates4.days.map((d) => d.focus)).toEqual(['abs', 'lower', 'upper', 'full']);
    expect(pilates4.reminderTime).toBe('18:00');
  });

  it('supports immutable per-day overrides for focus, style, and duration', () => {
    const plan = generateWeeklyPlan({
      weekdays: [1, 3, 5],
      defaultDurationMin: 15,
      defaultStyle: 'strength',
      updatedAt: '2026-05-01T10:00:00.000Z',
    });

    const updated = updatePlannedDay(
      plan,
      3,
      { focus: 'abs', style: 'pilates', durationMin: 10 },
      '2026-05-02T10:00:00.000Z',
    );
    expect(updated).not.toBe(plan);
    expect(updated.days[1]).toEqual({
      weekday: 3,
      focus: 'abs',
      style: 'pilates',
      durationMin: 10,
    });
    // Original plan remains untouched
    expect(plan.days[1]!.style).toBe('strength');

    // Patching an unscheduled weekday is a safe no-op
    expect(updatePlannedDay(plan, 0, { focus: 'full' })).toBe(plan);
  });

  it('computes flexible-week completion progress and next planned day from history[]', () => {
    const plan = generateWeeklyPlan({
      weekdays: [1, 3, 5], // Mon, Wed, Fri
      defaultDurationMin: 15,
      defaultStyle: 'strength',
    });

    // Wednesday, 2026-05-06 at 14:00 local time (Mon = May 4, Sun = May 10)
    const wednesday = new Date(2026, 4, 6, 14, 0, 0);
    const history: SessionRecord[] = [
      makeSession(new Date(2026, 4, 4, 18, 0, 0).toISOString()), // Mon (this week)
      makeSession(new Date(2026, 4, 3, 18, 0, 0).toISOString()), // Prev Sun (last week - ignored)
    ];

    const progressBefore = computeWeeklyPlanProgress(plan, history, wednesday);
    expect(progressBefore.completedCount).toBe(1);
    expect(progressBefore.targetCount).toBe(3);
    expect(progressBefore.completedWeekdays).toEqual([1]);
    expect(progressBefore.todaysPlan?.weekday).toBe(3);
    expect(progressBefore.isTodayCompleted).toBe(false);
    expect(progressBefore.nextPlannedDay?.weekday).toBe(3);

    // After completing Wednesday's workout, today is marked done and next moves to Friday (5)
    const historyAfter = [...history, makeSession(new Date(2026, 4, 6, 18, 15, 0).toISOString())];
    const progressAfter = computeWeeklyPlanProgress(plan, historyAfter, wednesday);
    expect(progressAfter.completedCount).toBe(2);
    expect(progressAfter.completedWeekdays).toEqual([1, 3]);
    expect(progressAfter.isTodayCompleted).toBe(true);
    expect(progressAfter.nextPlannedDay?.weekday).toBe(5);
  });

  it('builds a valid RFC 5545 .ics calendar with weekly RRULEs and 15-min VALARMs', () => {
    const plan = generateWeeklyPlan({
      weekdays: [1, 3, 5],
      defaultDurationMin: 20,
      defaultStyle: 'strength',
      reminderTime: '07:30',
    });
    const now = new Date(2026, 4, 4, 6, 0, 0); // Monday May 4, 2026
    const ics = buildWeeklyPlanIcs(plan, now, 15);

    expect(ics.startsWith('BEGIN:VCALENDAR\r\n')).toBe(true);
    expect(ics.endsWith('END:VCALENDAR\r\n')).toBe(true);
    expect(ics).toContain('RRULE:FREQ=WEEKLY;BYDAY=MO');
    expect(ics).toContain('RRULE:FREQ=WEEKLY;BYDAY=WE');
    expect(ics).toContain('RRULE:FREQ=WEEKLY;BYDAY=FR');
    expect(ics).toContain('DTSTART:20260504T073000');
    expect(ics).toContain('DTEND:20260504T075000');
    expect(ics).toContain('BEGIN:VALARM\r\nACTION:DISPLAY\r\nTRIGGER:-PT15M');
    expect((ics.match(/BEGIN:VEVENT/g) ?? []).length).toBe(3);
  });

  it('persists weeklyPlan through WorkoutStore and preserves it across JSON backup import/export', () => {
    const storage = createMemoryStorage();
    const store = createWorkoutStore({ storage });

    const plan = generateWeeklyPlan({
      weekdays: [1, 4],
      defaultDurationMin: 15,
      defaultStyle: 'mobility',
      reminderTime: '19:00',
    });
    store.setWeeklyPlan(plan);
    expect(store.getState().data.weeklyPlan?.days).toHaveLength(2);

    store.updatePlannedDay(4, { focus: 'abs', durationMin: 10 });
    expect(store.getState().data.weeklyPlan?.days[1]?.focus).toBe('abs');
    expect(store.getState().data.weeklyPlan?.days[1]?.durationMin).toBe(10);

    // JSON backup round-trip via parseAppData preserves weeklyPlan losslessly
    const exported = store.exportJson();
    const parsed = parseAppData(JSON.parse(exported), createDefaultAppData());
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.data.weeklyPlan?.reminderTime).toBe('19:00');
      expect(parsed.data.weeklyPlan?.days[1]?.focus).toBe('abs');
    }

    store.clearWeeklyPlan();
    expect(store.getState().data.weeklyPlan).toBeUndefined();
    store.destroy();
  });
});
