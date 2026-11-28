'use client';

import { useMemo } from 'react';
import { WorksWheel, type WorksWheelItem } from '@/components/ui/works-wheel';
import { SectionBand } from '@/components/ui/SectionBand';
import { getCapabilityStripItems } from '@/content/home';

export interface CapabilityStripProps {
  /** Optional override primarily for testing conditional capability gating. */
  virtualSamplingConfirmed?: boolean;
}

const CAPABILITY_WHEEL_METADATA: Record<
  string,
  Pick<WorksWheelItem, 'subtitle' | 'image' | 'alt' | 'href'>
> = {
  'Market intelligence': {
    subtitle: 'Market signals, competitor whitespace and trend forecasting for your range.',
    image: '/images/concepts/service-market-intelligence.svg',
    alt: 'Studio concept showing market buying signals and competitor whitespace informing range decisions',
    href: '/#service-intelligence',
  },
  'Collection design': {
    subtitle: 'Silhouettes, colour palettes, fabrics and details that belong together.',
    image: '/images/concepts/hero-coat-sketch.jpg',
    alt: 'Hand-drawn tailored coat silhouette sketch on warm studio drafting paper',
    href: '/#service-design',
  },
  'Virtual sampling': {
    subtitle: 'Digital 3D garment development checks before physical prototyping.',
    image: '/images/concepts/hero-tech-flat.jpg',
    alt: 'Technical flat drawings of a structured jacket and trousers with garment construction lines',
    href: '/#service-sampling',
  },
  'Technical development': {
    subtitle: 'Tech packs, tolerances, first toiles and structured physical fit reviews.',
    image: '/images/concepts/hero-studio-draping.jpg',
    alt: 'Unbleached muslin toile jacket pinned onto a linen dress form in studio daylight',
    href: '/#service-sampling',
  },
  Sourcing: {
    subtitle: 'Comparing factory capability, MOQ fit, lead times and compliance evidence.',
    image: '/images/concepts/showcase-sourcing-comparison.svg',
    alt: 'Studio concept redacted supplier quote comparison showing MOQ fit, lead times and compliance checks',
    href: '/#service-sourcing',
  },
  'Production coordination': {
    subtitle: 'Tracking approvals, coordinating inline quality checks and managing dispatch.',
    image: '/images/concepts/service-production-tracker.svg',
    alt: 'Studio concept production milestone schedule tracking pre-production approvals and dispatch',
    href: '/#service-production',
  },
};

/**
 * Section 02 — Interactive Capabilities Wheel.
 *
 * Presents Meridio's approved capabilities (gating Virtual sampling behind
 * MERIDIO_FLAGS.VIRTUAL_SAMPLING_CONFIRMED) as a 3D ring-to-drum WorksWheel
 * on Deep Ink Charcoal using strictly verified local studio-concept visuals.
 */
export function CapabilityStrip({ virtualSamplingConfirmed }: CapabilityStripProps) {
  const wheelItems = useMemo<WorksWheelItem[]>(() => {
    const capabilities = getCapabilityStripItems(virtualSamplingConfirmed);
    return capabilities.map((capability) => {
      const meta = CAPABILITY_WHEEL_METADATA[capability];
      return {
        title: capability,
        subtitle: meta?.subtitle,
        image: meta?.image ?? '/images/concepts/hero-fabric-swatches.jpg',
        alt: meta?.alt ?? capability,
        href: meta?.href ?? '/#services',
      };
    });
  }, [virtualSamplingConfirmed]);

  return (
    <SectionBand
      surface="dark"
      spacing="none"
      hairlineTop
      hairlineBottom
      aria-label="Meridio capabilities"
      className="relative"
    >
      <WorksWheel
        items={wheelItems}
        eyebrow="COLLECTION CAPABILITIES"
        label="What we build"
        action="Explore"
        stageLabel="Interactive 3D wheel stage"
      />
    </SectionBand>
  );
}
