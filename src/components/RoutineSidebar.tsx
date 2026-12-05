import { useEffect, useState } from 'preact/hooks';
import type { Exercise, TimelineStep } from '../domain/schema';
import { formatMMSS } from '../domain/timeline';

export interface RoutineSidebarProps {
  exercises: readonly Exercise[];
  timeline?: readonly TimelineStep[];
  highlightedExerciseId: string | null;
  isRunning?: boolean;
  onAddExercise: () => void;
  onOpenLibrary: () => void;
  onPreviewExercise: (id: string) => void;
  onPreviewPhaseExercise?: (exercise: Exercise) => void;
  onMoveExercise: (index: number, delta: -1 | 1) => void;
  onToggleExercise: (id: string) => void;
  onEditExercise: (exercise: Exercise) => void;
  onDeleteExercise: (id: string) => void;
}

function PhasePreviewBar({
  label,
  tone,
  steps,
  highlightedExerciseId,
  onPreview,
}: {
  label: 'Warm-Up' | 'Cool-Down';
  tone: 'amber' | 'sky';
  steps: readonly TimelineStep[];
  highlightedExerciseId: string | null;
  onPreview?: (exercise: Exercise) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  if (steps.length === 0) return null;

  const totalSec = steps.reduce((sum, step) => sum + step.duration, 0);
  const badgeClasses =
    tone === 'amber'
      ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
      : 'bg-sky-500/10 border-sky-500/30 text-sky-300';
  const activeBorder =
    tone === 'amber' ? 'border-amber-500/60 bg-amber-950/35' : 'border-sky-500/60 bg-sky-950/35';

  return (
    <div
      data-testid={label === 'Warm-Up' ? 'routine-warmup-bar' : 'routine-cooldown-bar'}
      class="rounded-2xl border border-slate-800/90 bg-slate-950/75 overflow-hidden min-w-0"
    >
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
        class="w-full px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-slate-900/70 transition min-w-0"
      >
        <div class="flex items-center gap-2 min-w-0">
          <span
            class={`px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wide shrink-0 ${badgeClasses}`}
          >
            {label}
          </span>
          <span class="text-xs text-slate-300 font-medium truncate">
            {steps.length} matched • {formatMMSS(totalSec)}
          </span>
        </div>
        <svg
          class={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform ${expanded ? 'rotate-180' : ''}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.2"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {expanded && (
        <div class="px-2 pb-2 pt-0.5 space-y-1 border-t border-slate-800/70">
          {steps.map((step) => {
            const isHighlighted = highlightedExerciseId === step.exercise.id;
            const cleanName = step.exercise.name.replace(/^(Warm-Up|Cool-Down):\s*/i, '');
            return (
              <button
                key={step.exercise.id}
                type="button"
                onClick={() => onPreview?.(step.exercise)}
                class={`w-full px-2.5 py-1.5 rounded-xl border text-left transition flex items-center justify-between gap-2 min-w-0 ${
                  isHighlighted
                    ? activeBorder
                    : 'border-slate-800/60 bg-slate-900/50 hover:border-slate-700'
                }`}
              >
                <div class="min-w-0 flex-1">
                  <div class="text-xs font-semibold text-slate-100 truncate">{cleanName}</div>
                  <div class="text-[11px] text-slate-400 truncate">{step.exercise.muscleGroup}</div>
                </div>
                <span class="text-[11px] font-mono text-slate-400 shrink-0">{step.duration}s</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function RoutineSidebar({
  exercises,
  timeline = [],
  highlightedExerciseId,
  isRunning = false,
  onAddExercise,
  onOpenLibrary,
  onPreviewExercise,
  onPreviewPhaseExercise,
  onMoveExercise,
  onToggleExercise,
  onEditExercise,
  onDeleteExercise,
}: RoutineSidebarProps) {
  const [isEditing, setIsEditing] = useState(false);

  // Auto-collapse routine editing chrome when a workout starts running
  useEffect(() => {
    if (isRunning) {
      setIsEditing(false);
    }
  }, [isRunning]);

  const activeCount = exercises.filter((ex) => ex.active).length;
  const warmupSteps = timeline.filter((step) => step.phase === 'WARM-UP');
  const cooldownSteps = timeline.filter((step) => step.phase === 'COOL-DOWN');

  return (
    <aside class="lg:col-span-4 min-w-0 flex flex-col gap-4">
      <div class="rounded-3xl bg-slate-900 border border-slate-800/90 p-4 sm:p-5 shadow-xl flex flex-col min-w-0">
        <div class="flex items-center justify-between gap-2 mb-3.5">
          <div class="min-w-0 flex-1">
            <h3 class="text-base font-bold text-white truncate">Your Circuit Routine</h3>
            <p class="text-xs text-slate-400 truncate">
              {activeCount} active • Tap a move to preview
            </p>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            {isEditing && (
              <button
                type="button"
                onClick={onAddExercise}
                class="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 font-semibold text-xs flex items-center gap-1 transition active:scale-95 shrink-0"
              >
                <svg
                  class="w-3.5 h-3.5 text-emerald-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                  aria-hidden="true"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                <span>Add Exercise</span>
              </button>
            )}
            <button
              type="button"
              data-testid="routine-edit-toggle"
              aria-pressed={isEditing}
              onClick={() => setIsEditing((prev) => !prev)}
              class={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition active:scale-95 shrink-0 ${
                isEditing
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25'
                  : `bg-slate-950 hover:bg-slate-800 border-slate-800 text-slate-300 hover:text-white ${
                      isRunning ? 'opacity-55 hover:opacity-100' : ''
                    }`
              }`}
            >
              {isEditing ? 'Done' : 'Edit'}
            </button>
          </div>
        </div>

        <div class="space-y-2 max-h-[460px] overflow-y-auto pr-0.5 sm:pr-1">
          <PhasePreviewBar
            label="Warm-Up"
            tone="amber"
            steps={warmupSteps}
            highlightedExerciseId={highlightedExerciseId}
            onPreview={onPreviewPhaseExercise}
          />

          {exercises.map((ex, idx) => {
            const isHighlighted = highlightedExerciseId === ex.id;
            return (
              <div
                key={ex.id}
                class={`group p-3 rounded-2xl border transition ${
                  isHighlighted
                    ? 'bg-emerald-950/40 border-emerald-500/60'
                    : ex.active
                      ? 'bg-slate-950/90 border-slate-800 hover:border-emerald-500/40'
                      : 'bg-slate-950/30 border-slate-800/50 opacity-55'
                }`}
              >
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onPreviewExercise(ex.id)}
                    class="min-w-0 flex-1 text-left focus:outline-none"
                  >
                    <div class="flex items-center gap-2 min-w-0">
                      <span class="text-xs font-mono font-bold text-slate-500 shrink-0">
                        {idx + 1}.
                      </span>
                      <h4 class="font-bold text-sm text-white truncate group-hover:text-emerald-300 transition">
                        {ex.name}
                      </h4>
                      {!ex.active && !isEditing && (
                        <span class="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-semibold text-slate-400 shrink-0">
                          Skipped
                        </span>
                      )}
                    </div>
                    <p class="text-xs text-slate-400 truncate pl-5 mt-0.5">{ex.muscleGroup}</p>
                  </button>

                  {isEditing && (
                    <div class="flex items-center justify-end gap-1 sm:gap-0.5 shrink-0 pl-5 sm:pl-0">
                      <button
                        type="button"
                        onClick={() => onMoveExercise(idx, -1)}
                        disabled={idx === 0}
                        aria-label={`Move ${ex.name} up`}
                        title="Move Up"
                        class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-25 transition"
                      >
                        <svg
                          class="w-3.5 h-3.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2.2"
                          aria-hidden="true"
                        >
                          <polyline points="18 15 12 9 6 15" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => onMoveExercise(idx, 1)}
                        disabled={idx === exercises.length - 1}
                        aria-label={`Move ${ex.name} down`}
                        title="Move Down"
                        class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-25 transition"
                      >
                        <svg
                          class="w-3.5 h-3.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2.2"
                          aria-hidden="true"
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleExercise(ex.id)}
                        aria-label={ex.active ? `Disable ${ex.name}` : `Enable ${ex.name}`}
                        aria-pressed={ex.active}
                        title={ex.active ? 'Included in Circuit' : 'Excluded'}
                        class={`p-1.5 rounded-lg transition ${
                          ex.active
                            ? 'text-emerald-400 bg-emerald-500/10'
                            : 'text-slate-500 bg-slate-800'
                        }`}
                      >
                        <svg
                          class="w-3.5 h-3.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2.5"
                          aria-hidden="true"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => onEditExercise(ex)}
                        aria-label={`Edit ${ex.name}`}
                        title="Edit"
                        class="p-1.5 rounded-lg text-slate-400 hover:text-sky-400 hover:bg-slate-800 transition"
                      >
                        <svg
                          class="w-3.5 h-3.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          aria-hidden="true"
                        >
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteExercise(ex.id)}
                        aria-label={`Delete ${ex.name}`}
                        title="Delete"
                        class="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition"
                      >
                        <svg
                          class="w-3.5 h-3.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          aria-hidden="true"
                        >
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          <PhasePreviewBar
            label="Cool-Down"
            tone="sky"
            steps={cooldownSteps}
            highlightedExerciseId={highlightedExerciseId}
            onPreview={onPreviewPhaseExercise}
          />
        </div>

        {/* Exercise Library Browser Entry */}
        <div
          class={`mt-4 pt-3.5 border-t border-slate-800 transition ${
            isRunning ? 'opacity-55 hover:opacity-100' : ''
          }`}
        >
          <button
            type="button"
            onClick={onOpenLibrary}
            class="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-300 hover:text-white flex items-center justify-center gap-2 transition active:scale-[0.99]"
          >
            <svg
              class="w-4 h-4 text-emerald-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
            <span>Browse All Exercises</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
