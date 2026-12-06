/**
 * Selector-isolated connected UI sections for `App.tsx`.
 * Keeping each subtree subscribed via `useStoreSelector` ensures 1 Hz timer ticks
 * only re-render the timer HUD without re-rendering the stage or sidebar.
 */

import { lazy, Suspense } from 'preact/compat';
import { computeWeeklyPlanProgress } from '../domain/planner';
import type { Exercise } from '../domain/schema';
import type { FloorModeSnapshot } from '../services/foldable';
import { launchPlannedDay } from '../state/launchPlannedDay';
import { shallowEqual, useStoreSelector, useWorkoutStore } from '../state/storeContext';
import type { WorkoutStoreState } from '../state/types';
import { HeaderBar } from './HeaderBar';
import { RoutineSidebar } from './RoutineSidebar';
import { ToastHost } from './ToastHost';
import { WorkoutStage } from './WorkoutStage';

const FlexWorkoutView = lazy(() =>
  import('./FlexWorkoutView').then((m) => ({ default: m.FlexWorkoutView })),
);

function selectPreviewExercise(state: WorkoutStoreState): Exercise | null {
  return (
    state.previewExerciseItem ??
    (state.previewExerciseId
      ? (state.activeRoutine.exercises.find((ex) => ex.id === state.previewExerciseId) ?? null)
      : null)
  );
}

export function ConnectedHeaderBar({
  isOnline,
  floorModeActive,
  onToggleFloorMode,
  onOpenSettings,
  onOpenHistory,
}: {
  isOnline: boolean;
  floorModeActive: boolean;
  onToggleFloorMode: () => void;
  onOpenSettings: () => void;
  onOpenHistory: () => void;
}) {
  const store = useWorkoutStore();
  const slice = useStoreSelector(
    (s) => ({
      currentStep: s.timeline[s.timer.currentIndex] ?? s.timeline[0]!,
      totalSteps: s.timeline.length,
      totalDurationSec: s.totalDurationSec,
      timer: s.timer,
      preferredStyle: s.preferredStyle,
      wakeLockActive: s.wakeLockActive,
    }),
    shallowEqual,
  );

  return (
    <HeaderBar
      currentStep={slice.currentStep}
      totalSteps={slice.totalSteps}
      totalDurationSec={slice.totalDurationSec}
      timer={slice.timer}
      preferredStyle={slice.preferredStyle}
      isOnline={isOnline}
      wakeLockActive={slice.wakeLockActive}
      floorModeActive={floorModeActive}
      onToggleStartPause={() => store.toggleStartPause()}
      onPrev={() => store.stepBackward()}
      onNext={() => store.stepForward()}
      onReset={() => store.reset()}
      onToggleFloorMode={onToggleFloorMode}
      onOpenSettings={onOpenSettings}
      onOpenHistory={onOpenHistory}
    />
  );
}

export function ConnectedWorkoutStage({
  stagePaused,
  onOpenNewWorkout,
}: {
  stagePaused: boolean;
  onOpenNewWorkout: () => void;
}) {
  const store = useWorkoutStore();
  const slice = useStoreSelector((s) => {
    const progress = s.data.weeklyPlan
      ? computeWeeklyPlanProgress(s.data.weeklyPlan, s.data.history)
      : null;
    return {
      routineName: s.activeRoutine.name,
      currentStep: s.timeline[s.timer.currentIndex] ?? s.timeline[0]!,
      nextStep: s.timeline[s.timer.currentIndex + 1] ?? null,
      previewExercise: selectPreviewExercise(s),
      isCompleted: s.timer.status === 'completed',
      isRunning: s.timer.status === 'running',
      demoSpeed: s.activeRoutine.settings.demoSpeed,
      demonstratorMode: s.activeRoutine.settings.demonstratorMode ?? '3d',
      avatarStyle: s.activeRoutine.settings.avatarStyle ?? 'trainer',
      stageTheme: s.activeRoutine.settings.stageTheme ?? 'terrace',
      todaysPlan: progress && !progress.isTodayCompleted ? progress.todaysPlan : null,
    };
  }, shallowEqual);

  return (
    <WorkoutStage
      routineName={slice.routineName}
      currentStep={slice.currentStep}
      nextStep={slice.nextStep}
      previewExercise={slice.previewExercise}
      isCompleted={slice.isCompleted}
      isRunning={slice.isRunning}
      demoSpeed={slice.demoSpeed}
      demonstratorMode={slice.demonstratorMode}
      avatarStyle={slice.avatarStyle}
      stageTheme={slice.stageTheme}
      stagePaused={stagePaused}
      todaysPlan={slice.todaysPlan}
      onStartTodaysPlan={(day) => launchPlannedDay(store, day)}
      onClearPreview={() => store.clearPreview()}
      onOpenNewWorkout={onOpenNewWorkout}
    />
  );
}

export function ConnectedRoutineSidebar({ onOpenLibrary }: { onOpenLibrary: () => void }) {
  const store = useWorkoutStore();
  const slice = useStoreSelector((s) => {
    const currentStep = s.timeline[s.timer.currentIndex] ?? s.timeline[0]!;
    const preview = selectPreviewExercise(s);
    return {
      exercises: s.activeRoutine.exercises,
      timeline: s.timeline,
      highlightedExerciseId: preview ? preview.id : currentStep.exercise.id,
      isRunning: s.timer.status === 'running',
    };
  }, shallowEqual);

  return (
    <RoutineSidebar
      exercises={slice.exercises}
      timeline={slice.timeline}
      highlightedExerciseId={slice.highlightedExerciseId}
      isRunning={slice.isRunning}
      onOpenLibrary={onOpenLibrary}
      onPreviewExercise={(id) => store.previewExercise(id)}
      onPreviewPhaseExercise={(ex) => store.previewCatalogExercise(ex)}
      onMoveExercise={(index, delta) => store.moveExercise(index, delta)}
      onToggleExercise={(id) => store.toggleExerciseActive(id)}
    />
  );
}

export function ConnectedFlexView({
  floorMode,
  stagePaused,
  onOpenNewWorkout,
  onExitFloorMode,
}: {
  floorMode: FloorModeSnapshot;
  stagePaused: boolean;
  onOpenNewWorkout: () => void;
  onExitFloorMode: () => void;
}) {
  const store = useWorkoutStore();
  const slice = useStoreSelector(
    (s) => ({
      routineName: s.activeRoutine.name,
      currentStep: s.timeline[s.timer.currentIndex] ?? s.timeline[0]!,
      nextStep: s.timeline[s.timer.currentIndex + 1] ?? null,
      totalSteps: s.timeline.length,
      timer: s.timer,
      previewExercise: selectPreviewExercise(s),
      demoSpeed: s.activeRoutine.settings.demoSpeed,
      demonstratorMode: s.activeRoutine.settings.demonstratorMode ?? '3d',
      avatarStyle: s.activeRoutine.settings.avatarStyle ?? 'trainer',
      stageTheme: s.activeRoutine.settings.stageTheme ?? 'terrace',
      soundEnabled: s.activeRoutine.settings.soundEnabled,
      voiceEnabled: s.activeRoutine.settings.voiceEnabled,
      voiceSupported: s.voiceSupported,
    }),
    shallowEqual,
  );

  return (
    <Suspense fallback={null}>
      <FlexWorkoutView
        routineName={slice.routineName}
        currentStep={slice.currentStep}
        nextStep={slice.nextStep}
        totalSteps={slice.totalSteps}
        timer={slice.timer}
        previewExercise={slice.previewExercise}
        demoSpeed={slice.demoSpeed}
        demonstratorMode={slice.demonstratorMode}
        avatarStyle={slice.avatarStyle}
        stageTheme={slice.stageTheme}
        stagePaused={stagePaused}
        soundEnabled={slice.soundEnabled}
        voiceEnabled={slice.voiceEnabled}
        voiceSupported={slice.voiceSupported}
        activation={floorMode.activation}
        onToggleStartPause={() => store.toggleStartPause()}
        onPrev={() => store.stepBackward()}
        onNext={() => store.stepForward()}
        onReset={() => store.reset()}
        onToggleSound={() => store.toggleSound()}
        onToggleVoice={() => store.toggleVoice()}
        onSetDemoSpeed={(speed) => store.setDemoSpeed(speed)}
        onClearPreview={() => store.clearPreview()}
        onOpenNewWorkout={onOpenNewWorkout}
        onExitFloorMode={onExitFloorMode}
      />
    </Suspense>
  );
}

export function ConnectedToastHost() {
  const store = useWorkoutStore();
  const toasts = useStoreSelector((s) => s.toasts);
  return <ToastHost toasts={toasts} onDismiss={(id) => store.dismissToast(id)} />;
}
