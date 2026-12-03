'use client';

import { useState } from 'react';
import { ArrowUpRight, ReceiptText, Shirt, SwatchBook } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionBand } from '@/components/ui/SectionBand';

const designDecisions = [
  {
    id: 'source',
    word: 'source',
    icon: SwatchBook,
    iconSurface: 'bg-[#e2ede5] text-[#28563e]',
    note: 'The right fabric has to be available, suitable and ready when your range needs it.',
  },
  {
    id: 'cost',
    word: 'cost',
    icon: ReceiptText,
    iconSurface: 'bg-[#f7e7d7] text-[#9a4a22]',
    note: 'Every fabric, finish and construction choice needs to work at your target price.',
  },
  {
    id: 'make',
    word: 'make',
    icon: Shirt,
    iconSurface: 'bg-[#e4e8f4] text-[#355685]',
    note: 'Clear specifications, thoughtful sampling and production follow-up make the idea real.',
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
  const [hoveredWord, setHoveredWord] = useState<string | null>(null);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [hoveredMeasure, setHoveredMeasure] = useState<string | null>(null);
  const [selectedMeasure, setSelectedMeasure] = useState<string | null>(null);
  const activeWord = hoveredWord ?? selectedWord;
  const activeMeasure = hoveredMeasure ?? selectedMeasure;

  function wordButton(id: (typeof designDecisions)[number]['id']) {
    const decision = designDecisions.find((item) => item.id === id)!;
    const active = activeWord === id;
    const Icon = decision.icon;

    return (
      <span className="inline-block align-baseline" key={id}>
        <button
          type="button"
          aria-label={`${decision.word}: ${decision.note}`}
          aria-pressed={active}
          onMouseEnter={() => setHoveredWord(id)}
          onMouseLeave={() => setHoveredWord(null)}
          onFocus={() => setHoveredWord(id)}
          onBlur={() => setHoveredWord(null)}
          onClick={() => setSelectedWord(id)}
          className="mx-1 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-light)] bg-[var(--surface-elevated)] py-1 pr-4 pl-1 align-baseline text-[0.73em] font-medium leading-none transition-colors duration-200 hover:border-[var(--border-strong)] hover:bg-[var(--surface-sand)] focus-visible:border-[var(--border-strong)] sm:mx-2 sm:gap-3 sm:pr-5"
        >
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full sm:h-12 sm:w-12 ${decision.iconSurface}`}
          >
            <Icon aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.7} />
          </span>
          {decision.word}
          <ArrowUpRight aria-hidden="true" className="hidden h-4 w-4 shrink-0 sm:block" />
        </button>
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
        <div className="mx-auto max-w-[75rem] space-y-5 text-center">
          <Eyebrow>BEYOND THE SKETCH</Eyebrow>
          <h2
            id="design-in-practice-heading"
            className="text-[clamp(2rem,4.7vw,4.75rem)] leading-[1.22] font-medium tracking-[-0.035em] text-[var(--text-on-light)]"
          >
            The right design is only right if you can {wordButton('source')} it,{' '}
            {wordButton('cost')} it and {wordButton('make')} it well.
          </h2>
          <div className="flex min-h-20 items-start justify-center" aria-live="polite">
            {activeWord && (
              <p className="max-w-md rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-white px-5 py-3 text-sm leading-relaxed text-[var(--text-body)] shadow-lg">
                {designDecisions.find((item) => item.id === activeWord)?.note}
              </p>
            )}
          </div>
          <p className="text-sm text-[var(--text-on-light-muted)]">
            Hover, tap or focus the words and measures to look closer.
          </p>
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
