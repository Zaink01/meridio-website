import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionBand } from '@/components/ui/SectionBand';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'How Meridio scopes its retainer, what support can be included, and how we agree a fee around your work.',
};

const startingPoints = [
  {
    id: 'launch',
    name: 'Launch',
    question: 'Working on your first collection?',
    description:
      'You may be starting with references, a few designs or a clear idea of the customer. We help turn that starting point into a workable brief and a path through development.',
    example: 'A first range needs direction, technical detail, samples and a plan for making it.',
  },
  {
    id: 'grow',
    name: 'Grow',
    question: 'Already moving, but running out of hands?',
    description:
      'Your brand and creative direction are yours. We look at what your team has in place, where work is getting stuck and where extra specialist support would help.',
    example: 'An existing team needs help with development, fittings or supplier follow-up.',
  },
  {
    id: 'scale',
    name: 'Scale',
    question: 'Juggling more than one moving timeline?',
    description:
      'When ranges, suppliers and approvals overlap, keeping everyone aligned becomes work of its own. We help coordinate the details across what is in motion.',
    example:
      'Several ranges need clear ownership, development records and production follow-through.',
  },
] as const;

const capabilities = [
  {
    name: 'Read the market',
    description: 'Customer, competitor and trend research to inform the choices ahead.',
  },
  {
    name: 'Shape the range',
    description: 'Collection strategy, designs, colours and materials around your brand.',
  },
  {
    name: 'Develop the details',
    description: 'Tech packs, patterns, samples, fittings and revisions.',
  },
  {
    name: 'Find the right fit',
    description: 'Fabric, trim and factory options, quotes and costing conversations.',
  },
  {
    name: 'Keep production moving',
    description: 'Supplier follow-up, quality checks and coordination through dispatch.',
  },
] as const;

const scopeFactors = [
  {
    title: 'What is in motion',
    description:
      'The number of styles or ranges, their stage of development and how complex they are.',
  },
  {
    title: 'Which hands you need',
    description:
      'The research, creative, technical, sourcing and production work we agree to take on.',
  },
  {
    title: 'How the work needs to run',
    description: 'Timelines, priorities, coordination and the way our team will work with yours.',
  },
] as const;

const questions = [
  {
    question: 'Are Launch, Grow and Scale different levels of service?',
    answer:
      'No. They describe where you are, not a ladder of benefits. Market intelligence, design, development, sourcing and production support can be part of the work at any stage. We agree the mix around your brief.',
  },
  {
    question: 'Why a retainer?',
    answer:
      'Collection work rarely moves in a perfectly straight line. A retainer gives us an agreed scope and ongoing working relationship as decisions, samples and suppliers move forward. We define what that relationship covers before work begins.',
  },
  {
    question: 'Is there a fixed price or package?',
    answer:
      'We do not publish one-size-fits-all prices. Once we understand the work, we put together a proposal with the scope and fee so you can decide with the details in front of you.',
  },
  {
    question: 'What about sample, factory or shipping costs?',
    answer:
      'Those costs depend on the choices made for your collection. Your proposal should make clear which costs are part of Meridio’s fee and which need a separate quote or approval.',
  },
  {
    question: 'What if the brief changes?',
    answer:
      'We talk through the change, what it means for the work and whether the agreed scope or fee needs to change before moving ahead.',
  },
] as const;

export default function PricingPage() {
  return (
    <>
      <SectionBand surface="light" spacing="default" hairlineBottom>
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(18rem,0.75fr)] lg:items-end">
          <div className="space-y-6">
            <Eyebrow>PRICING & SCOPE</Eyebrow>
            <h1 className="text-display-hero max-w-[18ch] text-[var(--text-on-light)]">
              Pricing starts with the work. Not a package ladder.
            </h1>
            <p className="text-body-lead max-w-[58ch] text-[var(--text-body)]">
              We work on a retainer shaped around what your brand needs. Launch, Grow and Scale are
              starting points, not levels that unlock different services. The work, the people
              involved and the fee are agreed around your brief.
            </p>
            <ButtonLink href="/contact" variant="primary" size="lg">
              Tell us what’s in motion <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </ButtonLink>
          </div>
          <div className="rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-sand)] p-7 sm:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-on-light-muted)]">
              THE SHORT VERSION
            </p>
            <p className="mt-5 text-xl leading-snug text-[var(--text-on-light)]">
              No good-better-best tiers. No guessing what you’re allowed to ask for. We start with
              the work and build the right support around it.
            </p>
          </div>
        </Container>
      </SectionBand>

      <SectionBand surface="light" spacing="default" hairlineBottom>
        <Container className="space-y-10">
          <div className="max-w-3xl space-y-4">
            <Eyebrow>START WHERE YOU ARE</Eyebrow>
            <h2 className="text-display-section text-[var(--text-on-light)]">
              Which situation sounds like yours?
            </h2>
            <p className="text-body-lead text-[var(--text-body)]">
              You don’t have to fit neatly into one box. These are useful ways to start a
              conversation, not fixed bundles of work.
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {startingPoints.map((point) => (
              <article
                id={point.id}
                key={point.id}
                className="scroll-mt-28 rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-elevated)] p-6 sm:p-8"
              >
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-on-light-muted)]">
                  {point.name}
                </p>
                <h3 className="mt-5 text-2xl font-medium text-[var(--text-on-light)]">
                  {point.question}
                </h3>
                <p className="mt-4 leading-relaxed text-[var(--text-body)]">{point.description}</p>
                <p className="mt-6 border-t border-[var(--border-light)] pt-5 text-sm leading-relaxed text-[var(--text-on-light-muted)]">
                  For example: {point.example}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </SectionBand>

      <SectionBand surface="sand" spacing="default" hairlineBottom>
        <Container className="space-y-10">
          <div className="max-w-3xl space-y-4">
            <Eyebrow>WHAT WE CAN BRING IN</Eyebrow>
            <h2 className="text-display-section text-[var(--text-on-light)]">
              The services don’t belong to a stage.
            </h2>
            <p className="text-body-lead text-[var(--text-body)]">
              Any of these capabilities can be part of your scope. We decide what is useful for your
              collection and who is responsible for what.
            </p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--border-light)] md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((capability) => (
              <div key={capability.name} className="bg-white p-6 sm:p-8">
                <h3 className="text-lg font-medium text-[var(--text-on-light)]">
                  {capability.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)]">
                  {capability.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </SectionBand>

      <SectionBand surface="light" spacing="default" hairlineBottom>
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="space-y-4">
            <Eyebrow>HOW THE FEE TAKES SHAPE</Eyebrow>
            <h2 className="text-display-section text-[var(--text-on-light)]">
              We scope the work before we quote it.
            </h2>
            <p className="text-body-lead text-[var(--text-body)]">
              A useful quote starts with a real conversation, not a guess from a pricing table.
              These are the things we need to understand.
            </p>
          </div>
          <ol className="divide-y divide-[var(--border-light)] border-t border-[var(--border-light)]">
            {scopeFactors.map((factor, index) => (
              <li key={factor.title} className="grid grid-cols-[2.5rem_1fr] gap-4 py-6">
                <span className="font-mono text-sm text-[var(--text-on-light-muted)]">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-medium text-[var(--text-on-light)]">
                    {factor.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
                    {factor.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </SectionBand>

      <SectionBand surface="sand" spacing="default" hairlineBottom>
        <Container className="space-y-10">
          <div className="max-w-3xl space-y-4">
            <Eyebrow>FROM HELLO TO A PROPOSAL</Eyebrow>
            <h2 className="text-display-section text-[var(--text-on-light)]">
              Here’s how we work out what fits.
            </h2>
          </div>
          <ol className="grid gap-5 md:grid-cols-3">
            {[
              {
                title: 'Tell us what you’re making',
                detail:
                  'An idea, an existing range or several collections in motion. Start wherever you are.',
              },
              {
                title: 'Talk through the work',
                detail:
                  'We look at what is already in place, what is getting stuck and which skills would help.',
              },
              {
                title: 'Review a clear scope',
                detail:
                  'The proposal sets out the work, responsibilities, fee and any costs that need a separate decision.',
              },
            ].map((step, index) => (
              <li
                key={step.title}
                className="rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-white p-6 sm:p-8"
              >
                <span className="font-mono text-sm text-[var(--text-on-light-muted)]">
                  0{index + 1}
                </span>
                <h3 className="mt-5 text-lg font-medium text-[var(--text-on-light)]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)]">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </SectionBand>

      <SectionBand surface="light" spacing="default">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="space-y-4">
            <Eyebrow>GOOD QUESTIONS</Eyebrow>
            <h2 className="text-display-section text-[var(--text-on-light)]">
              The things you should know before saying yes.
            </h2>
          </div>
          <dl className="divide-y divide-[var(--border-light)] border-t border-[var(--border-light)]">
            {questions.map((item) => (
              <div key={item.question} className="py-6">
                <dt className="text-lg font-medium text-[var(--text-on-light)]">{item.question}</dt>
                <dd className="mt-3 text-sm leading-relaxed text-[var(--text-body)]">
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </SectionBand>

      <SectionBand surface="forest" spacing="compact">
        <Container className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-3">
            <Eyebrow tone="on-dark">NEXT STEP</Eyebrow>
            <h2 className="text-display-section text-white">Tell us what’s on your plate.</h2>
            <p className="text-body-lead text-white/85">
              A first idea, work already underway or more collections than you can comfortably
              track—we’ll start by understanding what you need.
            </p>
          </div>
          <ButtonLink href="/contact" variant="secondary-dark" size="lg">
            Start the conversation <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </ButtonLink>
        </Container>
      </SectionBand>
    </>
  );
}
