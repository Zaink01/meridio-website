'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ReceiptText, Shirt, SwatchBook } from 'lucide-react';
import { Container } from '@/components/ui/Container';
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
  const reduceMotion = useReducedMotion();
  const [hoveredWord, setHoveredWord] = useState<string | null>(null);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [hoveredMeasure, setHoveredMeasure] = useState<string | null>(null);
  const [selectedMeasure, setSelectedMeasure] = useState<string | null>(null);
  const activeWord = hoveredWord ?? selectedWord;
  const activeMeasure = hoveredMeasure ?? selectedMeasure;
  const transition = { duration: reduceMotion ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] as const };

  function wordPill(id: (typeof designDecisions)[number]['id']) {
    const decision = designDecisions.find((item) => item.id === id)!;
    const Icon = decision.icon;
    const active = activeWord === id;
    return (
      <span className="relative mx-1 inline-block align-baseline sm:mx-2">
        <motion.button
          type="button"
          aria-label={decision.word}
          aria-describedby={active ? 'design-decision-tip' : undefined}
          aria-expanded={active}
          onMouseEnter={() => setHoveredWord(id)}
          onMouseLeave={() => setHoveredWord(null)}
          onFocus={() => setHoveredWord(id)}
          onBlur={() => setHoveredWord(null)}
          onClick={() => setSelectedWord(selectedWord === id ? null : id)}
          whileHover={reduceMotion ? undefined : { y: -3, scale: 1.035 }}
          whileTap={reduceMotion ? undefined : { scale: 0.97 }}
          transition={transition}
          className={`inline-flex cursor-pointer items-center gap-2 rounded-full border bg-[var(--surface-elevated)] py-1 pr-4 pl-1 align-baseline text-[0.73em] font-medium leading-none shadow-[0_2px_10px_rgba(16,24,40,0.035)] transition-[border-color,box-shadow,background-color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-on-light)] sm:gap-3 sm:pr-5 ${active ? 'border-[var(--border-strong)] shadow-[0_10px_24px_rgba(16,24,40,0.12)]' : 'border-[var(--border-light)] hover:border-[var(--border-strong)] hover:shadow-[0_10px_24px_rgba(16,24,40,0.1)]'}`}
        >
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full sm:h-12 sm:w-12 ${decision.iconSurface}`}
          >
            <Icon aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.7} />
          </span>
          {decision.word}
          <ArrowUpRight
            aria-hidden="true"
            className={`hidden h-4 w-4 shrink-0 transition-transform duration-300 sm:block ${active ? 'translate-x-0.5 -translate-y-0.5' : ''}`}
          />
        </motion.button>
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
        <div className="relative mx-auto max-w-[80rem] text-center">
          <div className="pointer-events-none absolute inset-x-0 bottom-full z-30 flex justify-center">
            <AnimatePresence mode="wait">
              {activeWord && (
                <motion.p
                  key={activeWord}
                  id="design-decision-tip"
                  role="tooltip"
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 10, scale: reduceMotion ? 1 : 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: reduceMotion ? 0 : -6, scale: reduceMotion ? 1 : 0.98 }}
                  transition={transition}
                  className="max-w-[min(24rem,calc(100vw-3rem))] rounded-2xl border border-[var(--border-light)] bg-white/95 px-5 py-4 text-[0.9rem] leading-snug font-normal tracking-normal text-[var(--text-body)] shadow-[0_18px_45px_rgba(16,24,40,0.16)] backdrop-blur-md"
                >
                  {designDecisions.find((item) => item.id === activeWord)?.note}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
          <h2
            id="design-in-practice-heading"
            className="text-[clamp(2rem,4.7vw,4.75rem)] leading-[1.22] font-semibold tracking-[-0.045em] text-[var(--text-on-light)]"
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
                className="group relative min-h-44 cursor-pointer overflow-hidden border-b border-[var(--border-light)] p-6 text-left transition-colors duration-300 last:border-b-0 hover:bg-[var(--surface-sand)] focus-visible:bg-[var(--surface-sand)] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[var(--text-on-light)] sm:border-r sm:even:border-r-0 lg:border-b-0 lg:even:border-r lg:last:border-r-0"
              >
                <span className="block font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[var(--text-on-light-muted)]">
                  {measure.name}
                </span>
                <span className="relative mt-3 block h-27">
                  <motion.span
                    aria-hidden={active}
                    animate={{ opacity: active ? 0 : 1, y: active && !reduceMotion ? -24 : 0 }}
                    transition={transition}
                    className="absolute inset-0 flex items-center justify-between gap-3 text-lg font-medium text-[var(--text-on-light)]"
                  >
                    <span>{measure.prompt}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </motion.span>
                  <motion.span
                    aria-hidden={!active}
                    animate={{ opacity: active ? 1 : 0, y: active || reduceMotion ? 0 : 24 }}
                    transition={transition}
                    className="absolute inset-0 flex flex-col justify-center"
                  >
                    <span className="block text-[clamp(2.5rem,3.5vw,3.5rem)] leading-none font-medium tracking-[-0.04em] text-[var(--text-on-light)]">
                      {measure.value}
                    </span>
                    <span className="mt-2 block text-sm leading-snug text-[var(--text-body)]">
                      {measure.label}
                    </span>
                  </motion.span>
                </span>
              </button>
            );
          })}
        </div>
      </Container>
    </SectionBand>
  );
}
