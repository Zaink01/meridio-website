import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { HeroVerticalMarquee } from '@/components/sections/HeroVerticalMarquee';
import { RetailExperienceStrip } from '@/components/sections/RetailExperienceStrip';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionBand } from '@/components/ui/SectionBand';
import { HOME_HERO_CONTENT, STUDIO_CONCEPT_ATTRIBUTION } from '@/content/home';

/**
 * Section 01 — Split Editorial Hero & Moving Up/Down/Up Visual Showcase.
 *
 * Left: Meridio's approved Direction A typography, verbatim brief copy,
 * signature circular-arrow pill CTA, secondary anchor link, and studio-concept
 * attribution on Atelier Ecru.
 * Right: 3-column vertical opposing-direction (Up / Down / Up) moving wall of
 * Meridio studio-concept fashion artefacts with soft top/bottom ecru fades.
 * Bottom: Flag-gated monochrome retail-experience brand marquee leading into
 * Section 02 Capability Strip.
 */
export function HeroShowcase() {
  return (
    <SectionBand surface="light" spacing="none" className="relative overflow-x-clip">
      {/* Subtle Atelier Ambient Wash (pure CSS radial gradients in Direction A tones) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[40rem] overflow-hidden"
      >
        <div className="absolute -left-24 top-8 h-96 w-96 rounded-full bg-[var(--accent-tint)]/75 blur-3xl" />
        <div className="absolute -right-24 top-20 h-96 w-96 rounded-full bg-[var(--surface-sand)]/90 blur-3xl" />
      </div>

      {/* Primary Split Hero — Immediate opacity:1 for optimal LCP */}
      <div className="relative pb-10 pt-10 sm:pb-12 sm:pt-14 lg:pb-14 lg:pt-16">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
            {/* Left Column: Monumental Mixed-Type Copy + Pill CTA */}
            <div className="space-y-6 lg:col-span-6 xl:col-span-5">
              <Eyebrow tone="on-light">{HOME_HERO_CONTENT.eyebrow}</Eyebrow>

              <h1 className="text-[clamp(2.5rem,4.3vw,4.125rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[var(--text-on-light)]">
                <span className="block">You have a collection in mind.</span>
                <span className="mt-1.5 block">
                  Let’s{' '}
                  <span className="font-editorial-italic font-normal">
                    {HOME_HERO_CONTENT.headlineEmphasis}
                  </span>
                </span>
              </h1>

              <p className="text-body-lead max-w-[48ch] text-[var(--text-on-light-muted)]">
                {HOME_HERO_CONTENT.body}
              </p>

              {/* Signature Pill CTA with Inset Arrow Disc + Secondary Action */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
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

              {/* Supporting Line + Honest Studio Concept Attribution */}
              <div className="space-y-2 border-t border-[var(--border-light)] pt-5">
                <p className="font-mono text-xs tracking-[0.03em] text-[var(--text-on-light)]">
                  {HOME_HERO_CONTENT.supportingLine}
                </p>
                <p className="font-mono text-[0.6875rem] text-[var(--text-on-light-muted)]">
                  {STUDIO_CONCEPT_ATTRIBUTION}
                </p>
              </div>
            </div>

            {/* Right Column: 3-Column Vertical Up / Down / Up Moving Card Wall */}
            <div className="lg:col-span-6 xl:col-span-7">
              <HeroVerticalMarquee />
            </div>
          </div>
        </Container>
      </div>

      {/* Flag-Gated Retail-Experience Brand Wordmark Marquee (Bottom of Light Hero Canvas) */}
      <RetailExperienceStrip />
    </SectionBand>
  );
}
