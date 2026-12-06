import { cleanup, render, screen } from '@testing-library/preact';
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

  it('renders a clean static fallback card with rep cues when WebGL is unavailable', () => {
    resetWebGLSupportCache();
    render(
      <ExerciseDemonstrator animationType="bicep-curl" speedMultiplier={1} weightLabel="5kg" />,
    );

    const wrapper = screen.getByTestId('exercise-demonstrator');
    expect(wrapper.getAttribute('data-mode')).toBe('fallback');
    expect(screen.getByTestId('stage-webgl-fallback')).toBeTruthy();
    const cueStrip = screen.getByTestId('live-rep-cue');
    expect(cueStrip.textContent).toContain('Curl & Rotate');
    expect(cueStrip.textContent).toContain('Palms-Up Squeeze');
    expect(cueStrip.textContent).toContain('Lower & Reset Grip');
    expect(cueStrip.textContent).toContain('Neutral Hang');
  });

  it('mounts 3D mode when WebGL is available for both default and compact variants', () => {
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

    expect(screen.getByTestId('exercise-demonstrator').getAttribute('data-mode')).toBe('fallback');
    expect(screen.getByTestId('stage-webgl-fallback')).toBeTruthy();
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
