import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionBand } from '@/components/ui/SectionBand';

export interface RouteFoundationPlaceholderProps {
  routePath: string;
  pageTitle: string;
  plannedPhase: string;
  summary: string;
}

/**
 * Phase 2 route foundation stub — confirms clean App Router wiring and shared
 * Header/Footer layout without prematurely implementing Phase 3–5 page copy.
 */
export function RouteFoundationPlaceholder({
  routePath,
  pageTitle,
  plannedPhase,
  summary,
}: RouteFoundationPlaceholderProps) {
  return (
    <SectionBand surface="light" spacing="default">
      <Container size="narrow" className="space-y-6">
        <Eyebrow>
          {plannedPhase} · Route foundation ({routePath})
        </Eyebrow>
        <h1 className="text-display-section font-medium text-[var(--text-on-light)]">
          {pageTitle}
        </h1>
        <p className="text-body-lead max-w-[58ch] text-[var(--text-on-light-muted)]">{summary}</p>
        <div className="pt-2">
          <ButtonLink href="/" variant="outline-light" size="md">
            Return to Phase 2 foundation preview
          </ButtonLink>
        </div>
      </Container>
    </SectionBand>
  );
}
