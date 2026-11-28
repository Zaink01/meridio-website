import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import HowItWorks, { type Step } from '@/components/ui/how-it-works';
import { MotionReveal } from '@/components/ui/MotionPrimitives';
import { SectionBand } from '@/components/ui/SectionBand';
import { HOME_HOW_IT_WORKS_CONTENT } from '@/content/home';

export const DESIGN_TO_DELIVERY_STAGES: readonly Step[] = [
  {
    title: 'Design Kick-Off',
    stageLabel: 'Kick-Off',
    description:
      'Meet with our fashion design experts to align on design and sourcing direction. We work through silhouettes together and source fabrics and trims for you to touch and feel.',
    colorTheme: 'coral',
  },
  {
    title: 'Design Approvals',
    stageLabel: 'Approvals',
    description:
      'After working through design iterations, you approve the range and select the final fabrics. Together we match the right supply chain to your collection and growth plan.',
    colorTheme: 'blue',
  },
  {
    title: 'Tech Pack Creation',
    stageLabel: 'Tech Pack',
    description:
      'We build and send factory-ready tech packs to trusted manufacturing partners, guiding you smoothly through technical review and pre-sampling approvals.',
    colorTheme: 'forest',
  },
  {
    title: 'Sample Review',
    stageLabel: 'Fit Review',
    description:
      'Test, wash, wear and fit your samples until every detail is right. Our designers guide revisions so your production sample matches what you envisioned.',
    colorTheme: 'coral',
  },
  {
    title: 'Production Starts',
    stageLabel: 'Production',
    description:
      'Once your sealed sample is approved, production begins. Our team monitors timelines, enforces quality checks and raises issues while there is still time to act.',
    colorTheme: 'blue',
  },
  {
    title: 'Production Ships',
    stageLabel: 'Dispatch',
    description:
      'We coordinate final checks and shipping of your finished pieces to your destination—pre-packed and ready to launch.',
    colorTheme: 'forest',
  },
];

export function HowItWorksSection() {
  return (
    <SectionBand
      id="how-it-works"
      surface="light"
      spacing="default"
      aria-labelledby="how-it-works-heading"
    >
      <Container className="space-y-12 lg:space-y-14">
        {/* Intro Header */}
        <MotionReveal className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-7">
            <Eyebrow>{HOME_HOW_IT_WORKS_CONTENT.eyebrow}</Eyebrow>
            <h2
              id="how-it-works-heading"
              className="text-display-section font-normal text-[var(--text-on-light)]"
            >
              {HOME_HOW_IT_WORKS_CONTENT.headingStem}{' '}
              <span className="font-editorial-italic">
                {HOME_HOW_IT_WORKS_CONTENT.headingEmphasis}
              </span>
            </h2>
            <p className="text-body-lead max-w-[52ch] text-[var(--text-body)]">
              {HOME_HOW_IT_WORKS_CONTENT.body}
            </p>
          </div>
          <p className="font-mono text-xs leading-relaxed text-[var(--text-on-light-muted)] lg:col-span-5 lg:text-right">
            {HOME_HOW_IT_WORKS_CONTENT.entryNote}
          </p>
        </MotionReveal>

        {/* Pinned 6-Stage Design-to-Delivery Path */}
        <HowItWorks features={DESIGN_TO_DELIVERY_STAGES} />

        {/* Section Closing CTA */}
        <MotionReveal delay={0.08}>
          <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--border-light)] pt-8 sm:flex-row sm:items-center">
            <p className="text-sm text-[var(--text-on-light-muted)]">
              Already have sketches, tech packs or samples? We join at the stage you need.
            </p>
            <ButtonLink
              href={HOME_HOW_IT_WORKS_CONTENT.cta.href}
              variant="primary"
              size="lg"
              className="shrink-0"
            >
              {HOME_HOW_IT_WORKS_CONTENT.cta.label}
            </ButtonLink>
          </div>
        </MotionReveal>
      </Container>
    </SectionBand>
  );
}
