import { useEffect, useMemo, useState } from 'preact/hooks';
import { SegmentedControl } from '@/components/ui/segmented-control';
import {
  computeWeeklyPlanProgress,
  DEFAULT_WEEKDAYS_BY_FREQUENCY,
  FOCUS_LABELS,
  generateWeeklyPlan,
  type PlannedDayPatch,
} from '../../domain/planner';
import {
  WEEKDAY_ORDER,
  WEEKDAY_SHORT_LABELS,
  WORKOUT_DURATIONS,
  WORKOUT_STYLE_LABELS,
  WORKOUT_STYLES,
  type PlannedDay,
  type SessionRecord,
  type TargetMuscleGroup,
  type Weekday,
  type WeeklyPlan,
  type WorkoutDurationMin,
  type WorkoutStyle,
} from '../../domain/schema';

export interface WeeklyPlanPanelProps {
  weeklyPlan?: WeeklyPlan;
  history: readonly SessionRecord[];
  preferredStyle: WorkoutStyle;
  onSavePlan: (plan: WeeklyPlan) => void;
  onUpdateDay: (weekday: Weekday, patch: PlannedDayPatch) => void;
  onClearPlan: () => void;
  onStartPlannedDay: (day: PlannedDay) => void;
  onExportCalendar: (plan: WeeklyPlan) => void;
}

const TARGET_FOCUSES: readonly TargetMuscleGroup[] = ['full', 'upper', 'lower', 'abs'] as const;
const QUICK_FREQUENCIES = [2, 3, 4, 5] as const;

export function WeeklyPlanPanel({
  weeklyPlan,
  history,
  preferredStyle,
  onSavePlan,
  onUpdateDay,
  onClearPlan,
  onStartPlannedDay,
  onExportCalendar,
}: WeeklyPlanPanelProps) {
  const [selectedWeekdays, setSelectedWeekdays] = useState<Weekday[]>(() =>
    weeklyPlan ? weeklyPlan.days.map((d) => d.weekday) : [...DEFAULT_WEEKDAYS_BY_FREQUENCY[3]!],
  );
  const [defaultStyle, setDefaultStyle] = useState<WorkoutStyle>(
    weeklyPlan?.defaultStyle ?? preferredStyle,
  );
  const [defaultDurationMin, setDefaultDurationMin] = useState<WorkoutDurationMin>(
    weeklyPlan?.defaultDurationMin ?? 15,
  );
  const [reminderTime, setReminderTime] = useState<string>(weeklyPlan?.reminderTime ?? '18:00');
  const [editingWeekday, setEditingWeekday] = useState<Weekday | null>(null);

  useEffect(() => {
    if (!weeklyPlan) return;
    setSelectedWeekdays(weeklyPlan.days.map((d) => d.weekday));
    setDefaultStyle(weeklyPlan.defaultStyle);
    setDefaultDurationMin(weeklyPlan.defaultDurationMin);
    setReminderTime(weeklyPlan.reminderTime);
  }, [weeklyPlan]);

  const progress = useMemo(
    () => (weeklyPlan ? computeWeeklyPlanProgress(weeklyPlan, history) : null),
    [weeklyPlan, history],
  );

  const todayWeekday = new Date().getDay() as Weekday;

  const toggleWeekday = (wd: Weekday): void => {
    setSelectedWeekdays((prev) => {
      if (prev.includes(wd)) {
        return prev.length > 1 ? prev.filter((d) => d !== wd) : prev;
      }
      return WEEKDAY_ORDER.filter((d) => d === wd || prev.includes(d));
    });
  };

  const applyFrequencyPreset = (count: number): void => {
    const preset = DEFAULT_WEEKDAYS_BY_FREQUENCY[count];
    if (preset) setSelectedWeekdays([...preset]);
  };

  const handleGenerate = (): void => {
    const plan = generateWeeklyPlan({
      weekdays: selectedWeekdays,
      defaultDurationMin,
      defaultStyle,
      reminderTime,
    });
    setEditingWeekday(null);
    onSavePlan(plan);
  };

  return (
    <div class="space-y-4">
      {/* Schedule Generator Card */}
      <section class="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Weekly Schedule Builder
          </h3>
          <div class="flex items-center gap-1 shrink-0">
            {QUICK_FREQUENCIES.map((freq) => {
              const active = selectedWeekdays.length === freq;
              return (
                <button
                  key={freq}
                  type="button"
                  onClick={() => applyFrequencyPreset(freq)}
                  class={`px-2 py-0.5 rounded-md text-[11px] font-bold border transition ${
                    active
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {freq}d
                </button>
              );
            })}
          </div>
        </div>

        {/* Preferred Weekdays */}
        <div class="grid grid-cols-7 gap-1" role="group" aria-label="Preferred workout days">
          {WEEKDAY_ORDER.map((wd) => {
            const active = selectedWeekdays.includes(wd);
            return (
              <button
                key={wd}
                type="button"
                data-testid={`plan-weekday-${wd}`}
                aria-pressed={active}
                onClick={() => toggleWeekday(wd)}
                class={`py-1.5 rounded-lg text-[11px] font-bold border transition ${
                  active
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {WEEKDAY_SHORT_LABELS[wd]}
              </button>
            );
          })}
        </div>

        {/* Style, Duration & Reminder Time */}
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          <div class="min-w-0">
            <span class="block text-[11px] font-semibold text-slate-400 mb-1">Style</span>
            <SegmentedControl<WorkoutStyle>
              value={defaultStyle}
              onChange={setDefaultStyle}
              ariaLabel="Weekly plan style"
              size="xs"
              options={WORKOUT_STYLES.map((style) => ({
                value: style,
                label: WORKOUT_STYLE_LABELS[style],
              }))}
              className="w-full"
            />
          </div>
          <div class="grid grid-cols-2 gap-2 min-w-0">
            <div class="min-w-0">
              <span class="block text-[11px] font-semibold text-slate-400 mb-1">Duration</span>
              <SegmentedControl<string>
                value={String(defaultDurationMin)}
                onChange={(val) => setDefaultDurationMin(Number(val) as WorkoutDurationMin)}
                ariaLabel="Weekly plan duration"
                size="xs"
                options={WORKOUT_DURATIONS.map((d) => ({ value: String(d), label: `${d}m` }))}
                className="w-full"
              />
            </div>
            <div class="min-w-0">
              <label
                for="plan-reminder-time"
                class="block text-[11px] font-semibold text-slate-400 mb-1"
              >
                Reminder
              </label>
              <input
                id="plan-reminder-time"
                type="time"
                value={reminderTime}
                onInput={(e) => setReminderTime((e.target as HTMLInputElement).value || '18:00')}
                class="w-full px-2 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        <button
          type="button"
          data-testid="generate-weekly-plan-btn"
          onClick={handleGenerate}
          class="w-full py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition active:scale-[0.99]"
        >
          {weeklyPlan ? 'Regenerate Balanced Schedule' : 'Generate Weekly Schedule'}
        </button>
      </section>

      {/* Active Weekly Schedule */}
      {weeklyPlan && progress && (
        <section data-testid="active-weekly-plan" class="space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <div class="min-w-0">
              <h4 class="text-sm font-bold text-white">Your Weekly Schedule</h4>
              <p data-testid="weekly-plan-progress" class="text-[11px] text-slate-400">
                {progress.completedCount} / {progress.targetCount} workouts this week • Flexible
                order
              </p>
            </div>
            <button
              type="button"
              onClick={onClearPlan}
              class="text-[11px] font-semibold text-slate-400 hover:text-rose-300 transition shrink-0"
            >
              Clear Plan
            </button>
          </div>

          <div class="space-y-2">
            {weeklyPlan.days.map((day) => {
              const isToday = day.weekday === todayWeekday;
              const isDone = progress.completedWeekdays.includes(day.weekday);
              const isCustomizing = editingWeekday === day.weekday;

              return (
                <div
                  key={day.weekday}
                  data-testid={`planned-day-${day.weekday}`}
                  class={`p-3 rounded-2xl border space-y-2 transition ${
                    isToday
                      ? 'bg-emerald-950/35 border-emerald-500/45'
                      : 'bg-slate-950 border-slate-800'
                  }`}
                >
                  <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                      <span
                        class={`px-2 py-0.5 rounded-lg text-[11px] font-extrabold uppercase shrink-0 ${
                          isDone
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : isToday
                              ? 'bg-emerald-500 text-slate-950'
                              : 'bg-slate-900 text-slate-300 border border-slate-800'
                        }`}
                      >
                        {WEEKDAY_SHORT_LABELS[day.weekday]}
                        {isDone ? ' ✓' : ''}
                      </span>
                      <div class="min-w-0">
                        <span class="text-xs font-bold text-white block truncate">
                          {FOCUS_LABELS[day.focus]}
                        </span>
                        <span class="text-[11px] text-slate-400 block truncate">
                          {WORKOUT_STYLE_LABELS[day.style]} • {day.durationMin} min
                          {isToday && !isDone ? ' • Today' : ''}
                        </span>
                      </div>
                    </div>

                    <div class="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setEditingWeekday(isCustomizing ? null : day.weekday)}
                        class="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] font-semibold text-slate-300 transition"
                      >
                        {isCustomizing ? 'Done' : 'Edit'}
                      </button>
                      <button
                        type="button"
                        data-testid={`start-planned-day-${day.weekday}`}
                        onClick={() => onStartPlannedDay(day)}
                        class="px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-[11px] font-bold text-emerald-300 transition"
                      >
                        Start
                      </button>
                    </div>
                  </div>

                  {isCustomizing && (
                    <div class="grid grid-cols-3 gap-1.5 pt-2 border-t border-slate-800/80">
                      <select
                        aria-label={`${WEEKDAY_SHORT_LABELS[day.weekday]} focus`}
                        value={day.focus}
                        onChange={(e) =>
                          onUpdateDay(day.weekday, {
                            focus: (e.target as HTMLSelectElement).value as TargetMuscleGroup,
                          })
                        }
                        class="px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-[11px] text-white focus:border-emerald-500 focus:outline-none"
                      >
                        {TARGET_FOCUSES.map((f) => (
                          <option key={f} value={f}>
                            {FOCUS_LABELS[f]}
                          </option>
                        ))}
                      </select>
                      <select
                        aria-label={`${WEEKDAY_SHORT_LABELS[day.weekday]} style`}
                        value={day.style}
                        onChange={(e) =>
                          onUpdateDay(day.weekday, {
                            style: (e.target as HTMLSelectElement).value as WorkoutStyle,
                          })
                        }
                        class="px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-[11px] text-white focus:border-emerald-500 focus:outline-none"
                      >
                        {WORKOUT_STYLES.map((s) => (
                          <option key={s} value={s}>
                            {WORKOUT_STYLE_LABELS[s]}
                          </option>
                        ))}
                      </select>
                      <select
                        aria-label={`${WEEKDAY_SHORT_LABELS[day.weekday]} duration`}
                        value={day.durationMin}
                        onChange={(e) =>
                          onUpdateDay(day.weekday, {
                            durationMin: Number(
                              (e.target as HTMLSelectElement).value,
                            ) as WorkoutDurationMin,
                          })
                        }
                        class="px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-[11px] text-white focus:border-emerald-500 focus:outline-none"
                      >
                        {WORKOUT_DURATIONS.map((d) => (
                          <option key={d} value={d}>
                            {d} min
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Zero-Backend OS Calendar Reminder Export */}
          <div class="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <p class="text-[11px] text-slate-400 leading-relaxed">
              Get native phone &amp; watch reminders at{' '}
              <span class="font-mono font-semibold text-slate-200">{weeklyPlan.reminderTime}</span>{' '}
              even when the offline app is closed.
            </p>
            <button
              type="button"
              data-testid="export-plan-ics-btn"
              onClick={() => onExportCalendar(weeklyPlan)}
              class="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-emerald-300 transition"
            >
              Add Reminders to Calendar (.ics)
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
