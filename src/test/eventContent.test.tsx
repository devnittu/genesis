import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { EVENT_INFO, PRIZE_TIERS } from '../data/eventData';
import { CHAPTERS } from '../data/chapters';
import App from '../App';

describe('Phase 6 Event Integrity & Story Chapters', () => {
  it('maintains exact arithmetic for the ₹60,000 prize pool', () => {
    const sum = PRIZE_TIERS.reduce((acc, tier) => acc + tier.amountInr, 0);
    expect(sum).toBe(60000);
    expect(sum).toBe(EVENT_INFO.prizePoolTotalInr);
  });

  it('defines all 9 chapters from Prologue to Finale', () => {
    expect(CHAPTERS).toHaveLength(9);
    expect(CHAPTERS[0].id).toBe('prologue');
    expect(CHAPTERS[8].id).toBe('finale');
  });

  it('renders confirmed Genesis facts, configurable special award toggle, and FAQ accordion', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: /GENESIS/i })).toBeInTheDocument();
    expect(screen.getByText(/TIMELINE COMING SOON/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Registration Coming Soon/i })).toBeDisabled();

    // Switch preview of configurable second ₹5,000 award
    const openInnovBtn = screen.getByRole('button', { name: 'Best Open Innovation' });
    fireEvent.click(openInnovBtn);
    expect(
      screen.getByText(/Best UI\/UX OR Best Open Innovation \(Preview: Best Open Innovation\)/i)
    ).toBeInTheDocument();

    // Toggle FAQ item in Archive
    const secondFaqBtn = screen.getByRole('button', {
      name: /What is the confirmed prize pool breakdown\?/i,
    });
    fireEvent.click(secondFaqBtn);
    expect(secondFaqBtn).toHaveAttribute('aria-expanded', 'true');
  });
});
