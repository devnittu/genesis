import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import App from '../App';
import { CHAPTERS } from '../data/chapters';

describe('Phase 8 Accessibility & Structure', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('provides semantic landmarks, single H1, skip link, and all 9 chapter sections', () => {
    const { container } = render(<App />);

    const skipLink = screen.getByRole('link', { name: /Skip to Genesis chapters/i });
    expect(skipLink).toHaveAttribute('href', '#main-content');

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();

    for (const ch of CHAPTERS) {
      expect(container.querySelector(`#${ch.id}`)).not.toBeNull();
    }
  });

  it('supports explicit Motion and SFX header controls with muted audio default', () => {
    render(<App />);

    const motionBtn = screen.getByRole('button', { name: /Full motion active; switch to reduced motion/i });
    const soundBtn = screen.getByRole('button', { name: /Sound effects muted; enable sound effects/i });

    expect(motionBtn).toHaveAttribute('aria-pressed', 'false');
    expect(soundBtn).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(motionBtn);
    expect(motionBtn).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(soundBtn);
    expect(soundBtn).toHaveAttribute('aria-pressed', 'true');
  });
});
