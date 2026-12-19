import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { CHAPTERS } from '../data/chapters';
import { CITADEL_SHOTS } from '../controllers/citadelShots';
import App from '../App';

describe('3D Infinite Loom-Citadel & Per-Section Cinematography', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('defines a unique cinema camera shot for every one of the 9 Genesis chapters', () => {
    expect(CITADEL_SHOTS).toHaveLength(CHAPTERS.length);
    const shotIds = CITADEL_SHOTS.map((s) => s.chapterId);
    const chapterIds = CHAPTERS.map((c) => c.id);
    expect(shotIds).toEqual(chapterIds);

    // Every chapter has a distinct camera position or lookAt / roll angle
    const signatures = new Set(
      CITADEL_SHOTS.map((s) => `${s.position.join(',')}|${s.lookAt.join(',')}|${s.roll}`)
    );
    expect(signatures.size).toBe(CHAPTERS.length);
  });

  it('falls back cleanly when WebGL is unavailable and supports 3D toggle control', async () => {
    render(<App />);

    const toggle3d = screen.getByRole('button', {
      name: /3D Citadel world enabled; switch to 2D art fallback/i,
    });
    expect(toggle3d).toHaveAttribute('aria-pressed', 'true');

    // In JSDOM (no WebGL context), fallback disables 3D canvas gracefully without crashing
    await waitFor(() => {
      expect(screen.queryByTestId('infinite-citadel-3d')).not.toBeInTheDocument();
    });

    fireEvent.click(toggle3d);
    expect(toggle3d).toHaveAttribute('aria-pressed', 'false');
  });
});
