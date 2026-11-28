import { ArrowRight, Check } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MotionReveal } from '@/components/ui/MotionPrimitives';
import { SectionBand } from '@/components/ui/SectionBand';
import { HOME_WAYS_TO_WORK_CONTENT } from '@/content/home';

/**
 * Section 12 — Ways to work (Launch / Grow / Scale).
 *
 * Strictly equal size, equal visual weight, and equal prominence across all
 * three cards. No "best value" badge, no pricing ladder, no crossed-out items.
 */
export function WaysToWorkSection() {
  return (
    <SectionBand
      id="ways-to-work"
      surface="dark"
      spacing="default"
      hairlineTop
      hairlineBottom
      aria-labelledby="ways-to-work-heading"
    >
      <Container className="space-y-12 lg:space-y-14">
        {/* Intro Header */}
        <MotionReveal className="max-w-3xl space-y-4">
          <Eyebrow tone="on-dark">{HOME_WAYS_TO_WORK_CONTENT.eyebrow}</Eyebrow>
          <h2
            id="ways-to-work-heading"
            className="text-display-section font-medium text-[var(--text-on-dark)]"
          >
            {HOME_WAYS_TO_WORK_CONTENT.headingStem}{' '}
            <span className="font-editorial-italic">
              {HOME_WAYS_TO_WORK_CONTENT.headingEmphasis}
            </span>
          </h2>
          <p className="text-body-lead max-w-[54ch] text-[var(--text-on-dark-muted)]">
            {HOME_WAYS_TO_WORK_CONTENT.body}
          </p>
        </MotionReveal>

        {/* Three Strictly Equal-Size, Equal-Weight Cards */}
        <MotionReveal delay={0.06}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {HOME_WAYS_TO_WORK_CONTENT.stages.map((stage, index) => (
              <article
                key={stage.id}
                className="flex h-full flex-col justify-between rounded-[var(--radius-panel)] border border-[var(--border-dark)] bg-[var(--surface-dark-elevated)] p-6 sm:p-8"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-[var(--border-dark)] pb-4">
                    <h3 className="font-serif text-2xl font-normal italic text-[var(--text-on-dark)]">
                      {stage.name}
                    </h3>
                    <span className="font-mono text-xs text-[var(--accent-on-dark-text)]">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <p className="text-lg font-semibold leading-snug text-[var(--text-on-dark)]">
                      {stage.headline}
                    </p>
                    <p className="text-[0.9375rem] leading-[1.65] text-[var(--text-on-dark-muted)]">
                      {stage.body}
                    </p>
                  </div>

                  <div className="space-y-2.5 border-t border-[var(--border-dark)] pt-5">
                    <p className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-[var(--text-on-dark-muted)]">
                      Focus
                    </p>
                    <ul className="space-y-2.5">
                      {stage.focus.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-on-dark)]"
                        >
                          <Check
                            aria-hidden="true"
                            strokeWidth={1.75}
                            className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-on-dark-text)]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-8">
                  <ButtonLink
                    href={stage.href}
                    variant="outline-dark"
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
          <div className="flex flex-col justify-between gap-6 border-t border-[var(--border-dark)] pt-8 lg:flex-row lg:items-center">
            <div className="space-y-1.5">
              <p className="text-base font-medium text-[var(--text-on-dark)]">
                {HOME_WAYS_TO_WORK_CONTENT.sharedLine}
              </p>
              <p className="text-sm text-[var(--text-on-dark-muted)]">
                {HOME_WAYS_TO_WORK_CONTENT.pricingLine}
              </p>
            </div>

            <ButtonLink
              href={HOME_WAYS_TO_WORK_CONTENT.helpPrompt.href}
              variant="primary"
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
