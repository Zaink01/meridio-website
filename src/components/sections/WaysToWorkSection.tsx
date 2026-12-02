import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MotionReveal } from '@/components/ui/MotionPrimitives';
import { SectionBand } from '@/components/ui/SectionBand';
import { HOME_WAYS_TO_WORK_CONTENT } from '@/content/home';

/**
 * Three starting situations, with one shared range of available services.
 */
export function WaysToWorkSection() {
  return (
    <SectionBand
      id="ways-to-work"
      surface="light"
      spacing="default"
      hairlineTop
      hairlineBottom
      aria-labelledby="ways-to-work-heading"
    >
      <Container className="space-y-12 lg:space-y-14">
        {/* Intro Header */}
        <MotionReveal className="max-w-3xl space-y-4">
          <Eyebrow>{HOME_WAYS_TO_WORK_CONTENT.eyebrow}</Eyebrow>
          <h2
            id="ways-to-work-heading"
            className="text-display-section font-normal text-[var(--text-on-light)]"
          >
            {HOME_WAYS_TO_WORK_CONTENT.headingStem}{' '}
            <span className="font-editorial-italic">
              {HOME_WAYS_TO_WORK_CONTENT.headingEmphasis}
            </span>
          </h2>
          <p className="text-body-lead max-w-[54ch] text-[var(--text-body)]">
            {HOME_WAYS_TO_WORK_CONTENT.body}
          </p>
        </MotionReveal>

        {/* Three Strictly Equal-Size, Equal-Weight Cards */}
        <MotionReveal delay={0.06}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {HOME_WAYS_TO_WORK_CONTENT.stages.map((stage, index) => (
              <article
                key={stage.id}
                className="flex h-full flex-col justify-between rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-elevated)] p-6 sm:p-8"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-[var(--border-light)] pb-4">
                    <h3 className="text-2xl font-medium text-[var(--text-on-light)]">
                      {stage.name}
                    </h3>
                    <span className="font-mono text-xs text-[var(--text-on-light-muted)]">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <p className="text-lg font-medium leading-snug text-[var(--text-on-light)]">
                      {stage.headline}
                    </p>
                    <p className="text-[0.9375rem] leading-[1.6] text-[var(--text-body)]">
                      {stage.body}
                    </p>
                  </div>
                </div>

                <div className="pt-8">
                  <ButtonLink
                    href={stage.href}
                    variant="secondary-light"
                    size="md"
                    fullWidth
                    className="justify-between px-5"
                  >
                    <span>{stage.ctaLabel}</span>
                    <ArrowRight aria-hidden="true" strokeWidth={1.5} className="h-4 w-4" />
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </MotionReveal>

        {/* Shared Promise, Scope/Pricing Line & Help Prompt */}
        <MotionReveal delay={0.1}>
          <div className="space-y-6 border-t border-[var(--border-light)] pt-8">
            <div className="space-y-3">
              <p className="text-base font-medium text-[var(--text-on-light)]">
                {HOME_WAYS_TO_WORK_CONTENT.sharedLine}
              </p>
              <ul className="flex flex-wrap gap-2" aria-label="Services available at every stage">
                {HOME_WAYS_TO_WORK_CONTENT.services.map((service) => (
                  <li
                    key={service}
                    className="rounded-full border border-[var(--border-light)] px-4 py-2 text-sm text-[var(--text-body)]"
                  >
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            <ButtonLink
              href={HOME_WAYS_TO_WORK_CONTENT.helpPrompt.href}
              variant="secondary-light"
              size="md"
              className="shrink-0"
            >
              {HOME_WAYS_TO_WORK_CONTENT.helpPrompt.label}
            </ButtonLink>
          </div>
        </MotionReveal>
      </Container>
    </SectionBand>
  );
}
