import { AccordionList } from '@/components/ui/Accordion';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MotionReveal } from '@/components/ui/MotionPrimitives';
import { SectionBand } from '@/components/ui/SectionBand';
import { HOME_FAQ_CONTENT } from '@/content/faq';

/**
 * Section 14 — Approved 10-Question FAQ.
 *
 * Uses accessible Radix Accordions with crisp hairlines, keyboard support,
 * and verbatim approved questions and answers from the Meridio brief.
 */
export function FaqSection() {
  return (
    <SectionBand
      id="faq"
      surface="sand"
      spacing="default"
      hairlineTop
      hairlineBottom
      aria-labelledby="faq-heading"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Editorial Heading */}
          <MotionReveal className="space-y-4 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <Eyebrow>{HOME_FAQ_CONTENT.eyebrow}</Eyebrow>
            <h2
              id="faq-heading"
              className="text-display-section font-medium text-[var(--text-on-light)]"
            >
              {HOME_FAQ_CONTENT.headingStem}{' '}
              <span className="font-editorial-italic">{HOME_FAQ_CONTENT.headingEmphasis}</span>
            </h2>
            <p className="max-w-[34ch] text-[0.9375rem] leading-relaxed text-[var(--text-on-light-muted)]">
              Straight answers on how we fit in, ownership, sustainability evidence, sampling and
              how scoping works.
            </p>
          </MotionReveal>

          {/* Right 10-Item Accessible Accordion */}
          <div className="lg:col-span-8">
            <AccordionList items={HOME_FAQ_CONTENT.items} tone="on-light" type="single" />
          </div>
        </div>
      </Container>
    </SectionBand>
  );
}
