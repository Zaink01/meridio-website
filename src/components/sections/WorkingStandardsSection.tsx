import { ArrowUpRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MotionReveal } from '@/components/ui/MotionPrimitives';
import { SectionBand } from '@/components/ui/SectionBand';
import { HOME_WORKING_STANDARDS_CONTENT } from '@/content/home';

export function WorkingStandardsSection() {
  return (
    <SectionBand
      id="working-standards"
      surface="coral"
      spacing="default"
      hairlineTop
      hairlineBottom
      aria-labelledby="working-standards-heading"
    >
      <Container className="space-y-12 lg:space-y-14">
        {/* Intro Header */}
        <MotionReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-4">
            <Eyebrow tone="on-dark" className="text-[var(--signature-cream)]">
              {HOME_WORKING_STANDARDS_CONTENT.eyebrow}
            </Eyebrow>
            <h2
              id="working-standards-heading"
              className="text-display-section font-normal text-white"
            >
              {HOME_WORKING_STANDARDS_CONTENT.headingStem}{' '}
              <span className="font-editorial-italic">
                {HOME_WORKING_STANDARDS_CONTENT.headingEmphasis}
              </span>
            </h2>
            <p className="text-body-lead max-w-[54ch] text-white/90">
              {HOME_WORKING_STANDARDS_CONTENT.body}
            </p>
          </div>

          <ButtonLink
            href={HOME_WORKING_STANDARDS_CONTENT.link.href}
            variant="secondary-dark"
            size="md"
            className="inline-flex shrink-0 items-center gap-1.5"
          >
            <span>{HOME_WORKING_STANDARDS_CONTENT.link.label}</span>
            <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="h-4 w-4" />
          </ButtonLink>
        </MotionReveal>

        {/* Four Equal-Weight Editorial Pillars */}
        <MotionReveal delay={0.06}>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {HOME_WORKING_STANDARDS_CONTENT.blocks.map((block) => (
              <article
                key={block.index}
                className="flex flex-col justify-between gap-5 border-t border-white/25 pt-6"
              >
                <span className="font-mono text-xs font-medium tracking-[0.12em] text-[var(--signature-cream)]">
                  {block.index}
                </span>
                <div className="space-y-2.5">
                  <h3 className="text-heading-card font-medium text-white">{block.title}</h3>
                  <p className="text-[0.9375rem] leading-[1.6] text-white/90">
                    {block.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </MotionReveal>
      </Container>
    </SectionBand>
  );
}
