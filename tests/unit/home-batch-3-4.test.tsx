import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { FaqSection } from '@/components/sections/FaqSection';
import { ResourcesPreviewSection } from '@/components/sections/ResourcesPreviewSection';
import { HOME_FAQ_CONTENT } from '@/content/faq';
import { MERIDIO_FLAGS } from '@/content/flags';
import {
  HOME_RESOURCES_PREVIEW_CONTENT,
  PUBLISHED_RESOURCE_PREVIEWS,
  type ResourcePreviewItem,
} from '@/content/resources';

describe('Phase 3 Batch 3.4 — Section 13 (Resources Preview) & Section 14 (FAQ)', () => {
  it('omits Section 13 Resources Preview when RESOURCES_READY is false and publishes no placeholder content', () => {
    expect(MERIDIO_FLAGS.RESOURCES_READY).toBe(false);
    expect(PUBLISHED_RESOURCE_PREVIEWS).toEqual([]);

    const { container } = render(<ResourcesPreviewSection />);
    expect(container.firstChild).toBeNull();
  });

  it('still omits Section 13 when RESOURCES_READY is true but no genuine items exist', () => {
    const { container } = render(<ResourcesPreviewSection resourcesReady items={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it('displays ONLY provided approved resources when RESOURCES_READY is enabled', () => {
    const approvedSample: readonly ResourcePreviewItem[] = [
      {
        id: 'approved-sample-note',
        kind: 'Journal',
        category: 'Market notes',
        date: '2026-11-28',
        title: 'Approved market interpretation note',
        interpretation: 'What this shift means for range planning and material lead times.',
        href: '/journal/approved-market-note',
      },
    ];

    render(<ResourcesPreviewSection resourcesReady items={approvedSample} />);

    expect(screen.getByText('FROM THE STUDIO')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: HOME_RESOURCES_PREVIEW_CONTENT.headingFull,
      })
    ).toBeInTheDocument();
    expect(screen.getByText('Approved market interpretation note')).toBeInTheDocument();
    expect(screen.getByText('Market notes')).toBeInTheDocument();
    expect(screen.getByText('2026-11-28')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Explore the journal' })).toHaveAttribute(
      'href',
      '/journal'
    );
    expect(screen.getByRole('link', { name: 'Browse free resources' })).toHaveAttribute(
      'href',
      '/resources'
    );
  });

  it('renders all 10 approved FAQ questions verbatim and toggles accessible accordion answers', () => {
    const { container } = render(<FaqSection />);

    expect(container.querySelector('#faq')).toHaveAttribute('data-surface', 'light');
    expect(screen.queryByText('A FEW THINGS YOU MIGHT BE WONDERING')).not.toBeInTheDocument();

    expect(
      screen.getByRole('heading', { level: 2, name: 'Let’s clear those up.' })
    ).toBeInTheDocument();

    expect(HOME_FAQ_CONTENT.items).toHaveLength(10);

    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(10);

    for (const item of HOME_FAQ_CONTENT.items) {
      const trigger = screen.getByRole('button', { name: item.question });
      expect(trigger).toHaveAttribute('aria-expanded', 'false');

      fireEvent.click(trigger);
      expect(trigger).toHaveAttribute('aria-expanded', 'true');
      expect(screen.getByText(item.answer)).toBeVisible();

      fireEvent.click(trigger);
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
    }
  });
});
