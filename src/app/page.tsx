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

/** Homepage section order; the shared footer renders in the root layout. */
export default function HomePage() {
  return (
    <>
      <HeroShowcase />
      <ChallengeSection />
      <MeridioStudioGameSection />
      <HowWeDoItSection />
      <LockedComparisonTable />
      <DedicatedTeam />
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
