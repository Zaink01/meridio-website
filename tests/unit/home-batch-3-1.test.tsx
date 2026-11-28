import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { CapabilityStrip } from '@/components/sections/CapabilityStrip';
import { DedicatedTeam } from '@/components/sections/DedicatedTeam';
import { HeroShowcase } from '@/components/sections/HeroShowcase';
import { RetailExperienceStrip } from '@/components/sections/RetailExperienceStrip';
import { WorkingBenefits } from '@/components/sections/WorkingBenefits';
import {
  getCapabilityStripItems,
  HOME_DEDICATED_TEAM_CONTENT,
  HOME_HERO_CONTENT,
  HOME_WORKING_BENEFITS_CONTENT,
  STUDIO_CONCEPT_ATTRIBUTION,
} from '@/content/home';

describe('Phase 3 Batch 3.1 — Homepage Sections 01–04 Copy Fidelity & Governance', () => {
  it('renders Section 01 Hero with exact approved brief copy and Studio concept attribution', () => {
    render(<HeroShowcase />);

    expect(screen.getByText('YOUR COLLECTION. OUR TEAM.')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'You have a collection in mind. Let’s make it happen.',
      })
    ).toBeInTheDocument();
    expect(screen.getByText(HOME_HERO_CONTENT.body)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Tell us what you’re working on' })).toHaveAttribute(
      'href',
      '/contact'
    );
    expect(screen.getByRole('link', { name: /See how we work/i })).toHaveAttribute(
      'href',
      '/#how-it-works'
    );
    expect(
      screen.getByText('From the first idea to the final production checks.')
    ).toBeInTheDocument();
    expect(screen.getByText(STUDIO_CONCEPT_ATTRIBUTION)).toBeInTheDocument();
  });

  it('renders the flag-gated retail-experience brand marquee with factual heading and 6 brands', () => {
    render(<RetailExperienceStrip enabled={true} />);

    expect(screen.getByText('Experience shaped by global retail standards')).toBeInTheDocument();
    expect(screen.queryByText(/Loved by 1000\+/i)).not.toBeInTheDocument();

    for (const brandLabel of ['ZARA', 'H&M', 'Marks & Spencer (M&S)', 'ASOS', 'MANGO', 'COS']) {
      expect(screen.getByText(brandLabel)).toBeInTheDocument();
    }
  });

  it('omits the retail-experience brand marquee cleanly when toggled off', () => {
    const { container } = render(<RetailExperienceStrip enabled={false} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders 3 opposing vertical hero columns (up, down, up) with a working pause toggle', () => {
    const { container } = render(<HeroShowcase />);

    const columns = Array.from(container.querySelectorAll('[data-direction]')).map((el) =>
      el.getAttribute('data-direction')
    );
    expect(columns).toEqual(['up', 'down', 'up']);

    const marqueeRegion = screen.getByRole('region', {
      name: /Moving collection development showcase/i,
    });
    expect(marqueeRegion).toHaveAttribute('data-paused', 'false');

    const toggleBtn = screen.getByRole('button', { name: /Pause hero card movement/i });
    expect(toggleBtn).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(toggleBtn);
    expect(marqueeRegion).toHaveAttribute('data-paused', 'true');
    expect(screen.getByRole('button', { name: /Resume hero card movement/i })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  });

  it('gates Virtual sampling in Section 02 Capability Strip behind operational confirmation flag', () => {
    // Default state: VIRTUAL_SAMPLING_CONFIRMED === false
    expect(getCapabilityStripItems()).toEqual([
      'Market intelligence',
      'Collection design',
      'Technical development',
      'Sourcing',
      'Production coordination',
    ]);

    // When confirmed operational: Virtual sampling appears in exact brief position
    expect(getCapabilityStripItems(true)).toEqual([
      'Market intelligence',
      'Collection design',
      'Virtual sampling',
      'Technical development',
      'Sourcing',
      'Production coordination',
    ]);

    const { container } = render(<CapabilityStrip />);
    expect(screen.queryByText('Virtual sampling')).not.toBeInTheDocument();

    // Starts in ring mode and opens drum cleanly when selecting a capability
    const wheelRoot = container.querySelector('[data-mode]');
    expect(wheelRoot).toHaveAttribute('data-mode', 'ring');

    const sourcingBtn = screen.getByRole('button', { name: 'Sourcing' });
    fireEvent.click(sourcingBtn);
    expect(wheelRoot).toHaveAttribute('data-mode', 'drum');
    expect(sourcingBtn).toHaveAttribute('aria-current', 'true');

    const ringResetBtn = screen.getByRole('button', { name: /Ring view/i });
    fireEvent.click(ringResetBtn);
    expect(wheelRoot).toHaveAttribute('data-mode', 'ring');
  });

  it('renders Section 03 Dedicated Team with exact brief copy and both situations without the pod card', () => {
    render(<DedicatedTeam />);

    expect(screen.getByText('MEET YOUR EXTENDED TEAM')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'More hands. Fewer handovers.' })
    ).toBeInTheDocument();
    expect(screen.getByText(HOME_DEDICATED_TEAM_CONTENT.paragraphOne)).toBeInTheDocument();
    expect(screen.getByText(HOME_DEDICATED_TEAM_CONTENT.paragraphTwo)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Find your way to work with us' })).toBeInTheDocument();

    expect(screen.getByText('First team')).toBeInTheDocument();
    expect(screen.getByText('Extended team')).toBeInTheDocument();
    expect(screen.queryByText('Your Meridio pod')).not.toBeInTheDocument();
  });

  it('renders Section 04 Working Benefits with all 4 exact cards and closing scope line', () => {
    render(<WorkingBenefits />);

    expect(screen.getByText('AROUND YOUR COLLECTION')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'A team that knows what’s happening next.',
      })
    ).toBeInTheDocument();
    expect(screen.getByText(HOME_WORKING_BENEFITS_CONTENT.body)).toBeInTheDocument();
    expect(
      screen.getByText('We agree the team, scope and fees together before work begins.')
    ).toBeInTheDocument();

    for (const card of HOME_WORKING_BENEFITS_CONTENT.cards) {
      expect(screen.getByRole('heading', { level: 3, name: card.title })).toBeInTheDocument();
      expect(screen.getByText(card.description)).toBeInTheDocument();
    }
  });
});
