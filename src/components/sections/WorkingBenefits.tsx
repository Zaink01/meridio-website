import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MotionReveal } from '@/components/ui/MotionPrimitives';
import { SectionBand } from '@/components/ui/SectionBand';
import { HOME_WORKING_BENEFITS_CONTENT } from '@/content/home';

export function WorkingBenefits() {
  return (
    <SectionBand
      id="working-benefits"
      surface="sand"
      spacing="default"
      hairlineTop
      hairlineBottom
      aria-labelledby="working-benefits-heading"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Editorial Intro */}
          <MotionReveal className="space-y-5 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <Eyebrow>{HOME_WORKING_BENEFITS_CONTENT.eyebrow}</Eyebrow>
            <h2
              id="working-benefits-heading"
              className="text-display-section font-medium text-[var(--text-on-light)]"
            >
              {HOME_WORKING_BENEFITS_CONTENT.headingStem}{' '}
              <span className="font-editorial-italic">
                {HOME_WORKING_BENEFITS_CONTENT.headingEmphasis}
              </span>
            </h2>
            <p className="text-body-lead max-w-[40ch] text-[var(--text-on-light-muted)]">
              {HOME_WORKING_BENEFITS_CONTENT.body}
            </p>
            <p className="border-t border-[var(--border-light)] pt-5 font-mono text-xs leading-relaxed text-[var(--text-on-light-muted)]">
              {HOME_WORKING_BENEFITS_CONTENT.closingLine}
            </p>
          </MotionReveal>

          {/* Right Editorial 2x2 Hairline-Divided Grid */}
          <MotionReveal delay={0.08} className="lg:col-span-8">
            <div className="grid grid-cols-1 border-t border-[var(--border-light)] sm:grid-cols-2">
              {HOME_WORKING_BENEFITS_CONTENT.cards.map((card, index) => (
                <article
                  key={card.index}
                  className={
                    index % 2 === 0
                      ? 'flex flex-col justify-between gap-6 border-b border-[var(--border-light)] py-8 sm:border-r sm:pr-8'
                      : 'flex flex-col justify-between gap-6 border-b border-[var(--border-light)] py-8 sm:pl-8'
                  }
                >
                  <span className="font-mono text-xs font-medium tracking-[0.12em] text-[var(--accent-text-on-light)]">
                    {card.index}
                  </span>
                  <div className="space-y-3">
                    <h3 className="text-heading-card font-semibold text-[var(--text-on-light)]">
                      {card.title}
                    </h3>
                    <p className="max-w-[38ch] text-[0.9375rem] leading-[1.65] text-[var(--text-on-light-muted)]">
                      {card.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </MotionReveal>
        </div>
      </Container>
    </SectionBand>
  );
}
