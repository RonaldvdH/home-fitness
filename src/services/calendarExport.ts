/**
 * Browser file download helper for exporting Weekly Workout Plans as recurring `.ics` calendars.
 */

import { buildWeeklyPlanIcs } from '../domain/planner';
import type { WeeklyPlan } from '../domain/schema';

export const CALENDAR_EXPORT_FILENAME = 'circuit-studio-weekly-plan.ics';

export function downloadWeeklyPlanIcs(
  plan: WeeklyPlan,
  now = new Date(),
  filename = CALENDAR_EXPORT_FILENAME,
): void {
  const icsContent = buildWeeklyPlanIcs(plan, now);
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
