'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MotionReveal } from '@/components/ui/MotionPrimitives';
import { SectionBand } from '@/components/ui/SectionBand';
import { HOME_SERVICES_CONTENT, STUDIO_CONCEPT_ATTRIBUTION } from '@/content/home';
import { cn } from '@/lib/cn';

export function ServicesSection() {
  const [defaultService] = HOME_SERVICES_CONTENT.services;
  const [activeId, setActiveId] = useState<string>(defaultService?.id ?? '');
  const activeService =
    HOME_SERVICES_CONTENT.services.find((item) => item.id === activeId) ?? defaultService;

  if (!activeService) {
    return null;
  }

  const { marketIntelligenceSpotlight: mi } = HOME_SERVICES_CONTENT;

  return (
    <SectionBand id="services" surface="light" spacing="default" aria-labelledby="services-heading">
      <Container className="space-y-12 lg:space-y-16">
        {/* Section Header */}
        <MotionReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-4">
            <Eyebrow>{HOME_SERVICES_CONTENT.eyebrow}</Eyebrow>
            <h2
              id="services-heading"
              className="text-display-section font-medium text-[var(--text-on-light)]"
            >
              {HOME_SERVICES_CONTENT.headingStem}{' '}
              <span className="font-editorial-italic">{HOME_SERVICES_CONTENT.headingEmphasis}</span>
            </h2>
            <p className="text-body-lead max-w-[54ch] text-[var(--text-on-light-muted)]">
              {HOME_SERVICES_CONTENT.body}
            </p>
          </div>

          <ButtonLink
            href={HOME_SERVICES_CONTENT.processLink.href}
            variant="link-light"
            className="inline-flex shrink-0 items-center gap-1.5 text-[0.9375rem]"
          >
            <span>{HOME_SERVICES_CONTENT.processLink.label}</span>
            <ArrowDownRight aria-hidden="true" strokeWidth={1.5} className="h-4 w-4" />
          </ButtonLink>
        </MotionReveal>

        {/* Expanded Card 1 — Market Intelligence & Creative Strategy Spotlight (Brief Section 9 + Card 1) */}
        <MotionReveal>
          <article
            id={mi.anchorId}
            className="scroll-mt-24 overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-elevated)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:col-span-6 lg:p-10">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-text-on-light)]">
                      01 · {mi.eyebrow}
                    </span>
                  </div>
                  <h3 className="text-[clamp(1.625rem,2.4vw,2.25rem)] font-medium leading-[1.14] tracking-[-0.02em] text-[var(--text-on-light)]">
                    {mi.headlineStem}{' '}
                    <span className="font-editorial-italic">{mi.headlineEmphasis}</span>
                  </h3>
                  <p className="max-w-[50ch] text-base leading-[1.65] text-[var(--text-on-light-muted)]">
                    {mi.subheading}
                  </p>
                </div>

                <div className="space-y-2 border-t border-[var(--border-light)] pt-6">
                  <h4 className="text-base font-semibold text-[var(--text-on-light)]">
                    {mi.cardTitle}
                  </h4>
                  <p className="max-w-[52ch] text-[0.9375rem] leading-[1.65] text-[var(--text-on-light-muted)]">
                    {mi.cardBody}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between border-t border-[var(--border-light)] bg-[var(--surface-sand)] p-5 sm:p-6 lg:col-span-6 lg:border-l lg:border-t-0 lg:p-8">
                <figure className="space-y-3">
                  <div className="relative aspect-[16/10.5] overflow-hidden rounded-[var(--radius-artifact)] border border-[var(--border-light)] bg-[var(--surface-elevated)]">
                    <Image
                      src={mi.artifactSrc}
                      alt={mi.artifactAlt}
                      fill
                      unoptimized
                      sizes="(max-width: 1023px) 92vw, 44vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[var(--text-on-light)]">
                      {mi.artifactCaption}
                    </span>
                    <span className="font-mono text-[0.6875rem] text-[var(--text-on-light-muted)]">
                      {STUDIO_CONCEPT_ATTRIBUTION}
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </article>
        </MotionReveal>

        {/* Services 02–05: Interactive Editorial Selector (Desktop) & Scannable Stacked List (Mobile) */}
        <MotionReveal delay={0.06}>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Service Selector List — All copy visible & searchable on every viewport */}
            <div className="divide-y divide-[var(--border-light)] border-b border-t border-[var(--border-light)] lg:col-span-6">
              {HOME_SERVICES_CONTENT.services.map((service) => {
                const isActive = service.id === activeService.id;
                return (
                  <div key={service.id} id={service.anchorId} className="scroll-mt-24">
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveId(service.id)}
                      className={cn(
                        'group flex w-full cursor-pointer items-start justify-between gap-4 py-6 text-left transition-colors',
                        isActive
                          ? 'lg:border-l-2 lg:border-l-[var(--accent-primary)] lg:bg-[var(--surface-elevated)] lg:px-5'
                          : 'lg:px-5 lg:hover:bg-[var(--surface-elevated)]/60'
                      )}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <span
                            className={cn(
                              'font-mono text-xs font-medium',
                              isActive
                                ? 'text-[var(--accent-text-on-light)]'
                                : 'text-[var(--text-on-light-muted)]'
                            )}
                          >
                            {service.index}
                          </span>
                          <h3 className="text-heading-card font-semibold text-[var(--text-on-light)]">
                            {service.title}
                          </h3>
                        </div>
                        <p className="max-w-[50ch] text-[0.9375rem] leading-[1.65] text-[var(--text-on-light-muted)]">
                          {service.description}
                        </p>
                      </div>

                      <ArrowUpRight
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className={cn(
                          'mt-1 hidden h-5 w-5 shrink-0 transition-transform duration-200 lg:block motion-reduce:transition-none',
                          isActive
                            ? 'translate-x-0.5 -translate-y-0.5 text-[var(--accent-text-on-light)]'
                            : 'text-[var(--text-on-light-muted)] group-hover:text-[var(--text-on-light)]'
                        )}
                      />
                    </button>

                    {/* Mobile Inline Artefact Preview (for clean stacked reading) */}
                    <figure className="pb-6 lg:hidden">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-artifact)] border border-[var(--border-light)] bg-[var(--surface-sand)]">
                        <Image
                          src={service.artifactSrc}
                          alt={service.artifactAlt}
                          fill
                          unoptimized={service.artifactSrc.endsWith('.svg')}
                          sizes="92vw"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="mt-2.5 flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-[var(--text-on-light)]">
                          {service.artifactCaption}
                        </span>
                        <span className="shrink-0 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-[var(--text-on-light-muted)]">
                          {service.stageTag}
                        </span>
                      </figcaption>
                    </figure>
                  </div>
                );
              })}
            </div>

            {/* Desktop Sticky Interactive Visual Preview Panel */}
            <div className="hidden lg:sticky lg:top-24 lg:col-span-6 lg:block">
              <div className="space-y-4 rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-sand)] p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-text-on-light)]">
                    {activeService.index} · {activeService.stageTag}
                  </span>
                  <span className="font-mono text-[0.6875rem] text-[var(--text-on-light-muted)]">
                    {STUDIO_CONCEPT_ATTRIBUTION}
                  </span>
                </div>

                <figure className="space-y-3">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-artifact)] border border-[var(--border-light)] bg-[var(--surface-elevated)]">
                    <Image
                      key={activeService.id}
                      src={activeService.artifactSrc}
                      alt={activeService.artifactAlt}
                      fill
                      unoptimized={activeService.artifactSrc.endsWith('.svg')}
                      sizes="44vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="space-y-1 pt-1">
                    <p className="text-base font-semibold text-[var(--text-on-light)]">
                      {activeService.title}
                    </p>
                    <p className="text-sm text-[var(--text-on-light-muted)]">
                      {activeService.artifactCaption}
                    </p>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </SectionBand>
  );
}
