import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import {
  MotionPreferencesProvider,
  useMotionPreferences,
} from '../controllers/MotionPreferencesContext';
import { PrologueSection } from '../components/chapters/PrologueSection';

function MotionPrefsProbe() {
  const { reducedMotion, toggleReducedMotion, soundEnabled, toggleSound } = useMotionPreferences();
  return (
    <div>
      <span data-testid="motion-state">{reducedMotion ? 'reduced' : 'active'}</span>
      <span data-testid="sound-state">{soundEnabled ? 'on' : 'muted'}</span>
      <button onClick={toggleReducedMotion}>Toggle Motion</button>
      <button onClick={toggleSound}>Toggle Sound</button>
    </div>
  );
}

describe('Phase 5 Motion & Interaction Loop', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('defaults audio to muted and respects reduced-motion toggle', () => {
    render(
      <MotionPreferencesProvider>
        <MotionPrefsProbe />
      </MotionPreferencesProvider>
    );

    expect(screen.getByTestId('motion-state')).toHaveTextContent('active');
    expect(screen.getByTestId('sound-state')).toHaveTextContent('muted');

    fireEvent.click(screen.getByText('Toggle Motion'));
    expect(screen.getByTestId('motion-state')).toHaveTextContent('reduced');
    expect(document.documentElement.getAttribute('data-reduced-motion')).toBe('true');

    fireEvent.click(screen.getByText('Toggle Sound'));
    expect(screen.getByTestId('sound-state')).toHaveTextContent('on');
  });

  it('runs prologue Prism-Edge action loop cleanly under reduced motion', () => {
    window.localStorage.setItem('genesis_motion_mode', 'reduced');
    render(
      <MotionPreferencesProvider>
        <PrologueSection />
      </MotionPreferencesProvider>
    );

    const strikeBtn = screen.getByRole('button', { name: /Strike: Unveil Genesis/i });
    fireEvent.click(strikeBtn);

    expect(screen.getByText(/Horizon Unveiled — Reduced Motion Mode/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Replay Prism-Edge Strike/i })).toBeInTheDocument();
  });
});
