import type { Metadata } from 'next';
import { CoreTeamRailSection } from '@/components/sections/CoreTeamRailSection';
import { Container } from '@/components/ui/Container';
import { SectionBand } from '@/components/ui/SectionBand';

export const metadata: Metadata = { title: 'Meet the Team' };

export default function AboutPage() {
  return (
    <>
      <SectionBand surface="light" spacing="compact" hairlineBottom>
        <Container>
          <h1 className="text-display-section font-medium text-[var(--text-on-light)]">
            Meet the team
          </h1>
        </Container>
      </SectionBand>
      <CoreTeamRailSection />
    </>
  );
}
