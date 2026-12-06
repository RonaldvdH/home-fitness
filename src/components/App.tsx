import { lazy, Suspense } from 'preact/compat';
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { computeWeeklyPlanProgress } from '../domain/planner';
import type { Exercise } from '../domain/schema';
import {
  createFoldableController,
  type FloorModeSnapshot,
  type FoldableController,
} from '../services/foldable';
import {
  createPwaUpdateController,
  describeUpdateCheckResult,
  type PwaUpdateController,
  type PwaUpdateSnapshot,
  type UpdateCheckResult,
} from '../services/pwa';
import { launchPlannedDay } from '../state/launchPlannedDay';
import {
  shallowEqual,
  useStoreSelector,
  useWorkoutStore,
  WorkoutStoreProvider,
} from '../state/storeContext';
import {
  createWorkoutStore,
  type WorkoutStore,
  type WorkoutStoreState,
} from '../state/workoutStore';
import { AppModals, type ActiveModal } from './AppModals';
import { HeaderBar } from './HeaderBar';
import { RoutineSidebar } from './RoutineSidebar';
import { ToastHost } from './ToastHost';
import { WorkoutStage } from './WorkoutStage';

const FlexWorkoutView = lazy(() =>
  import('./FlexWorkoutView').then((m) => ({ default: m.FlexWorkoutView })),
);

export interface AppProps {
  store?: WorkoutStore;
  foldable?: FoldableController;
  pwa?: PwaUpdateController;
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

function selectPreviewExercise(state: WorkoutStoreState): Exercise | null {
  return (
    state.previewExerciseItem ??
    (state.previewExerciseId
      ? (state.activeRoutine.exercises.find((ex) => ex.id === state.previewExerciseId) ?? null)
      : null)
  );
}

function PwaUpdateBridge({
  pwa,
  pwaState,
}: {
  pwa: PwaUpdateController;
  pwaState: PwaUpdateSnapshot;
}) {
  const store = useWorkoutStore();
  const isRunning = useStoreSelector((s) => s.timer.status === 'running');
  const updateToastIdRef = useRef<number | null>(null);

  useEffect(() => {
    const canPrompt = pwaState.updateAvailable && !isRunning;
    if (canPrompt && updateToastIdRef.current === null) {
      updateToastIdRef.current = store.pushToast('Update available', 'info', {
        persistent: true,
        action: {
          label: 'Refresh',
          onClick: () => {
            void pwa.applyUpdate();
          },
        },
      });
    } else if (!pwaState.updateAvailable && updateToastIdRef.current !== null) {
      store.dismissToast(updateToastIdRef.current);
      updateToastIdRef.current = null;
    }
  }, [pwaState.updateAvailable, isRunning, store, pwa]);

  return null;
}

function ConnectedHeaderBar({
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

function ConnectedWorkoutStage({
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

function ConnectedRoutineSidebar({
  onAddExercise,
  onOpenLibrary,
  onEditExercise,
}: {
  onAddExercise: () => void;
  onOpenLibrary: () => void;
  onEditExercise: (exercise: Exercise) => void;
}) {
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
      onAddExercise={onAddExercise}
      onOpenLibrary={onOpenLibrary}
      onPreviewExercise={(id) => store.previewExercise(id)}
      onPreviewPhaseExercise={(ex) => store.previewCatalogExercise(ex)}
      onMoveExercise={(index, delta) => store.moveExercise(index, delta)}
      onToggleExercise={(id) => store.toggleExerciseActive(id)}
      onEditExercise={onEditExercise}
      onDeleteExercise={(id) => store.deleteExercise(id)}
    />
  );
}

function ConnectedFlexView({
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

function ConnectedToastHost() {
  const store = useWorkoutStore();
  const toasts = useStoreSelector((s) => s.toasts);
  return <ToastHost toasts={toasts} onDismiss={(id) => store.dismissToast(id)} />;
}

export function App({
  store: externalStore,
  foldable: externalFoldable,
  pwa: externalPwa,
}: AppProps) {
  const store = useMemo(() => externalStore ?? createWorkoutStore(), [externalStore]);
  const foldable = useMemo(
    () => externalFoldable ?? createFoldableController(),
    [externalFoldable],
  );
  const [floorMode, setFloorMode] = useState<FloorModeSnapshot>(() => foldable.getSnapshot());

  const pwa = useMemo(() => externalPwa ?? createPwaUpdateController(), [externalPwa]);
  const [pwaState, setPwaState] = useState<PwaUpdateSnapshot>(() => pwa.getSnapshot());

  const [modal, setModal] = useState<ActiveModal>({ kind: 'none' });
  const anyModalOpen = modal.kind !== 'none';

  useEffect(() => {
    return () => {
      if (!externalStore) {
        store.destroy();
      }
    };
  }, [store, externalStore]);

  useEffect(() => {
    setFloorMode(foldable.getSnapshot());
    const unsubscribe = foldable.subscribe(() => {
      setFloorMode(foldable.getSnapshot());
    });
    return () => {
      unsubscribe();
      if (!externalFoldable) {
        foldable.destroy();
      }
    };
  }, [foldable, externalFoldable]);

  useEffect(() => {
    setPwaState(pwa.getSnapshot());
    const unsubscribe = pwa.subscribe(() => {
      setPwaState(pwa.getSnapshot());
    });
    return () => {
      unsubscribe();
      if (!externalPwa) {
        pwa.destroy();
      }
    };
  }, [pwa, externalPwa]);

  // Lock page scroll while Floor Mode is active so bottom-half taps never shift the top visual.
  useEffect(() => {
    document.documentElement.classList.toggle('floor-mode-active', floorMode.active);
    return () => {
      document.documentElement.classList.remove('floor-mode-active');
    };
  }, [floorMode.active]);

  // Hands-free keyboard controls (Space, Arrows, M, V, F, Escape) when no modal/input is focused.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (anyModalOpen || isEditableElement(event.target)) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (event.code === 'Space') {
        event.preventDefault();
        store.toggleStartPause();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        store.stepForward();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        store.stepBackward();
      } else if (event.key === 'm' || event.key === 'M') {
        event.preventDefault();
        store.toggleSound();
      } else if ((event.key === 'v' || event.key === 'V') && store.getState().voiceSupported) {
        event.preventDefault();
        store.toggleVoice();
      } else if (event.key === 'f' || event.key === 'F') {
        event.preventDefault();
        foldable.toggleFloorMode();
      } else if (event.key === 'Escape' && foldable.getSnapshot().active) {
        event.preventDefault();
        foldable.exitFloorMode();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [store, foldable, anyModalOpen]);

  const handleCheckForUpdate = async (): Promise<UpdateCheckResult | null> => {
    if (pwaState.updateAvailable) {
      await pwa.applyUpdate();
      return null;
    }
    const result = await pwa.checkForUpdate();
    const { message, tone } = describeUpdateCheckResult(result);
    store.pushToast(message, tone);
    return result;
  };

  const handleForceReload = () => {
    void pwa.forceReload();
  };

  const handleInstallApp = () => {
    void pwa.promptInstall?.().then((outcome) => {
      if (outcome === 'accepted') {
        store.pushToast('Circuit Studio installed!', 'success');
      }
    });
  };

  const canInstallApp = Boolean(pwaState.canInstall && !pwaState.isStandalone);
  const showInstallBanner = canInstallApp && !pwaState.installDismissed;

  return (
    <WorkoutStoreProvider store={store}>
      <PwaUpdateBridge pwa={pwa} pwaState={pwaState} />

      {floorMode.active ? (
        <ConnectedFlexView
          floorMode={floorMode}
          stagePaused={anyModalOpen}
          onOpenNewWorkout={() => setModal({ kind: 'new-workout' })}
          onExitFloorMode={() => foldable.exitFloorMode()}
        />
      ) : (
        <>
          <ConnectedHeaderBar
            isOnline={pwaState.isOnline !== false}
            floorModeActive={floorMode.active}
            onToggleFloorMode={() => foldable.toggleFloorMode()}
            onOpenSettings={() => setModal({ kind: 'settings', tab: 'general' })}
            onOpenHistory={() => setModal({ kind: 'history' })}
          />

          {showInstallBanner && (
            <div
              data-testid="pwa-install-banner"
              class="w-full bg-emerald-950/70 border-b border-emerald-500/30"
            >
              <div class="max-w-7xl mx-auto px-3 sm:px-6 py-2 flex items-center justify-between gap-2 text-xs">
                <span class="text-emerald-100 font-medium truncate min-w-0">
                  Install Circuit Studio for instant offline workouts
                </span>
                <div class="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleInstallApp}
                    class="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-[11px] transition"
                  >
                    Install
                  </button>
                  <button
                    type="button"
                    onClick={() => pwa.dismissInstallBanner?.()}
                    aria-label="Dismiss install banner"
                    class="px-1.5 py-1 rounded-lg text-emerald-200/80 hover:text-white hover:bg-white/10 transition"
                  >
                    ×
                  </button>
                </div>
              </div>
            </div>
          )}

          <main class="max-w-7xl mx-auto w-full px-3 sm:px-6 py-4 sm:py-5 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
            <ConnectedWorkoutStage
              stagePaused={anyModalOpen}
              onOpenNewWorkout={() => setModal({ kind: 'new-workout' })}
            />

            <ConnectedRoutineSidebar
              onAddExercise={() => setModal({ kind: 'exercise', editing: null })}
              onOpenLibrary={() => setModal({ kind: 'library' })}
              onEditExercise={(exercise) => setModal({ kind: 'exercise', editing: exercise })}
            />
          </main>
        </>
      )}

      <AppModals
        modal={modal}
        onChangeModal={setModal}
        updateAvailable={pwaState.updateAvailable}
        canInstallApp={canInstallApp}
        onInstallApp={handleInstallApp}
        onCheckForUpdate={handleCheckForUpdate}
        onForceReload={handleForceReload}
      />

      <ConnectedToastHost />
    </WorkoutStoreProvider>
  );
}
