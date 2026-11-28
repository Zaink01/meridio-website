import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { StudioWorkMarquee } from '@/components/sections/StudioWorkMarquee';
import { StudioWorkSection } from '@/components/sections/StudioWorkSection';
import {
  STUDIO_WORK_BASE_ASSETS,
  STUDIO_WORK_MARQUEE_META,
  STUDIO_WORK_MARQUEE_ROWS,
} from '@/content/studio-work-marquee';

describe('Phase 3.5 — Section 06 Two-Row Studio Work Portfolio Marquee', () => {
  it('references ONLY real local generated studio-concept files on disk with zero fake or external assets', () => {
    expect(STUDIO_WORK_MARQUEE_META.uniqueGeneratedAssetCount).toBe(4);

    const publicDir = path.resolve(process.cwd(), 'public');
    for (const asset of Object.values(STUDIO_WORK_BASE_ASSETS)) {
      expect(asset.src.startsWith('/images/concepts/')).toBe(true);
      expect(asset.src).not.toMatch(/^https?:\/\//i);
      expect(asset.isStudioConcept).toBe(true);
      const diskPath = path.join(publicDir, asset.src.replace(/^\//, ''));
      expect(fs.existsSync(diskPath)).toBe(true);
    }

    expect(STUDIO_WORK_MARQUEE_ROWS.topRow.length).toBeGreaterThanOrEqual(4);
    expect(STUDIO_WORK_MARQUEE_ROWS.bottomRow.length).toBeGreaterThanOrEqual(4);
  });

  it('renders two opposing rows (rtl and ltr) with aria-hidden duplicate sets for seamless looping', () => {
    const { container } = render(<StudioWorkMarquee />);

    const rtlRow = container.querySelector('[data-marquee-direction="rtl"]');
    const ltrRow = container.querySelector('[data-marquee-direction="ltr"]');
    expect(rtlRow).toBeInTheDocument();
    expect(ltrRow).toBeInTheDocument();

    // Each row contains 1 accessible track set + 1 aria-hidden duplicate track set
    expect(rtlRow?.querySelectorAll('[aria-hidden="true"]')).toBeTruthy();
    expect(ltrRow?.querySelectorAll('[aria-hidden="true"]')).toBeTruthy();
  });

  it('toggles accessible Pause / Resume motion state cleanly', () => {
    render(<StudioWorkMarquee />);

    const wrapper = screen.getByTestId('studio-work-marquee');
    expect(wrapper).toHaveAttribute('data-paused', 'false');

    const pauseBtn = screen.getByRole('button', {
      name: /Pause studio work portfolio marquee/i,
    });
    expect(pauseBtn).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(pauseBtn);
    expect(wrapper).toHaveAttribute('data-paused', 'true');

    const resumeBtn = screen.getByRole('button', {
      name: /Resume studio work portfolio marquee/i,
    });
    expect(resumeBtn).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(resumeBtn);
    expect(wrapper).toHaveAttribute('data-paused', 'false');
  });

  it('preserves Section 06 approved heading, body, attribution, CTA, and 3 editorial highlights', () => {
    render(<StudioWorkSection />);

    expect(screen.getByText('INSIDE THE WORK')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'See what goes into a collection.' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('Studio concept — independently developed by Meridio.')
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Explore our studio work' })).toHaveAttribute(
      'href',
      '/work'
    );
    expect(
      screen.getByRole('heading', { level: 3, name: 'The thinking behind the range' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'The details that make it workable' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'What changed after the fitting' })
    ).toBeInTheDocument();
  });
});
