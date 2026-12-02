import { LockedComparisonTable } from '@/components/comparison/LockedComparisonTable';
import { ConciergeSection } from '@/components/concierge/ConciergeSection';
import { ChallengeSection } from '@/components/sections/ChallengeSection';
import { ConnectedWorkSection } from '@/components/sections/ConnectedWorkSection';
import { CoreTeamRailSection } from '@/components/sections/CoreTeamRailSection';
import { DedicatedTeam } from '@/components/sections/DedicatedTeam';
import { EnquirySection } from '@/components/sections/EnquirySection';
import { FaqSection } from '@/components/sections/FaqSection';
import { HeroShowcase } from '@/components/sections/HeroShowcase';
import { HowWeDoItSection } from '@/components/sections/HowWeDoItSection';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { MeridioStudioGameSection } from '@/components/sections/MeridioStudioGameSection';
import { ResourcesPreviewSection } from '@/components/sections/ResourcesPreviewSection';
import { WaysToWorkSection } from '@/components/sections/WaysToWorkSection';
import { WorkingStandardsSection } from '@/components/sections/WorkingStandardsSection';

/**
 * Meridio Homepage — Complete 16-Section Sequence + Embedded Section 08b AI Concierge
 * (Footer renders as Section 16 in src/app/layout.tsx).
 *
 * 01. Hero & Visual Showcase
 * 01b. Challenge
 * 01c. Meridio Studio Game
 * 02. How We Do It interactive wheel
 * 03. Dedicated Team Proposition
 * 04–06. Removed from the homepage
 * 07. Compare Your Options (Locked 10×4 Comparison Table)
 * 08. Working Standards
 * 08b. Embedded LLM-Style AI Concierge (Mock-only until Phase 7)
 * 09. How It Works
 * 10. Keep the Work Connected
 * 11. Meet Meridio + Studio Introduction (with Section 9 wider-team capabilities)
 * 12. Ways to Work (Launch / Grow / Scale)
 * 13. Resources Preview (Conditionally rendered only when RESOURCES_READY && items exist)
 * 14. FAQ (10 approved questions)
 * 15. Collection Enquiry (5-field form with mock adapter until Phase 8 Zoho)
 * 16. Footer (Shared root layout)
 */
export default function HomePage() {
  return (
    <>
      <HeroShowcase />
      <ChallengeSection />
      <MeridioStudioGameSection />
      <HowWeDoItSection />
      <DedicatedTeam />
      <LockedComparisonTable />
      <WorkingStandardsSection />
      <ConciergeSection contextKey="home" />
      <HowItWorksSection />
      <ConnectedWorkSection />
      <WaysToWorkSection />
      <ResourcesPreviewSection />
      <FaqSection />
      <EnquirySection sourcePath="/" />
      <CoreTeamRailSection />
    </>
  );
}
