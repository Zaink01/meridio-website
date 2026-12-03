'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ReceiptText, Shirt, SwatchBook } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionBand } from '@/components/ui/SectionBand';
import { FluidMeasureTile, measurePalettes } from './FluidMeasureTile';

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
    value: '20+',
    label: 'vetted manufacturing partners globally',
    palette: measurePalettes.partners,
  },
  {
    id: 'sell-through',
    value: '26%',
    label: 'increase in sell-through rate for brands using market intelligence and forecasting',
    palette: measurePalettes.intelligence,
  },
  {
    id: 'fob',
    value: '32%',
    label: 'reduction in FOB',
    palette: measurePalettes.fob,
  },
  {
    id: 'lead-time',
    value: '45%',
    label: 'reduction in production lead time',
    palette: measurePalettes.leadTime,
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
          onPointerMove={(event) => {
            if (reduceMotion || event.pointerType === 'touch') return;
            const bounds = event.currentTarget.getBoundingClientRect();
            event.currentTarget.style.setProperty('--glass-x', `${event.clientX - bounds.left}px`);
            event.currentTarget.style.setProperty('--glass-y', `${event.clientY - bounds.top}px`);
          }}
          whileHover={reduceMotion ? undefined : { y: -4, scale: 1.045 }}
          whileTap={reduceMotion ? undefined : { scale: 0.975 }}
          transition={
            reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 330, damping: 23 }
          }
          className={`meridio-glass-pill inline-flex cursor-pointer items-center gap-2 rounded-full py-1 pr-4 pl-1 align-baseline text-[0.73em] font-medium leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-on-light)] sm:gap-3 sm:pr-5 ${active ? 'meridio-glass-pill-active' : ''}`}
        >
          <span
            className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full shadow-[inset_0_1px_2px_rgba(255,255,255,0.8),0_1px_3px_rgba(29,42,59,0.08)] sm:h-12 sm:w-12 ${decision.iconSurface}`}
          >
            <Icon aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.7} />
          </span>
          <span className="relative z-10">{decision.word}</span>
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

        <div className="grid overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-elevated)] sm:grid-cols-2 xl:grid-cols-4">
          {measures.map((measure) => {
            const active = activeMeasure === measure.id;
            return (
              <FluidMeasureTile
                key={measure.id}
                value={measure.value}
                label={measure.label}
                palette={measure.palette}
                active={active}
                onEnter={() => setHoveredMeasure(measure.id)}
                onLeave={() => setHoveredMeasure(null)}
                onToggle={() =>
                  setSelectedMeasure(selectedMeasure === measure.id ? null : measure.id)
                }
              />
            );
          })}
        </div>
      </Container>
    </SectionBand>
  );
}
