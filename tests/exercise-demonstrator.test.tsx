import { cleanup, fireEvent, render, screen } from '@testing-library/preact';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  ExerciseDemonstrator,
  resetWebGLSupportCache,
} from '../src/components/ExerciseDemonstrator';

describe('ExerciseDemonstrator seam', () => {
  afterEach(() => {
    cleanup();
    resetWebGLSupportCache();
    vi.restoreAllMocks();
  });

  it('gracefully falls back to 2D AthleteSvg when WebGL is unavailable', async () => {
    resetWebGLSupportCache();
    render(
      <ExerciseDemonstrator animationType="bicep-curl" speedMultiplier={1} weightLabel="5kg" />,
    );

    const wrapper = screen.getByTestId('exercise-demonstrator');
    expect(wrapper.getAttribute('data-mode')).toBe('2d');
    expect(
      await screen.findByRole('img', { name: 'Animated exercise form demonstrator' }),
    ).toBeTruthy();
    const cueStrip = screen.getByTestId('live-rep-cue');
    expect(cueStrip.textContent).toContain('Curl & Rotate');
    expect(cueStrip.textContent).toContain('Palms-Up Squeeze');
    expect(cueStrip.textContent).toContain('Lower & Reset Grip');
    expect(cueStrip.textContent).toContain('Neutral Hang');
    expect(screen.queryByTestId('demonstrator-mode-3d')).toBeNull();
  });

  it('renders compact variant in 3D when WebGL is available and falls back to 2D SVG otherwise', async () => {
    resetWebGLSupportCache();
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
      getExtension: () => null,
    } as unknown as RenderingContext);

    const { unmount } = render(
      <ExerciseDemonstrator
        animationType="wall-sit"
        speedMultiplier={1}
        weightLabel={null}
        variant="compact"
      />,
    );

    expect(screen.getByTestId('exercise-demonstrator').getAttribute('data-mode')).toBe('3d');
    expect(screen.queryByTestId('live-rep-cue')).toBeNull();
    unmount();

    resetWebGLSupportCache();
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    render(
      <ExerciseDemonstrator
        animationType="wall-sit"
        speedMultiplier={1}
        weightLabel={null}
        variant="compact"
      />,
    );

    expect(
      await screen.findByRole('img', { name: 'Animated exercise form demonstrator' }),
    ).toBeTruthy();
  });

  it('honors controlled preferredMode when WebGL is available and supports optional inline 3D/2D toggle', async () => {
    resetWebGLSupportCache();
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
      getExtension: () => null,
    } as unknown as RenderingContext);

    const { rerender } = render(
      <ExerciseDemonstrator
        animationType="overhead-press"
        speedMultiplier={1}
        weightLabel="5kg"
        preferredMode="3d"
      />,
    );

    const wrapper = screen.getByTestId('exercise-demonstrator');
    expect(wrapper.getAttribute('data-mode')).toBe('3d');
    expect(screen.queryByTestId('demonstrator-mode-3d')).toBeNull();

    // Switching controlled preferredMode (from Settings) updates live to 2D
    rerender(
      <ExerciseDemonstrator
        animationType="overhead-press"
        speedMultiplier={1}
        weightLabel="5kg"
        preferredMode="2d"
      />,
    );
    expect(wrapper.getAttribute('data-mode')).toBe('2d');
    expect(
      await screen.findByRole('img', { name: 'Animated exercise form demonstrator' }),
    ).toBeTruthy();

    // Opt-in inline toggle works when showModeToggle is explicitly enabled
    rerender(
      <ExerciseDemonstrator
        animationType="overhead-press"
        speedMultiplier={1}
        weightLabel="5kg"
        showModeToggle
      />,
    );
    expect(screen.getByTestId('demonstrator-mode-3d')).toBeTruthy();
    fireEvent.click(screen.getByTestId('demonstrator-mode-2d'));
    expect(wrapper.getAttribute('data-mode')).toBe('2d');
  });

  it('dynamically colors targeted muscle regions in-place on 2D SVG as exercises change', async () => {
    resetWebGLSupportCache();
    const { container, rerender } = render(
      <ExerciseDemonstrator
        animationType="squat"
        muscleGroup="Quadriceps • Glutes • Core"
        speedMultiplier={1}
        weightLabel="5kg"
      />,
    );

    await screen.findByRole('img', { name: 'Animated exercise form demonstrator' });
    const thighEl = container.querySelector('[data-muscle-region="thighs"]');
    const gluteEl = container.querySelector('[data-muscle-region="glutes"]');
    const upperArmEl = container.querySelector('[data-muscle-region="upperArms"]');

    expect(thighEl?.getAttribute('data-highlight')).toBe('primary');
    expect(thighEl?.getAttribute('stroke')).toBe('#10b981');
    expect(gluteEl?.getAttribute('data-highlight')).toBe('secondary');
    expect(gluteEl?.getAttribute('fill')).toBe('#f59e0b');
    expect(upperArmEl?.getAttribute('data-highlight')).toBe('neutral');

    // Switch exercise -> same single SVG model updates region colors in-place
    rerender(
      <ExerciseDemonstrator
        animationType="bicep-curl"
        muscleGroup="Biceps • Forearms"
        speedMultiplier={1}
        weightLabel="5kg"
      />,
    );

    expect(upperArmEl?.getAttribute('data-highlight')).toBe('primary');
    expect(upperArmEl?.getAttribute('stroke')).toBe('#10b981');
    expect(thighEl?.getAttribute('data-highlight')).toBe('neutral');
    expect(screen.getByTestId('muscle-highlight-legend')).toBeTruthy();
  });

  it('shows live breath cues for Pilates & Mobility animations and omits them for Strength moves', () => {
    resetWebGLSupportCache();
    const { rerender } = render(
      <ExerciseDemonstrator
        animationType="pilates-hundred"
        speedMultiplier={0.7}
        weightLabel={null}
      />,
    );

    const breathCue = screen.getByTestId('live-breath-cue');
    expect(breathCue.textContent).toContain('Inhale');

    rerender(
      <ExerciseDemonstrator animationType="bicep-curl" speedMultiplier={1} weightLabel="5kg" />,
    );
    expect(screen.queryByTestId('live-breath-cue')).toBeNull();
  });
});
