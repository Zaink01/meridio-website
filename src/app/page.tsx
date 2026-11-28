import { LockedComparisonTable } from '@/components/comparison/LockedComparisonTable';
import { ConciergeSection } from '@/components/concierge/ConciergeSection';
import { CapabilityStrip } from '@/components/sections/CapabilityStrip';
import { ConnectedWorkSection } from '@/components/sections/ConnectedWorkSection';
import { DedicatedTeam } from '@/components/sections/DedicatedTeam';
import { HeroShowcase } from '@/components/sections/HeroShowcase';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { StudioWorkSection } from '@/components/sections/StudioWorkSection';
import { TeamStudioSection } from '@/components/sections/TeamStudioSection';
import { WaysToWorkSection } from '@/components/sections/WaysToWorkSection';
import { WorkingBenefits } from '@/components/sections/WorkingBenefits';
import { WorkingStandardsSection } from '@/components/sections/WorkingStandardsSection';

/**
 * Meridio Homepage — Phase 3, Batches 3.1, 3.2 & 3.3 (Sections 01–12 + Section 08b).
 *
 * 01. Hero & Visual Showcase
 * 02. Capability Strip
 * 03. Dedicated Team Proposition
 * 04. Working Benefits
 * 05. Services (with approved Section 9 Market Intelligence spotlight)
 * 06. Studio Work
 * 07. Compare Your Options (Locked 10×4 Comparison Table)
 * 08. Working Standards
 * 08b. Embedded LLM-Style AI Concierge (Mock-only until Phase 7)
 * 09. How It Works
 * 10. Keep the Work Connected
 * 11. Meet Meridio + Studio Introduction (with Section 9 wider-team capabilities)
 * 12. Ways to Work (Launch / Grow / Scale)
 *
 * Sections 13–15 (Resources Preview, FAQ, Enquiry Form) are scheduled for
 * Batch 3.4 upon explicit approval.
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
      <ConciergeSection contextKey="home" />
      <HowItWorksSection />
      <ConnectedWorkSection />
      <TeamStudioSection />
      <WaysToWorkSection />
    </>
  );
}
