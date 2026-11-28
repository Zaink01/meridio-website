import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MotionReveal } from '@/components/ui/MotionPrimitives';
import { SectionBand } from '@/components/ui/SectionBand';
import { TagChip } from '@/components/ui/TagChip';
import { HOME_STUDIO_WORK_CONTENT, STUDIO_CONCEPT_ATTRIBUTION } from '@/content/home';

export function StudioWorkSection() {
  const [rangeTile, techPackTile, fittingTile] = HOME_STUDIO_WORK_CONTENT.tiles;

  return (
    <SectionBand
      id="studio-work"
      surface="dark"
      spacing="default"
      hairlineTop
      hairlineBottom
      aria-labelledby="studio-work-heading"
    >
      <Container className="space-y-12">
        {/* Section Header + Mandatory Studio Concept Label */}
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

        {/* Asymmetric Varied-Proportion Bento Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Tile 1 — Wide 7-Column Range Direction */}
          {rangeTile ? (
            <MotionReveal className="lg:col-span-7">
              <Link
                href={rangeTile.href}
                className="group flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-dark)] bg-[var(--surface-dark-elevated)] transition-colors hover:border-[var(--text-on-dark-muted)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[var(--surface-sand)]">
                  <Image
                    src={rangeTile.src}
                    alt={rangeTile.alt}
                    fill
                    sizes="(max-width: 1023px) 92vw, 54vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="space-y-4 p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-heading-card font-semibold text-[var(--text-on-dark)]">
                      {rangeTile.caption}
                    </h3>
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="mt-1 h-5 w-5 shrink-0 text-[var(--text-on-dark-muted)] transition-colors group-hover:text-[var(--accent-on-dark-text)]"
                    />
                  </div>
                  <p className="max-w-[52ch] text-sm leading-relaxed text-[var(--text-on-dark-muted)]">
                    {rangeTile.summary}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {rangeTile.tags.map((tag) => (
                      <TagChip key={tag} tone="on-dark">
                        {tag}
                      </TagChip>
                    ))}
                  </div>
                </div>
              </Link>
            </MotionReveal>
          ) : null}

          {/* Tile 2 — Tall 5-Column Technical Development */}
          {techPackTile ? (
            <MotionReveal delay={0.06} className="lg:col-span-5">
              <Link
                href={techPackTile.href}
                className="group flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-dark)] bg-[var(--surface-dark-elevated)] transition-colors hover:border-[var(--text-on-dark-muted)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--surface-elevated)] lg:aspect-[5/4]">
                  <Image
                    src={techPackTile.src}
                    alt={techPackTile.alt}
                    fill
                    sizes="(max-width: 1023px) 92vw, 38vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="space-y-4 p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-heading-card font-semibold text-[var(--text-on-dark)]">
                      {techPackTile.caption}
                    </h3>
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="mt-1 h-5 w-5 shrink-0 text-[var(--text-on-dark-muted)] transition-colors group-hover:text-[var(--accent-on-dark-text)]"
                    />
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--text-on-dark-muted)]">
                    {techPackTile.summary}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {techPackTile.tags.map((tag) => (
                      <TagChip key={tag} tone="on-dark">
                        {tag}
                      </TagChip>
                    ))}
                  </div>
                </div>
              </Link>
            </MotionReveal>
          ) : null}

          {/* Tile 3 — Full-Width 12-Column Split Editorial Fitting Showcase */}
          {fittingTile ? (
            <MotionReveal delay={0.1} className="lg:col-span-12">
              <Link
                href={fittingTile.href}
                className="group grid grid-cols-1 overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-dark)] bg-[var(--surface-dark-elevated)] transition-colors hover:border-[var(--text-on-dark-muted)] lg:grid-cols-12"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--surface-sand)] lg:col-span-5 lg:aspect-auto lg:min-h-[20rem]">
                  <Image
                    src={fittingTile.src}
                    alt={fittingTile.alt}
                    fill
                    sizes="(max-width: 1023px) 92vw, 40vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>

                <div className="grid grid-cols-1 items-center gap-6 p-6 sm:p-7 lg:col-span-7 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-heading-card font-semibold text-[var(--text-on-dark)]">
                        {fittingTile.caption}
                      </h3>
                      <ArrowUpRight
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="mt-1 h-5 w-5 shrink-0 text-[var(--text-on-dark-muted)] transition-colors group-hover:text-[var(--accent-on-dark-text)]"
                      />
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--text-on-dark-muted)]">
                      {fittingTile.summary}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {fittingTile.tags.map((tag) => (
                        <TagChip key={tag} tone="on-dark">
                          {tag}
                        </TagChip>
                      ))}
                    </div>
                  </div>

                  {fittingTile.secondarySrc ? (
                    <div className="relative aspect-[3/2] overflow-hidden rounded-[var(--radius-artifact)] border border-[var(--border-dark)] bg-[var(--surface-light)] lg:col-span-6">
                      <Image
                        src={fittingTile.secondarySrc}
                        alt={fittingTile.secondaryAlt ?? fittingTile.caption}
                        fill
                        unoptimized
                        sizes="(max-width: 1023px) 90vw, 28vw"
                        className="object-cover"
                      />
                    </div>
                  ) : null}
                </div>
              </Link>
            </MotionReveal>
          ) : null}
        </div>
      </Container>
    </SectionBand>
  );
}
