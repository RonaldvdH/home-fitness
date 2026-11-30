import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/preact';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from '../src/components/App';
import { createDefaultAppData } from '../src/domain/defaults';
import type { AppDataV4, Weekday } from '../src/domain/schema';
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

afterEach(() => {
  cleanup();
});

describe('Phase 8 PR B — Weekly Plan UI & Today’s Plan Stage Launcher', () => {
  it('generates a weekly schedule in History -> Weekly Plan, supports per-day overrides, and shows Today’s Plan banner on the stage', async () => {
    const store = createWorkoutStore({ storage: createMemoryStorage() });
    render(<App store={store} />);

    // No Today's Plan banner before a weekly plan exists
    expect(screen.queryByTestId('todays-plan-banner')).toBeNull();

    // Open History modal and switch to Weekly Plan tab
    fireEvent.click(screen.getByLabelText('Open workout history'));
    const planTab = await screen.findByRole('tab', { name: /Weekly Plan/i }, { timeout: 5000 });
    fireEvent.click(planTab);

    // Ensure today's weekday is selected before generating
    const todayWd = new Date().getDay() as Weekday;
    const todayBtn = await screen.findByTestId(`plan-weekday-${todayWd}`);
    if (todayBtn.getAttribute('aria-pressed') !== 'true') {
      fireEvent.click(todayBtn);
    }

    // Generate schedule
    fireEvent.click(screen.getByTestId('generate-weekly-plan-btn'));
    expect(await screen.findByTestId('active-weekly-plan')).toBeTruthy();
    expect(screen.getByTestId('export-plan-ics-btn')).toBeTruthy();

    // Override today's focus to Abs & Core
    const dayCard = screen.getByTestId(`planned-day-${todayWd}`);
    const editBtn = dayCard.querySelector('button:not([data-testid])') as HTMLButtonElement;
    fireEvent.click(editBtn);
    const focusSelect = dayCard.querySelector('select') as HTMLSelectElement;
    fireEvent.change(focusSelect, { target: { value: 'abs' } });
    expect(store.getState().data.weeklyPlan?.days.find((d) => d.weekday === todayWd)?.focus).toBe(
      'abs',
    );

    // Close modal -> Today's Plan banner appears on stage with Abs & Core
    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull();
    });
    const banner = screen.getByTestId('todays-plan-banner');
    expect(banner.textContent).toContain('Abs & Core');

    // Tapping Start Plan launches the workout immediately and hides the banner while running
    fireEvent.click(screen.getByTestId('start-todays-plan-btn'));
    await waitFor(() => {
      expect(store.getState().timer.status).toBe('running');
    });
    expect(screen.queryByTestId('todays-plan-banner')).toBeNull();

    store.destroy();
  });
});
