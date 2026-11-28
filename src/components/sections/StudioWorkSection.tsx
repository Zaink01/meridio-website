import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { StudioWorkMarquee } from '@/components/sections/StudioWorkMarquee';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MotionReveal } from '@/components/ui/MotionPrimitives';
import { SectionBand } from '@/components/ui/SectionBand';
import { TagChip } from '@/components/ui/TagChip';
import { HOME_STUDIO_WORK_CONTENT, STUDIO_CONCEPT_ATTRIBUTION } from '@/content/home';

/**
 * Section 06 — Studio Work.
 *
 * Pairs Meridio's approved editorial intro, mandatory studio-concept
 * attribution, and three core development focus highlights around a full-bleed,
 * two-row opposing portfolio marquee on Deep Ink Charcoal.
 */
export function StudioWorkSection() {
  return (
    <SectionBand
      id="studio-work"
      surface="dark"
      spacing="default"
      hairlineTop
      hairlineBottom
      aria-labelledby="studio-work-heading"
      className="overflow-x-clip"
    >
      <div className="space-y-12 lg:space-y-14">
        {/* Section Header + Mandatory Studio Concept Label */}
        <Container>
          <MotionReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-4">
              <Eyebrow tone="on-dark">{HOME_STUDIO_WORK_CONTENT.eyebrow}</Eyebrow>
              <h2
                id="studio-work-heading"
                className="text-display-section font-medium text-[var(--text-on-dark)]"
              >
                {HOME_STUDIO_WORK_CONTENT.headingStem}{' '}
                <span className="font-editorial-italic">
                  {HOME_STUDIO_WORK_CONTENT.headingEmphasis}
                </span>
              </h2>
              <p className="text-body-lead max-w-[54ch] text-[var(--text-on-dark-muted)]">
                {HOME_STUDIO_WORK_CONTENT.body}
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:items-end">
              <span className="inline-flex items-center rounded-full border border-[var(--border-dark)] bg-[var(--surface-dark-elevated)] px-3.5 py-1.5 font-mono text-[0.75rem] text-[var(--text-on-dark-muted)]">
                {STUDIO_CONCEPT_ATTRIBUTION}
              </span>
              <ButtonLink href={HOME_STUDIO_WORK_CONTENT.cta.href} variant="outline-dark" size="md">
                {HOME_STUDIO_WORK_CONTENT.cta.label}
              </ButtonLink>
            </div>
          </MotionReveal>
        </Container>

        {/* Full-Bleed Two-Row Opposing Portfolio Marquee */}
        <StudioWorkMarquee />

        {/* Three Approved Editorial Focus Highlights */}
        <Container>
          <div className="grid grid-cols-1 gap-6 border-t border-[var(--border-dark)] pt-8 lg:grid-cols-3 lg:gap-8">
            {HOME_STUDIO_WORK_CONTENT.tiles.map((tile, idx) => (
              <Link
                key={tile.id}
                href={tile.href}
                className="group flex h-full flex-col justify-between gap-4 rounded-[var(--radius-artifact)] border border-[var(--border-dark)] bg-[var(--surface-dark-elevated)] p-6 transition-colors hover:border-[var(--text-on-dark-muted)]"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-xs text-[var(--accent-on-dark-text)]">
                      0{idx + 1}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="h-4 w-4 shrink-0 text-[var(--text-on-dark-muted)] transition-colors group-hover:text-[var(--accent-on-dark-text)]"
                    />
                  </div>
                  <h3 className="text-heading-card font-semibold text-[var(--text-on-dark)]">
                    {tile.caption}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-on-dark-muted)]">
                    {tile.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {tile.tags.map((tag) => (
                    <TagChip key={tag} tone="on-dark">
                      {tag}
                    </TagChip>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </div>
    </SectionBand>
  );
}
