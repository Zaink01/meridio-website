'use client';

import { WorksWheel, type WorksWheelItem } from '@/components/ui/works-wheel';
import { SectionBand } from '@/components/ui/SectionBand';

export const HOW_WE_DO_IT_STEPS: readonly WorksWheelItem[] = [
  {
    title: 'Read the room.',
    subtitle:
      'Market intelligence, competitor analysis and trend forecasts, focused on your customer.',
    image: '/images/concepts/service-market-intelligence.svg',
    alt: 'Studio concept showing market signals and competitor analysis informing a collection',
    href: '/#service-intelligence',
  },
  {
    title: 'Give the idea shape.',
    subtitle:
      'Collection strategy, design, colours and materials, built around your brand and target price.',
    image: '/images/concepts/showcase-range-architecture.svg',
    alt: 'Studio concept range palette and assortment planning board',
    href: '/#service-design',
  },
  {
    title: 'Work out the details.',
    subtitle:
      'Tech packs, patterns, virtual samples and physical fittings. Review, refine, approve.',
    image: '/images/concepts/showcase-tech-spec.svg',
    alt: 'Studio concept garment specification with construction details and review notes',
    href: '/#service-sampling',
  },
  {
    title: 'Find the right fit.',
    subtitle: 'Source fabrics and trims, assess factories, compare quotes and negotiate costs.',
    image: '/images/concepts/showcase-sourcing-comparison.svg',
    alt: 'Studio concept supplier quote comparison with lead times and factory checks',
    href: '/#service-sourcing',
  },
  {
    title: 'Stay on the floor.',
    subtitle:
      'Coordinate production, follow up with suppliers and check quality against approved standards.',
    image: '/images/concepts/showcase-fit-review.svg',
    alt: 'Studio concept fit and quality review log with observations and revisions',
    href: '/#service-production',
  },
  {
    title: 'Get it out the door.',
    subtitle:
      'Coordinate final inspections, packing and dispatch. Track shipment progress and flag delays.',
    image: '/images/concepts/service-production-tracker.svg',
    alt: 'Studio concept production schedule tracking final approvals and dispatch',
    href: '/#service-production',
  },
];

/** Six-step collection journey, retaining the original interactive wheel. */
export function HowWeDoItSection() {
  return (
    <SectionBand
      surface="dark"
      spacing="none"
      hairlineTop
      hairlineBottom
      aria-label="How we do it"
      className="relative"
    >
      <h2 className="sr-only">How we do it</h2>
      <WorksWheel
        items={HOW_WE_DO_IT_STEPS}
        label="How we do it"
        stageLabel="Interactive six-step process wheel"
      />
    </SectionBand>
  );
}
