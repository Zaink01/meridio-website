import { LockedComparisonTable } from '@/components/comparison/LockedComparisonTable';
import { CapabilityStrip } from '@/components/sections/CapabilityStrip';
import { DedicatedTeam } from '@/components/sections/DedicatedTeam';
import { HeroShowcase } from '@/components/sections/HeroShowcase';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { StudioWorkSection } from '@/components/sections/StudioWorkSection';
import { WorkingBenefits } from '@/components/sections/WorkingBenefits';
import { WorkingStandardsSection } from '@/components/sections/WorkingStandardsSection';

/**
 * Meridio Homepage — Phase 3, Batches 3.1 & 3.2 (Sections 01–08).
 *
 * 01. Hero & Visual Showcase
 * 02. Capability Strip
 * 03. Dedicated Team Proposition
 * 04. Working Benefits
 * 05. Services (with approved Section 9 Market Intelligence spotlight)
 * 06. Studio Work
 * 07. Compare Your Options (Locked 10×4 Comparison Table)
 * 08. Working Standards
 *
 * Section 08b (Embedded AI Concierge) and Sections 09–15 are scheduled for
 * Batches 3.3–3.4 upon explicit approval.
 */
export default function HomePage() {
  return (
    <>
      <HeroShowcase />
      <CapabilityStrip />
      <DedicatedTeam />
      <WorkingBenefits />
      <ServicesSection />
      <StudioWorkSection />
      <LockedComparisonTable />
      <WorkingStandardsSection />
    </>
  );
}
