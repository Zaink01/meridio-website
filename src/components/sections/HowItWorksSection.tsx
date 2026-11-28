import Image from 'next/image';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MotionReveal } from '@/components/ui/MotionPrimitives';
import { SectionBand } from '@/components/ui/SectionBand';
import { HOME_HOW_IT_WORKS_CONTENT, STUDIO_CONCEPT_ATTRIBUTION } from '@/content/home';

export function HowItWorksSection() {
  return (
    <SectionBand
      id="how-it-works"
      surface="light"
      spacing="default"
      aria-labelledby="how-it-works-heading"
    >
      <Container className="space-y-12 lg:space-y-16">
        {/* Intro Header */}
        <MotionReveal className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-7">
            <Eyebrow>{HOME_HOW_IT_WORKS_CONTENT.eyebrow}</Eyebrow>
            <h2
              id="how-it-works-heading"
              className="text-display-section font-medium text-[var(--text-on-light)]"
            >
              {HOME_HOW_IT_WORKS_CONTENT.headingStem}{' '}
              <span className="font-editorial-italic">
                {HOME_HOW_IT_WORKS_CONTENT.headingEmphasis}
              </span>
            </h2>
            <p className="text-body-lead max-w-[52ch] text-[var(--text-on-light-muted)]">
              {HOME_HOW_IT_WORKS_CONTENT.body}
            </p>
          </div>

          <div className="space-y-3 border-t border-[var(--border-light)] pt-4 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="text-sm leading-relaxed text-[var(--text-on-light-muted)]">
              {HOME_HOW_IT_WORKS_CONTENT.entryNote}
            </p>
            <p className="font-mono text-[0.6875rem] text-[var(--text-on-light-muted)]">
              {STUDIO_CONCEPT_ATTRIBUTION}
            </p>
          </div>
        </MotionReveal>

        {/* Four Numbered Editorial Steps Paired with Relevant Artefacts */}
        <ol className="divide-y divide-[var(--border-light)] border-b border-t border-[var(--border-light)]">
          {HOME_HOW_IT_WORKS_CONTENT.steps.map((step, idx) => (
            <li key={step.index} className="py-8 sm:py-10">
              <MotionReveal
                delay={idx * 0.04}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <div className="space-y-3 lg:col-span-6">
                  <span className="font-mono text-xs font-medium tracking-[0.14em] text-[var(--accent-text-on-light)]">
                    STEP {step.index}
                  </span>
                  <h3 className="text-[clamp(1.375rem,2vw,1.75rem)] font-semibold leading-snug tracking-[-0.015em] text-[var(--text-on-light)]">
                    {step.title}
                  </h3>
                  <p className="max-w-[50ch] text-base leading-[1.65] text-[var(--text-on-light-muted)]">
                    {step.description}
                  </p>
                </div>

                <div className="lg:col-span-6">
                  <figure className="overflow-hidden rounded-[var(--radius-artifact)] border border-[var(--border-light)] bg-[var(--surface-elevated)]">
                    <div className="relative aspect-[16/10] overflow-hidden bg-[var(--surface-sand)]">
                      <Image
                        src={step.artifactSrc}
                        alt={step.artifactAlt}
                        fill
                        unoptimized={step.artifactSrc.endsWith('.svg')}
                        sizes="(max-width: 1023px) 92vw, 44vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="flex items-center justify-between gap-2 border-t border-[var(--border-light)] px-4 py-2.5">
                      <span className="text-xs font-medium text-[var(--text-on-light)]">
                        {step.artifactCaption}
                      </span>
                      <span className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-[var(--text-on-light-muted)]">
                        {step.index} / 04
                      </span>
                    </figcaption>
                  </figure>
                </div>
              </MotionReveal>
            </li>
          ))}
        </ol>

        {/* Closing Action */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-sm text-[var(--text-on-light-muted)]">
            Every step stays connected to your approved brief and review points.
          </p>
          <ButtonLink href={HOME_HOW_IT_WORKS_CONTENT.cta.href} variant="primary" size="lg">
            {HOME_HOW_IT_WORKS_CONTENT.cta.label}
          </ButtonLink>
        </div>
      </Container>
    </SectionBand>
  );
}
