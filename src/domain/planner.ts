/**
 * Pure Weekly Workout Plan generator, flexible-week completion tracker,
 * and RFC 5545 `.ics` calendar reminder exporter (Phase 8 / PR A).
 * Zero DOM, browser, or UI dependencies.
 */

import {
  WEEKDAY_ORDER,
  WORKOUT_STYLE_LABELS,
  type PlannedDay,
  type SessionRecord,
  type TargetMuscleGroup,
  type Weekday,
  type WeeklyPlan,
  type WorkoutDurationMin,
  type WorkoutStyle,
} from './schema';

export const FOCUS_LABELS: Record<TargetMuscleGroup, string> = {
  full: 'Full Body',
  upper: 'Upper Body',
  lower: 'Lower Body',
  abs: 'Abs & Core',
};

export const DEFAULT_WEEKDAYS_BY_FREQUENCY: Record<number, readonly Weekday[]> = {
  1: [1],
  2: [1, 4],
  3: [1, 3, 5],
  4: [1, 2, 4, 6],
  5: [1, 2, 3, 5, 6],
  6: [1, 2, 3, 4, 5, 6],
  7: [1, 2, 3, 4, 5, 6, 0],
};

const STRENGTH_SPLITS: Record<number, readonly TargetMuscleGroup[]> = {
  1: ['full'],
  2: ['full', 'full'],
  3: ['upper', 'lower', 'full'],
  4: ['upper', 'lower', 'abs', 'full'],
  5: ['upper', 'lower', 'abs', 'upper', 'lower'],
  6: ['upper', 'lower', 'abs', 'upper', 'lower', 'full'],
  7: ['upper', 'lower', 'abs', 'upper', 'lower', 'abs', 'full'],
};

const PILATES_SPLITS: Record<number, readonly TargetMuscleGroup[]> = {
  1: ['full'],
  2: ['abs', 'full'],
  3: ['abs', 'lower', 'full'],
  4: ['abs', 'lower', 'upper', 'full'],
  5: ['abs', 'lower', 'upper', 'abs', 'full'],
  6: ['abs', 'lower', 'upper', 'abs', 'lower', 'full'],
  7: ['abs', 'lower', 'upper', 'abs', 'lower', 'upper', 'full'],
};

const MOBILITY_SPLITS: Record<number, readonly TargetMuscleGroup[]> = {
  1: ['full'],
  2: ['upper', 'lower'],
  3: ['upper', 'lower', 'full'],
  4: ['upper', 'lower', 'abs', 'full'],
  5: ['upper', 'lower', 'full', 'upper', 'lower'],
  6: ['upper', 'lower', 'abs', 'full', 'upper', 'lower'],
  7: ['upper', 'lower', 'abs', 'full', 'upper', 'lower', 'full'],
};

const ICS_BYDAY: Record<Weekday, string> = {
  0: 'SU',
  1: 'MO',
  2: 'TU',
  3: 'WE',
  4: 'TH',
  5: 'FR',
  6: 'SA',
};

export interface GenerateWeeklyPlanInput {
  weekdays: readonly Weekday[];
  defaultDurationMin: WorkoutDurationMin;
  defaultStyle: WorkoutStyle;
  reminderTime?: string;
  updatedAt?: string;
}

export interface PlannedDayPatch {
  focus?: TargetMuscleGroup;
  style?: WorkoutStyle;
  durationMin?: WorkoutDurationMin;
}

export interface WeeklyPlanProgress {
  /** Total sessions logged in the current Mon-Sun local week. */
  completedCount: number;
  /** Target sessions per week (`plan.days.length`). */
  targetCount: number;
  /** Distinct weekdays in the current Mon-Sun week with >= 1 completed session. */
  completedWeekdays: Weekday[];
  /** Planned workout for today's weekday, if today is scheduled. */
  todaysPlan: PlannedDay | null;
  /** True when at least one session was completed today. */
  isTodayCompleted: boolean;
  /** Next upcoming planned day in the week (including today if not yet done). */
  nextPlannedDay: PlannedDay | null;
}

function sanitizeReminderTime(value: string | undefined): string {
  if (typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value.trim())) {
    return value.trim();
  }
  return '18:00';
}

function resolveSplit(style: WorkoutStyle, count: number): readonly TargetMuscleGroup[] {
  const clamped = Math.min(7, Math.max(1, count));
  const table =
    style === 'pilates' ? PILATES_SPLITS : style === 'mobility' ? MOBILITY_SPLITS : STRENGTH_SPLITS;
  return table[clamped] ?? ['full'];
}

/**
 * Auto-generate a balanced weekly workout schedule ordered Monday-first.
 * Deduplicates weekdays and distributes muscle-group focuses evenly across the week.
 */
export function generateWeeklyPlan(input: GenerateWeeklyPlanInput): WeeklyPlan {
  const uniqueSet = new Set<Weekday>(input.weekdays);
  const orderedWeekdays = WEEKDAY_ORDER.filter((wd) => uniqueSet.has(wd));
  const finalWeekdays = orderedWeekdays.length > 0 ? orderedWeekdays : ([1, 3, 5] as Weekday[]);
  const split = resolveSplit(input.defaultStyle, finalWeekdays.length);

  const days: PlannedDay[] = finalWeekdays.map((weekday, idx) => ({
    weekday,
    focus: split[idx] ?? 'full',
    style: input.defaultStyle,
    durationMin: input.defaultDurationMin,
  }));

  return {
    reminderTime: sanitizeReminderTime(input.reminderTime),
    defaultDurationMin: input.defaultDurationMin,
    defaultStyle: input.defaultStyle,
    days,
    updatedAt: input.updatedAt ?? new Date().toISOString(),
  };
}

/**
 * Immutably override a single planned day's focus, style, or duration.
 */
export function updatePlannedDay(
  plan: WeeklyPlan,
  weekday: Weekday,
  patch: PlannedDayPatch,
  updatedAt = new Date().toISOString(),
): WeeklyPlan {
  let changed = false;
  const days = plan.days.map((day) => {
    if (day.weekday !== weekday) return day;
    changed = true;
    return {
      ...day,
      ...(patch.focus !== undefined ? { focus: patch.focus } : {}),
      ...(patch.style !== undefined ? { style: patch.style } : {}),
      ...(patch.durationMin !== undefined ? { durationMin: patch.durationMin } : {}),
    };
  });
  return changed ? { ...plan, days, updatedAt } : plan;
}

function startOfLocalWeekMonday(now: Date): Date {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const offsetFromMonday = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - offsetFromMonday);
  d.setHours(0, 0, 0, 0);
  return d;
}

/**
 * Compute flexible-week completion progress purely from `history[]` in the current Mon-Sun week.
 */
export function computeWeeklyPlanProgress(
  plan: WeeklyPlan,
  history: readonly SessionRecord[],
  now = new Date(),
): WeeklyPlanProgress {
  const weekStart = startOfLocalWeekMonday(now);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 7);

  let completedCount = 0;
  const completedWeekdaySet = new Set<Weekday>();

  for (const record of history) {
    const dt = new Date(record.completedAt);
    if (Number.isNaN(dt.getTime())) continue;
    if (dt >= weekStart && dt < weekEnd) {
      completedCount += 1;
      completedWeekdaySet.add(dt.getDay() as Weekday);
    }
  }

  const todayWeekday = now.getDay() as Weekday;
  const todaysPlan = plan.days.find((d) => d.weekday === todayWeekday) ?? null;
  const isTodayCompleted = completedWeekdaySet.has(todayWeekday);
  const completedWeekdays = WEEKDAY_ORDER.filter((wd) => completedWeekdaySet.has(wd));

  // Find next planned day starting from today (wrapping around the week)
  const todayOrderIdx = WEEKDAY_ORDER.indexOf(todayWeekday);
  let nextPlannedDay: PlannedDay | null = null;
  for (let offset = 0; offset < 7; offset += 1) {
    const wd = WEEKDAY_ORDER[(todayOrderIdx + offset) % 7]!;
    if (offset === 0 && isTodayCompleted) continue;
    const match = plan.days.find((d) => d.weekday === wd);
    if (match) {
      nextPlannedDay = match;
      break;
    }
  }

  return {
    completedCount,
    targetCount: plan.days.length,
    completedWeekdays,
    todaysPlan,
    isTodayCompleted,
    nextPlannedDay,
  };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function formatIcsLocalDateTime(date: Date): string {
  return `${date.getFullYear()}${pad2(date.getMonth() + 1)}${pad2(date.getDate())}T${pad2(date.getHours())}${pad2(date.getMinutes())}00`;
}

function formatIcsUtcStamp(date: Date): string {
  return `${date.getUTCFullYear()}${pad2(date.getUTCMonth() + 1)}${pad2(date.getUTCDate())}T${pad2(date.getUTCHours())}${pad2(date.getUTCMinutes())}${pad2(date.getUTCSeconds())}Z`;
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

/**
 * Build a standards-compliant RFC 5545 `.ics` calendar file with recurring weekly workout
 * reminders (15-minute `VALARM`) that fire natively on Android, iOS, and Desktop even when
 * the offline PWA is closed.
 */
export function buildWeeklyPlanIcs(
  plan: WeeklyPlan,
  now = new Date(),
  alarmMinutesBefore = 15,
): string {
  const [hourStr, minStr] = sanitizeReminderTime(plan.reminderTime).split(':');
  const hour = Number(hourStr);
  const minute = Number(minStr);
  const dtStamp = formatIcsUtcStamp(now);
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const todayWeekday = todayMidnight.getDay();

  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Home Fitness Studio//Weekly Workout Planner//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Circuit Studio Weekly Plan',
  ];

  for (const day of plan.days) {
    const daysUntil = (day.weekday - todayWeekday + 7) % 7;
    const start = new Date(todayMidnight);
    start.setDate(start.getDate() + daysUntil);
    start.setHours(hour, minute, 0, 0);

    const end = new Date(start.getTime() + day.durationMin * 60_000);
    const styleLabel = WORKOUT_STYLE_LABELS[day.style];
    const focusLabel = FOCUS_LABELS[day.focus];
    const summary = `Circuit Studio: ${focusLabel} (${styleLabel}, ${day.durationMin}m)`;
    const description = `Scheduled ${day.durationMin}-minute ${styleLabel} workout focusing on ${focusLabel}. Open Circuit Studio to start.`;
    const byDay = ICS_BYDAY[day.weekday];

    lines.push(
      'BEGIN:VEVENT',
      `UID:circuit-studio-plan-${byDay.toLowerCase()}@home-fitness.local`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART:${formatIcsLocalDateTime(start)}`,
      `DTEND:${formatIcsLocalDateTime(end)}`,
      `RRULE:FREQ=WEEKLY;BYDAY=${byDay}`,
      `SUMMARY:${escapeIcsText(summary)}`,
      `DESCRIPTION:${escapeIcsText(description)}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `TRIGGER:-PT${Math.max(0, Math.round(alarmMinutesBefore))}M`,
      `DESCRIPTION:${escapeIcsText(summary)}`,
      'END:VALARM',
      'END:VEVENT',
    );
  }

  lines.push('END:VCALENDAR', '');
  return lines.join('\r\n');
}
