import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/preact';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from '../src/components/App';
import { createDefaultAppData } from '../src/domain/defaults';
import type { AppDataV4 } from '../src/domain/schema';
import { createFoldableController } from '../src/services/foldable';
import type { StorageAdapter } from '../src/services/storage';
import { createWorkoutStore } from '../src/state/workoutStore';

function createMemoryAdapter(initial?: AppDataV4): StorageAdapter {
  let stored = initial ?? createDefaultAppData('2026-01-01T00:00:00.000Z');
  return {
    load: () => structuredClone(stored),
    save: (next) => {
      stored = structuredClone(next);
      return true;
    },
  };
}

afterEach(() => {
  cleanup();
});

describe('<App /> integration flows', () => {
  it('hides dumbbells during bodyweight warm-up and shows dynamic weight label on work step', async () => {
    const store = createWorkoutStore({ storage: createMemoryAdapter() });
    render(<App store={store} />);

    expect(screen.getByTestId('phase-badge').textContent).toBe('WARM-UP');
    expect(screen.getByTestId('active-exercise-title').textContent).toBe('Warm-Up: Arm Circles');
    await waitFor(() => {
      expect(screen.getByTestId('dumbbell-right').style.display).toBe('none');
    });

    fireEvent.click(screen.getByLabelText('Next step'));
    expect(screen.getByTestId('phase-badge').textContent).toBe('WARM-UP');
    expect(screen.getByTestId('active-exercise-title').textContent).toBe(
      'Warm-Up: Torso Twists & Scapular Squeezes',
    );

    fireEvent.click(screen.getByLabelText('Next step'));
    expect(screen.getByTestId('phase-badge').textContent).toBe('WARM-UP');
    expect(screen.getByTestId('active-exercise-title').textContent).toBe(
      'Warm-Up: Overhead Reaches',
    );

    fireEvent.click(screen.getByLabelText('Next step'));
    expect(screen.getByTestId('phase-badge').textContent).toBe('REST');
    expect(screen.getByTestId('active-exercise-title').textContent).toBe(
      'Get Ready: Dumbbell Overhead Shoulder Press',
    );

    fireEvent.click(screen.getByLabelText('Next step'));

    expect(screen.getByTestId('phase-badge').textContent).toBe('WORK');
    expect(screen.getByTestId('active-exercise-title').textContent).toBe(
      'Dumbbell Overhead Shoulder Press',
    );
    expect(screen.getByTestId('dumbbell-right').style.display).toBe('inline');
    expect(screen.getByTestId('dumbbell-right').textContent).toContain('5kg');

    store.destroy();
  });

  it('previews even a disabled exercise without losing active workout step progress', () => {
    const store = createWorkoutStore({ storage: createMemoryAdapter() });
    render(<App store={store} />);

    // Disable Standing Bicep Curls, then advance past 3 warm-up drills + Get Ready prep to step 5 (WORK: Overhead Press)
    fireEvent.click(screen.getByTestId('routine-edit-toggle'));
    fireEvent.click(screen.getByLabelText('Disable Standing Bicep Curls'));
    fireEvent.click(screen.getByLabelText('Next step'));
    fireEvent.click(screen.getByLabelText('Next step'));
    fireEvent.click(screen.getByLabelText('Next step'));
    fireEvent.click(screen.getByLabelText('Next step'));
    expect(screen.getByTestId('step-counter').textContent?.startsWith('5/')).toBe(true);

    // Click disabled exercise to preview
    fireEvent.click(screen.getByText('Standing Bicep Curls'));
    expect(screen.getByTestId('active-exercise-title').textContent).toBe('Standing Bicep Curls');
    expect(screen.getByText('Back to Workout')).toBeTruthy();

    // Return to workout and verify step 5 was preserved
    fireEvent.click(screen.getByText('Back to Workout'));
    expect(screen.getByTestId('active-exercise-title').textContent).toBe(
      'Dumbbell Overhead Shoulder Press',
    );
    expect(screen.getByTestId('step-counter').textContent?.startsWith('5/')).toBe(true);

    store.destroy();
  });

  it('edits an exercise while preserving equipment metadata and closes modals on Escape', async () => {
    const store = createWorkoutStore({ storage: createMemoryAdapter() });
    render(<App store={store} />);

    fireEvent.click(screen.getByTestId('routine-edit-toggle'));
    fireEvent.click(screen.getByLabelText('Edit Dumbbell Floor Chest Press'));
    const nameInput = (await screen.findByLabelText(
      'Exercise Name *',
      {},
      { timeout: 5000 },
    )) as HTMLInputElement;
    const equipInput = screen.getByLabelText('Equipment & Weight') as HTMLInputElement;

    expect(equipInput.value).toBe('2x 5kg Dumbbells • Floor / Mat');

    fireEvent.input(nameInput, { target: { value: 'Floor Press (Pause)' } });
    fireEvent.submit(nameInput.closest('form')!);

    const updated = store.getState().activeRoutine.exercises.find((e) => e.id === 'ex-floor-press');
    expect(updated?.name).toBe('Floor Press (Pause)');
    expect(updated?.equipment.label).toBe('2x 5kg Dumbbells • Floor / Mat');

    // Open history modal, log manual workout, then close with Escape
    fireEvent.click(screen.getByText('History'));
    expect(await screen.findByRole('dialog', {}, { timeout: 5000 })).toBeTruthy();
    fireEvent.click(screen.getByText('+ Log Completed Workout'));
    expect(store.getState().data.history).toHaveLength(1);

    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull();
    });

    store.destroy();
  });

  it('builds, shuffles, and starts a tagged 10 min Abs & Core workout from the New Workout overlay', async () => {
    const store = createWorkoutStore({ storage: createMemoryAdapter() });
    render(<App store={store} />);

    fireEvent.click(screen.getByText('New Workout'));
    expect(await screen.findByRole('dialog', {}, { timeout: 5000 })).toBeTruthy();

    fireEvent.click(screen.getByText('10 min'));
    fireEvent.click(screen.getByText('Abs & Core'));

    const preview = screen.getByTestId('new-workout-preview');
    expect(preview.textContent).toContain('10:20');
    expect(preview.textContent).toContain('tagged moves');

    // Shuffle button should be available since >4 exercises are tagged for 10m abs
    fireEvent.click(screen.getByText('Shuffle'));

    fireEvent.click(screen.getByText('Start Workout'));

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull();
    });
    expect(screen.getByTestId('active-routine-name').textContent).toBe('10 min • Abs & Core');
    expect(store.getState().timer.status).toBe('running');

    const loaded = store.getState().activeRoutine.exercises;
    expect(loaded).toHaveLength(4);
    for (const ex of loaded) {
      expect(ex.muscleGroups).toContain('abs');
      expect(ex.durations).toContain(10);
    }

    store.destroy();
  });

  it('enters Floor Mode manually via HeaderBar, locks scroll, controls workout, and exits cleanly', async () => {
    const store = createWorkoutStore({ storage: createMemoryAdapter() });
    const foldable = createFoldableController({ matchMedia: null });
    render(<App store={store} foldable={foldable} />);

    fireEvent.click(screen.getByLabelText('Enter Floor Mode'));

    const flexView = await screen.findByTestId('flex-workout-view', {}, { timeout: 5000 });
    expect(flexView.getAttribute('data-state')).toBe('manual');
    expect(document.documentElement.classList.contains('floor-mode-active')).toBe(true);
    expect(screen.getByTestId('flex-top-segment')).toBeTruthy();
    expect(screen.getByTestId('flex-bottom-segment')).toBeTruthy();

    // Advance past the 3 warm-up drills + Get Ready prep step to first WORK exercise inside Floor Mode
    fireEvent.click(screen.getByLabelText('Next step'));
    fireEvent.click(screen.getByLabelText('Next step'));
    fireEvent.click(screen.getByLabelText('Next step'));
    fireEvent.click(screen.getByLabelText('Next step'));
    expect(screen.getByTestId('phase-badge').textContent).toBe('WORK');
    expect(screen.getByTestId('active-exercise-title').textContent).toBe(
      'Dumbbell Overhead Shoulder Press',
    );

    // Exit Floor Mode and confirm workout progress is preserved and scroll lock removed
    fireEvent.click(screen.getByLabelText('Exit Floor Mode'));
    await waitFor(() => {
      expect(screen.queryByTestId('flex-workout-view')).toBeNull();
    });
    expect(document.documentElement.classList.contains('floor-mode-active')).toBe(false);
    expect(screen.getByTestId('step-counter').textContent?.startsWith('5/')).toBe(true);

    foldable.destroy();
    store.destroy();
  });

  it('switches Workout Space to Travel in New Workout overlay and excludes all dumbbell exercises', async () => {
    const store = createWorkoutStore({ storage: createMemoryAdapter() });
    render(<App store={store} />);

    fireEvent.click(screen.getByText('New Workout'));
    expect(await screen.findByRole('dialog', {}, { timeout: 5000 })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Travel' }));
    expect(screen.getByTestId('active-space-equipment-summary').textContent).not.toContain('DB');

    fireEvent.click(screen.getByText('Upper Body'));
    fireEvent.click(screen.getByText('Load & Preview'));

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull();
    });

    expect(store.getState().activeSpace.id).toBe('space-travel');
    const loaded = store.getState().activeRoutine.exercises;
    expect(loaded.length).toBeGreaterThanOrEqual(4);
    for (const ex of loaded) {
      expect(ex.equipment.kind).not.toBe('dumbbells');
      expect(ex.requiredEquipment).not.toContain('dumbbells');
    }

    store.destroy();
  });

  it('opens unified Settings with Timer & Audio, Spaces, and Data & Backup tabs', async () => {
    const store = createWorkoutStore({ storage: createMemoryAdapter() });
    render(<App store={store} />);

    fireEvent.click(screen.getByLabelText('Open settings'));
    expect(await screen.findByRole('dialog', {}, { timeout: 5000 })).toBeTruthy();
    expect(screen.getByText('Circuit Intervals')).toBeTruthy();

    fireEvent.click(screen.getByRole('tab', { name: /Spaces/i }));
    expect(await screen.findByText('Home Gym')).toBeTruthy();
    expect(screen.getByText('Travel')).toBeTruthy();

    fireEvent.click(screen.getByRole('tab', { name: /Data & Backup/i }));
    expect(await screen.findByText('Export JSON')).toBeTruthy();

    store.destroy();
  });

  it('browses all exercises, filters by equipment, live-previews, and previews on stage', async () => {
    const store = createWorkoutStore({ storage: createMemoryAdapter() });
    render(<App store={store} />);

    fireEvent.click(screen.getByText('Browse All Exercises'));
    expect(await screen.findByRole('dialog', {}, { timeout: 5000 })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Foam Roller' }));
    const previewTitle = screen.getByTestId('library-preview-title').textContent ?? '';
    expect(previewTitle.length).toBeGreaterThan(0);

    // Add to active routine
    fireEvent.click(screen.getByRole('button', { name: '+ Add to Routine' }));
    expect(store.getState().activeRoutine.exercises.some((ex) => ex.name === previewTitle)).toBe(
      true,
    );

    // Preview on Stage closes browser and displays non-destructive preview banner
    fireEvent.click(screen.getByRole('button', { name: 'Preview on Stage' }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull();
    });
    expect(screen.getByTestId('active-exercise-title').textContent).toBe(previewTitle);
    expect(screen.getByText('Back to Workout')).toBeTruthy();

    store.destroy();
  });

  it('flags equipment/animation prop mismatches inside Add Exercise modal and clears when aligned', async () => {
    const store = createWorkoutStore({ storage: createMemoryAdapter() });
    render(<App store={store} />);

    fireEvent.click(screen.getByTestId('routine-edit-toggle'));
    fireEvent.click(screen.getByRole('button', { name: 'Add Exercise' }));
    const animSelect = (await screen.findByLabelText(
      '60 FPS Animation Template',
      {},
      { timeout: 5000 },
    )) as HTMLSelectElement;

    // Default Overhead Press + Dumbbells has no prop mismatch warning
    expect(screen.queryByTestId('exercise-equipment-warning')).toBeNull();

    // Selecting Foam Roller equipment while Overhead Press is chosen surfaces a clear warning
    fireEvent.click(screen.getByRole('button', { name: 'Foam Roller' }));
    expect(screen.getByTestId('exercise-equipment-warning').textContent).toContain('Foam Roller');

    // Switching animation template to Foam Roller Core March resolves the mismatch
    fireEvent.change(animSelect, { target: { value: 'roller-core-march' } });
    expect(screen.queryByTestId('exercise-equipment-warning')).toBeNull();

    store.destroy();
  });

  it('keeps main page decluttered by default, auto-collapses routine edit controls on Start, and persists Display settings', async () => {
    const store = createWorkoutStore({ storage: createMemoryAdapter() });
    render(<App store={store} />);

    // Default view hides per-row editing buttons, Add Exercise, and stage 3D/2D & Pace controls
    expect(screen.queryByRole('button', { name: 'Add Exercise' })).toBeNull();
    expect(screen.queryByLabelText('Delete Bent-Over Dumbbell Rows')).toBeNull();
    expect(screen.queryByLabelText('Demo animation pace')).toBeNull();
    expect(screen.queryByTestId('demonstrator-mode-3d')).toBeNull();
    // Network status pill is passive (span, not a duplicate History button)
    expect(screen.getByTestId('network-status-pill').tagName).toBe('SPAN');

    // Toggling Edit reveals row actions and Add Exercise
    fireEvent.click(screen.getByTestId('routine-edit-toggle'));
    expect(screen.getByRole('button', { name: 'Add Exercise' })).toBeTruthy();
    expect(screen.getByLabelText('Delete Bent-Over Dumbbell Rows')).toBeTruthy();

    // Pressing Start automatically exits routine Edit mode
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    await waitFor(() => {
      expect(screen.queryByRole('button', { name: 'Add Exercise' })).toBeNull();
    });
    expect(screen.queryByLabelText('Delete Bent-Over Dumbbell Rows')).toBeNull();

    // Demo Pace & 3D/2D demonstrator mode live in Settings -> Timer & Audio and persist
    fireEvent.click(screen.getByLabelText('Open settings'));
    const slowBtn = await screen.findByTestId('settings-demo-pace-slow', {}, { timeout: 5000 });
    fireEvent.click(slowBtn);
    fireEvent.click(screen.getByTestId('demonstrator-mode-2d'));
    fireEvent.click(screen.getByRole('button', { name: 'Save & Apply' }));

    expect(store.getState().activeRoutine.settings.demoSpeed).toBe(0.65);
    expect(store.getState().activeRoutine.settings.demonstratorMode).toBe('2d');

    store.destroy();
  });
});
