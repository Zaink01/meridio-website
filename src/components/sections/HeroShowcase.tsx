import Image from 'next/image';
import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { RetailExperienceStrip } from '@/components/sections/RetailExperienceStrip';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionBand } from '@/components/ui/SectionBand';
import { HOME_HERO_CONTENT, STUDIO_CONCEPT_ATTRIBUTION } from '@/content/home';

/**
 * Section 01 — Hero & Visual Showcase.
 *
 * Translates the spacious centered editorial composition and signature
 * circular-arrow pill CTA from the hero-01 reference strictly into Meridio's
 * approved Direction A palette (Atelier Ecru, Deep Ink Charcoal, Kiln
 * Terracotta), verbatim brief copy, and studio-concept fashion artefacts.
 * Zero stock avatars, zero client logo walls, zero unverified metrics.
 */
export function HeroShowcase() {
  return (
    <SectionBand surface="light" spacing="none" className="relative overflow-x-clip">
      {/* Subtle Atelier Ambient Wash (pure CSS radial gradients in Direction A tones) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[36rem] overflow-hidden"
      >
        <div className="absolute -left-24 top-8 h-96 w-96 rounded-full bg-[var(--accent-tint)]/75 blur-3xl" />
        <div className="absolute -right-24 top-16 h-96 w-96 rounded-full bg-[var(--surface-sand)]/90 blur-3xl" />
      </div>

      {/* Primary Centered Monumental Editorial Hero — Immediate opacity:1 for optimal LCP */}
      <div className="relative pb-10 pt-[clamp(3.75rem,7.2vw,6.25rem)] sm:pb-12">
        <Container className="flex flex-col items-center text-center">
          <div className="mx-auto max-w-5xl space-y-6">
            <Eyebrow tone="on-light">{HOME_HERO_CONTENT.eyebrow}</Eyebrow>

            <h1 className="text-[clamp(2.5rem,5.1vw,4.625rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[var(--text-on-light)]">
              <span className="block">You have a collection in mind.</span>
              <span className="mt-1 block">
                Let’s{' '}
                <span className="font-editorial-italic font-normal">
                  {HOME_HERO_CONTENT.headlineEmphasis}
                </span>
              </span>
            </h1>

            <p className="text-body-lead mx-auto max-w-[54ch] text-[var(--text-on-light-muted)]">
              {HOME_HERO_CONTENT.body}
            </p>

            {/* Primary Signature Pill CTA with Inset Arrow Disc + Secondary Action */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 pt-3">
              <Link
                href={HOME_HERO_CONTENT.primaryCta.href}
                className="group inline-flex min-h-[3.375rem] items-center gap-3.5 rounded-full bg-[var(--surface-dark)] py-2 pl-7 pr-2 text-[0.9375rem] font-medium text-[var(--text-on-dark)] transition-colors duration-200 hover:bg-[var(--accent-primary)]"
              >
                <span>{HOME_HERO_CONTENT.primaryCta.label}</span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface-light)] text-[var(--text-on-light)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0">
                  <ArrowUpRight aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
                </span>
              </Link>

              <ButtonLink
                href={HOME_HERO_CONTENT.secondaryLink.href}
                variant="link-light"
                className="inline-flex items-center gap-1.5 text-[0.9375rem]"
              >
                <span>{HOME_HERO_CONTENT.secondaryLink.label}</span>
                <ArrowDownRight aria-hidden="true" strokeWidth={1.5} className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>

          {/* Hairline-Flanked Supporting Line (inspired by reference divider rhythm) */}
          <div className="mt-12 flex w-full max-w-3xl items-center gap-4 sm:mt-14">
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--border-light)]" />
            <p className="font-mono text-xs tracking-[0.04em] text-[var(--text-on-light-muted)]">
              {HOME_HERO_CONTENT.supportingLine}
            </p>
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--border-light)]" />
          </div>

          {/* Opening 4-Card Editorial Fashion Studio Concept Showcase */}
          <div className="mt-10 grid w-full grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
            {HOME_HERO_CONTENT.heroArtifacts.map((artifact) => (
              <figure
                key={artifact.id}
                className="group overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-elevated)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--surface-sand)]">
                  <Image
                    src={artifact.src}
                    alt={artifact.alt}
                    fill
                    priority={artifact.id === 'coat-sketch' || artifact.id === 'fabric-swatches'}
                    sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 23vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <figcaption className="flex flex-col items-start gap-0.5 px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
                  <span className="text-xs font-medium leading-snug text-[var(--text-on-light)]">
                    {artifact.caption}
                  </span>
                  <span className="shrink-0 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-[var(--text-on-light-muted)]">
                    {artifact.stageTag}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </div>

      {/* Flag-Gated Retail-Experience Brand Wordmark Marquee (Bottom of Light Hero Canvas) */}
      <RetailExperienceStrip />

      {/* Contrasting Deep Ink Horizontal Development Artefacts Showcase Below the Fold */}
      <div className="border-t border-[var(--border-dark)] bg-[var(--surface-dark)] py-9 text-[var(--text-on-dark)] sm:py-11">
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
                className="group overflow-hidden rounded-[var(--radius-artifact)] border border-[var(--border-dark)] bg-[var(--surface-dark-elevated)]"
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
