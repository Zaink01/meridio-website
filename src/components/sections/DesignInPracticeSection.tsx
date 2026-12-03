'use client';

import { useState } from 'react';
import { ArrowUpRight, ReceiptText, Shirt, SwatchBook } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionBand } from '@/components/ui/SectionBand';

const designDecisions = [
  {
    id: 'source',
    word: 'source',
    icon: SwatchBook,
    iconSurface: 'bg-[#e2ede5] text-[#28563e]',
  },
  {
    id: 'cost',
    word: 'cost',
    icon: ReceiptText,
    iconSurface: 'bg-[#f7e7d7] text-[#9a4a22]',
  },
  {
    id: 'make',
    word: 'make',
    icon: Shirt,
    iconSurface: 'bg-[#e4e8f4] text-[#355685]',
  },
] as const;

const measures = [
  {
    id: 'partners',
    name: 'Manufacturing network',
    prompt: 'People who can make it.',
    value: '20+',
    label: 'vetted manufacturing partners globally',
    context: 'The right partner depends on the product, capacity, minimums and timeline.',
  },
  {
    id: 'sell-through',
    name: 'Market intelligence',
    prompt: 'Decisions backed by data.',
    value: '26%',
    label: 'increase in sell-through rate for brands using market intelligence and forecasting',
    context: 'A sharper read on the customer informs which styles make the range.',
  },
  {
    id: 'fob',
    name: 'FOB',
    prompt: 'Costing that adds up.',
    value: '32%',
    label: 'reduction in FOB',
    context: 'Costing choices are reviewed alongside materials, construction and supplier quotes.',
  },
  {
    id: 'lead-time',
    name: 'Production lead time',
    prompt: 'Keep things moving.',
    value: '45%',
    label: 'reduction in production lead time',
    context: 'Clear handovers and close follow-up help keep the production calendar moving.',
  },
] as const;

export function DesignInPracticeSection() {
  const [hoveredMeasure, setHoveredMeasure] = useState<string | null>(null);
  const [selectedMeasure, setSelectedMeasure] = useState<string | null>(null);
  const activeMeasure = hoveredMeasure ?? selectedMeasure;

  function wordPill(id: (typeof designDecisions)[number]['id']) {
    const decision = designDecisions.find((item) => item.id === id)!;
    const Icon = decision.icon;

    return (
      <span className="mx-1 inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-[var(--surface-elevated)] py-1 pr-4 pl-1 align-baseline text-[0.73em] font-medium leading-none sm:mx-2 sm:gap-3 sm:pr-5">
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full sm:h-12 sm:w-12 ${decision.iconSurface}`}
        >
          <Icon aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.7} />
        </span>
        {decision.word}
      </span>
    );
  }

  return (
    <SectionBand
      id="design-in-practice"
      surface="light"
      spacing="default"
      hairlineBottom
      aria-labelledby="design-in-practice-heading"
      className="overflow-x-clip"
    >
      <Container className="space-y-12 lg:space-y-16">
        <div className="mx-auto max-w-[75rem] text-center">
          <h2
            id="design-in-practice-heading"
            className="text-[clamp(2rem,4.7vw,4.75rem)] leading-[1.22] font-medium tracking-[-0.035em] text-[var(--text-on-light)]"
          >
            The right design is only right if you can {wordPill('source')} it, {wordPill('cost')} it
            and {wordPill('make')} it well.
          </h2>
        </div>

        <div className="grid overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-elevated)] sm:grid-cols-2 lg:grid-cols-4">
          {measures.map((measure) => {
            const active = activeMeasure === measure.id;
            return (
              <button
                key={measure.id}
                type="button"
                aria-label={`${measure.value} ${measure.label}. ${measure.context}`}
                aria-pressed={active}
                onMouseEnter={() => setHoveredMeasure(measure.id)}
                onMouseLeave={() => setHoveredMeasure(null)}
                onFocus={() => setHoveredMeasure(measure.id)}
                onBlur={() => setHoveredMeasure(null)}
                onClick={() => setSelectedMeasure(measure.id)}
                className="min-h-44 cursor-pointer border-b border-[var(--border-light)] p-6 text-left transition-colors duration-200 last:border-b-0 hover:bg-[var(--surface-sand)] focus-visible:bg-[var(--surface-sand)] sm:border-r sm:even:border-r-0 lg:border-b-0 lg:even:border-r lg:last:border-r-0"
              >
                <span className="block font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[var(--text-on-light-muted)]">
                  {measure.name}
                </span>
                {active ? (
                  <span className="block">
                    <span className="mt-3 block text-[clamp(2.5rem,3.5vw,3.5rem)] leading-none font-medium tracking-[-0.04em] text-[var(--text-on-light)]">
                      {measure.value}
                    </span>
                    <span className="mt-2 block text-sm leading-snug text-[var(--text-body)]">
                      {measure.label}
                    </span>
                  </span>
                ) : (
                  <span className="mt-8 flex items-center justify-between gap-3 text-lg font-medium text-[var(--text-on-light)]">
                    <span>{measure.prompt}</span>
                    <ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </Container>
    </SectionBand>
  );
}
