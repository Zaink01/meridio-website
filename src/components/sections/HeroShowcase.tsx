import Image from 'next/image';
import { ArrowDownRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionBand } from '@/components/ui/SectionBand';
import { HOME_HERO_CONTENT, STUDIO_CONCEPT_ATTRIBUTION } from '@/content/home';

export function HeroShowcase() {
  return (
    <SectionBand surface="dark" spacing="none" className="overflow-x-clip">
      {/* Primary Opening Screen — Immediate opacity:1 for optimal LCP */}
      <div className="py-[clamp(3.25rem,6vw,5.75rem)]">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
            {/* Left Editorial Proposition */}
            <div className="space-y-6 lg:col-span-6">
              <Eyebrow tone="on-dark">{HOME_HERO_CONTENT.eyebrow}</Eyebrow>

              <h1 className="text-display-hero font-medium text-[var(--text-on-dark)]">
                {HOME_HERO_CONTENT.headlineStem}{' '}
                <span className="font-editorial-italic">{HOME_HERO_CONTENT.headlineEmphasis}</span>
              </h1>

              <p className="text-body-lead max-w-[52ch] text-[var(--text-on-dark-muted)]">
                {HOME_HERO_CONTENT.body}
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
                <ButtonLink href={HOME_HERO_CONTENT.primaryCta.href} variant="primary" size="lg">
                  {HOME_HERO_CONTENT.primaryCta.label}
                </ButtonLink>
                <ButtonLink
                  href={HOME_HERO_CONTENT.secondaryLink.href}
                  variant="link-dark"
                  className="inline-flex items-center gap-1.5 text-[0.9375rem]"
                >
                  <span>{HOME_HERO_CONTENT.secondaryLink.label}</span>
                  <ArrowDownRight aria-hidden="true" strokeWidth={1.5} className="h-4 w-4" />
                </ButtonLink>
              </div>

              <p className="pt-1 font-mono text-xs tracking-[0.04em] text-[var(--text-on-dark-muted)]">
                {HOME_HERO_CONTENT.supportingLine}
              </p>
            </div>

            {/* Right Asymmetric 2-Column Staggered Fashion Artifact Composition */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                <div className="space-y-3.5 sm:space-y-4">
                  {HOME_HERO_CONTENT.heroArtifacts
                    .filter((_, index) => index % 2 === 0)
                    .map((artifact) => (
                      <figure
                        key={artifact.id}
                        className="group overflow-hidden rounded-[var(--radius-artifact)] border border-[var(--border-dark)] bg-[var(--surface-dark-elevated)]"
                      >
                        <div className="relative aspect-[4/3] overflow-hidden bg-[var(--surface-sand)]">
                          <Image
                            src={artifact.src}
                            alt={artifact.alt}
                            fill
                            priority={artifact.id === 'coat-sketch'}
                            sizes="(max-width: 1023px) 46vw, 24vw"
                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                          />
                        </div>
                        <figcaption className="flex flex-col items-start gap-0.5 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
                          <span className="text-xs font-medium leading-snug text-[var(--text-on-dark)]">
                            {artifact.caption}
                          </span>
                          <span className="shrink-0 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-[var(--text-on-dark-muted)]">
                            {artifact.stageTag}
                          </span>
                        </figcaption>
                      </figure>
                    ))}
                </div>

                <div className="space-y-3.5 pt-6 sm:space-y-4 sm:pt-8">
                  {HOME_HERO_CONTENT.heroArtifacts
                    .filter((_, index) => index % 2 === 1)
                    .map((artifact) => (
                      <figure
                        key={artifact.id}
                        className="group overflow-hidden rounded-[var(--radius-artifact)] border border-[var(--border-dark)] bg-[var(--surface-dark-elevated)]"
                      >
                        <div className="relative aspect-[4/3] overflow-hidden bg-[var(--surface-sand)]">
                          <Image
                            src={artifact.src}
                            alt={artifact.alt}
                            fill
                            sizes="(max-width: 1023px) 46vw, 24vw"
                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                          />
                        </div>
                        <figcaption className="flex flex-col items-start gap-0.5 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
                          <span className="text-xs font-medium leading-snug text-[var(--text-on-dark)]">
                            {artifact.caption}
                          </span>
                          <span className="shrink-0 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-[var(--text-on-dark-muted)]">
                            {artifact.stageTag}
                          </span>
                        </figcaption>
                      </figure>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Horizontal Showcase Strip Continuing Below the Fold */}
      <div className="border-t border-[var(--border-dark)] bg-[var(--surface-dark-elevated)]/60 py-8 sm:py-10">
        <Container className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[0.75rem] uppercase tracking-[0.12em] text-[var(--text-on-dark-muted)]">
              Collection development artefacts
            </p>
            <p className="font-mono text-[0.75rem] text-[var(--text-on-dark-muted)]">
              {STUDIO_CONCEPT_ATTRIBUTION}
            </p>
          </div>

          <div
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            aria-label="Studio concept development showcase"
          >
            {HOME_HERO_CONTENT.showcaseReel.map((item) => (
              <figure
                key={item.id}
                className="group overflow-hidden rounded-[var(--radius-artifact)] border border-[var(--border-dark)] bg-[var(--surface-dark)]"
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-[var(--surface-sand)]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    unoptimized={item.src.endsWith('.svg')}
                    sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 23vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-2 px-3.5 py-3">
                  <span className="text-xs font-medium text-[var(--text-on-dark)]">
                    {item.caption}
                  </span>
                  <span className="shrink-0 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-[var(--text-on-dark-muted)]">
                    {item.stageTag}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </div>
    </SectionBand>
  );
}
