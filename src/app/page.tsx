import { CapabilityStrip } from '@/components/sections/CapabilityStrip';
import { DedicatedTeam } from '@/components/sections/DedicatedTeam';
import { HeroShowcase } from '@/components/sections/HeroShowcase';
import { WorkingBenefits } from '@/components/sections/WorkingBenefits';

/**
 * Meridio Homepage — Phase 3, Batch 3.1 (Sections 01–04).
 *
 * Strictly scoped to:
 * 01. Hero & Visual Showcase
 * 02. Capability Strip
 * 03. Dedicated Team Proposition
 * 04. Working Benefits
 *
 * Sections 05–16 and Section 08b (Embedded AI Concierge) are scheduled for
 * Batches 3.2–3.4 upon explicit approval.
 */
export default function HomePage() {
  return (
    <>
      <HeroShowcase />
      <CapabilityStrip />
      <DedicatedTeam />
      <WorkingBenefits />
    </>
  );
}
