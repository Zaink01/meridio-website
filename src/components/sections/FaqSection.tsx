import { AccordionList } from '@/components/ui/Accordion';
import { Container } from '@/components/ui/Container';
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
      surface="light"
      spacing="default"
      hairlineTop
      hairlineBottom
      aria-labelledby="faq-heading"
    >
      <Container className="max-w-4xl space-y-10 lg:space-y-14">
        <MotionReveal>
          <h2
            id="faq-heading"
            className="text-center text-3xl leading-[1.12] font-medium tracking-[-0.04em] text-[var(--text-on-light)] sm:text-5xl"
          >
            {HOME_FAQ_CONTENT.headingFull}
          </h2>
        </MotionReveal>
        <AccordionList items={HOME_FAQ_CONTENT.items} tone="on-light" type="single" />
      </Container>
    </SectionBand>
  );
}
