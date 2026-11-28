import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ConnectedWorkSection } from '@/components/sections/ConnectedWorkSection';
import {
  DESIGN_TO_DELIVERY_STAGES,
  HowItWorksSection,
} from '@/components/sections/HowItWorksSection';
import { TeamStudioSection } from '@/components/sections/TeamStudioSection';
import { WaysToWorkSection } from '@/components/sections/WaysToWorkSection';
import {
  getWiderTeamCapabilities,
  HOME_CONNECTED_WORK_CONTENT,
  HOME_HOW_IT_WORKS_CONTENT,
  HOME_WAYS_TO_WORK_CONTENT,
} from '@/content/home';

describe('Phase 3 Batch 3.3 — Homepage Sections 09–12 Copy Fidelity & Governance', () => {
  it('renders Section 09 How It Works with exact heading, all 6 pinned design-to-delivery stages, and CTA', () => {
    render(<HowItWorksSection />);

    expect(screen.getByText('HOW IT WORKS')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'From “here’s the idea” to “here’s the collection.”',
      })
    ).toBeInTheDocument();
    expect(screen.getByText(HOME_HOW_IT_WORKS_CONTENT.body)).toBeInTheDocument();

    expect(DESIGN_TO_DELIVERY_STAGES).toHaveLength(6);
    for (const [idx, stage] of DESIGN_TO_DELIVERY_STAGES.entries()) {
      expect(screen.getByText(`0${idx + 1}`)).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 3, name: stage.title })).toBeInTheDocument();
      expect(screen.getByText(stage.description)).toBeInTheDocument();
    }

    expect(screen.getByRole('link', { name: 'Talk us through your collection' })).toHaveAttribute(
      'href',
      '/contact'
    );
  });

  it('renders Section 10 Connected Work with both beats, 5 chips, and side-by-side panels', () => {
    render(<ConnectedWorkSection />);

    expect(screen.getByText('SOUND FAMILIAR?')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'The collection is yours. So is everyone’s follow-up.',
      })
    ).toBeInTheDocument();

    for (const chip of HOME_CONNECTED_WORK_CONTENT.intro.chips) {
      expect(screen.getByText(chip)).toBeInTheDocument();
    }
    expect(screen.getByText('That’s where we come in.')).toBeInTheDocument();

    expect(screen.getByText('KEEP THE WORK CONNECTED')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Less chasing. More progress.' })
    ).toBeInTheDocument();

    for (const point of HOME_CONNECTED_WORK_CONTENT.comparison.leftPanel.points) {
      expect(screen.getByText(point)).toBeInTheDocument();
    }
    for (const point of HOME_CONNECTED_WORK_CONTENT.comparison.rightPanel.points) {
      expect(screen.getByText(point)).toBeInTheDocument();
    }
  });

  it('renders Section 11 Studio Introduction with NO inactive play button and omits the removed team capabilities block', () => {
    expect(getWiderTeamCapabilities(false).some((c) => c.capability.includes('CLO 3D'))).toBe(
      false
    );
    expect(getWiderTeamCapabilities(true).some((c) => c.capability.includes('CLO 3D'))).toBe(true);

    const { container } = render(<TeamStudioSection />);

    expect(screen.queryByText('THE PEOPLE IN YOUR CORNER')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { level: 2, name: 'Meet the team behind the work.' })
    ).not.toBeInTheDocument();

    expect(screen.getByText('COME INTO THE STUDIO')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Here’s what working together looks like.' })
    ).toBeInTheDocument();
    expect(screen.getByText('A hello from Meridio')).toBeInTheDocument();

    // Strict brief rule: NO inactive play button and NO <video> until STUDIO_VIDEO_READY === true
    expect(screen.queryByRole('button', { name: /play/i })).not.toBeInTheDocument();
    expect(container.querySelector('video')).toBeNull();
  });

  it('renders Section 12 Ways to Work with equal-weight Launch, Grow, Scale cards and zero pricing ladders', () => {
    const { container } = render(<WaysToWorkSection />);

    expect(screen.getByText('START WHERE YOU ARE')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'First collection? Next collection? More collections?',
      })
    ).toBeInTheDocument();

    for (const stage of HOME_WAYS_TO_WORK_CONTENT.stages) {
      expect(screen.getByRole('heading', { level: 3, name: stage.name })).toBeInTheDocument();
      expect(screen.getByText(stage.headline)).toBeInTheDocument();
      expect(screen.getByText(stage.body)).toBeInTheDocument();
      expect(screen.getByRole('link', { name: stage.ctaLabel })).toHaveAttribute(
        'href',
        stage.href
      );
      for (const bullet of stage.focus) {
        expect(screen.getByText(bullet)).toBeInTheDocument();
      }
    }

    expect(
      screen.getByText('The stage changes. The care, clarity and accountability stay.')
    ).toBeInTheDocument();
    expect(
      screen.getByText('We’ll agree the scope and fees after understanding your collection.')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Not sure where you fit? Tell us what’s on your plate.' })
    ).toHaveAttribute('href', '/contact');

    const text = container.textContent?.toLowerCase() ?? '';
    expect(text).not.toContain('best value');
    expect(text).not.toContain('most popular');
  });
});
