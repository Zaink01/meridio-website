import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { CollectionStitchGameSection } from '@/components/sections/CollectionStitchGameSection';
import { COLLECTION_STITCH_STEPS } from '@/content/collection-stitch-game';

describe('Section 09b — Atelier Playground (Thread the Collection Game)', () => {
  it('defines all 11 sequential steps from 01 First brief through 11 Final dispatch', () => {
    expect(COLLECTION_STITCH_STEPS).toHaveLength(11);
    expect(COLLECTION_STITCH_STEPS[0]?.label).toBe('First brief');
    expect(COLLECTION_STITCH_STEPS[COLLECTION_STITCH_STEPS.length - 1]?.label).toBe(
      'Final dispatch'
    );
  });

  it('renders the drafting-paper game board, all 11 step pills, and accessible controls', () => {
    render(<CollectionStitchGameSection />);

    expect(screen.getByText('ATELIER PLAYGROUND')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /Thread the collection\./i })
    ).toBeInTheDocument();

    for (const step of COLLECTION_STITCH_STEPS) {
      expect(screen.getByRole('button', { name: new RegExp(step.label, 'i') })).toBeInTheDocument();
    }

    // Sound is muted by default and toggles cleanly
    const soundBtn = screen.getByRole('button', { name: /Unmute studio sound effects/i });
    expect(soundBtn).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(soundBtn);
    expect(screen.getByRole('button', { name: /Mute studio sound effects/i })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  });

  it('starts threading on button click, resets cleanly, and updates inspected milestone details', () => {
    const { container } = render(<CollectionStitchGameSection />);

    const board = container.querySelector('[data-game-status]');
    expect(board).toHaveAttribute('data-game-status', 'idle');

    // Start playing
    fireEvent.click(screen.getByRole('button', { name: /Start threading/i }));
    expect(board).toHaveAttribute('data-game-status', 'playing');

    // Reset back to idle
    fireEvent.click(screen.getByRole('button', { name: /Reset atelier game/i }));
    expect(board).toHaveAttribute('data-game-status', 'idle');

    // Inspecting a milestone updates the plain-English guide beneath the board
    const finalStepBtn = screen.getByRole('button', { name: /11.*Final dispatch/i });
    fireEvent.click(finalStepBtn);
    expect(finalStepBtn).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByText(
        /Complete final inspection, packing checks and tracked delivery follow-up\./i
      )
    ).toBeInTheDocument();
  });
});
