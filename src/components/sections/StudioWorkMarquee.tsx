'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import {
  STUDIO_WORK_MARQUEE_ROWS,
  type MarqueeCardWidth,
  type ResolvedMarqueeCard,
} from '@/content/studio-work-marquee';
import { cn } from '@/lib/cn';

const CARD_WIDTH_CLASSES: Record<MarqueeCardWidth, string> = {
  narrow: 'w-[12.5rem] sm:w-[14.5rem] lg:w-[16.5rem]',
  standard: 'w-[15rem] sm:w-[18rem] lg:w-[21rem]',
  wide: 'w-[17.5rem] sm:w-[21.5rem] lg:w-[26rem]',
};

function MarqueeCard({
  card,
  decorativeDuplicate = false,
}: {
  card: ResolvedMarqueeCard;
  decorativeDuplicate?: boolean;
}) {
  return (
    <figure
      className={cn(
        'group relative h-[13.5rem] shrink-0 overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-dark)] bg-[var(--surface-dark-elevated)] sm:h-[16.5rem] lg:h-[19.5rem]',
        CARD_WIDTH_CLASSES[card.width]
      )}
    >
      <Image
        src={card.asset.src}
        alt={decorativeDuplicate ? '' : card.asset.alt}
        fill
        loading="eager"
        sizes="(max-width: 639px) 260px, (max-width: 1023px) 340px, 420px"
        style={{ objectPosition: card.objectPosition ?? 'center center' }}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />

      {/* Subtle editorial gradient scrim for crisp WCAG AA label contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#161413]/90 via-[#161413]/45 to-transparent"
      />

      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5 sm:p-4">
        <div className="min-w-0">
          <p className="truncate font-serif text-[1.0625rem] leading-tight text-[var(--text-on-dark)] sm:text-lg">
            {card.category}
          </p>
          <p className="mt-0.5 truncate font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-[var(--text-on-dark-muted)]">
            {card.detailLabel}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

interface MarqueeRowProps {
  cards: readonly ResolvedMarqueeCard[];
  direction: 'rtl' | 'ltr';
  rowLabel: string;
}

function MarqueeRow({ cards, direction, rowLabel }: MarqueeRowProps) {
  const trackClass =
    direction === 'rtl' ? 'meridio-portfolio-track-rtl' : 'meridio-portfolio-track-ltr';

  return (
    <div
      role="group"
      aria-label={rowLabel}
      data-marquee-direction={direction}
      className="relative w-full overflow-hidden motion-reduce:overflow-x-auto"
    >
      <div className={cn('meridio-portfolio-track flex w-max', trackClass)}>
        {/* Primary Track Set */}
        <div className="flex shrink-0 items-stretch gap-3.5 pr-3.5 sm:gap-4 sm:pr-4">
          {cards.map((card) => (
            <MarqueeCard key={card.cardId} card={card} />
          ))}
        </div>

        {/* Seamless Loop Duplicate Set — Hidden from assistive tech & reduced-motion users */}
        <div
          aria-hidden="true"
          className="flex shrink-0 items-stretch gap-3.5 pr-3.5 sm:gap-4 sm:pr-4 motion-reduce:hidden"
        >
          {cards.map((card) => (
            <MarqueeCard key={`dup-${card.cardId}`} card={card} decorativeDuplicate />
          ))}
        </div>
      </div>
    </div>
  );
}

export function StudioWorkMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      data-testid="studio-work-marquee"
      data-paused={paused ? 'true' : 'false'}
      className="meridio-portfolio-marquee space-y-5"
    >
      {/* Accessible Motion Control Row */}
      <Container className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[0.75rem] uppercase tracking-[0.12em] text-[var(--text-on-dark-muted)]">
          Selected studio concept frames · Hover or focus to pause
        </p>

        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-pressed={paused}
          aria-label={
            paused ? 'Resume studio work portfolio marquee' : 'Pause studio work portfolio marquee'
          }
          className="inline-flex min-h-[2.5rem] cursor-pointer items-center gap-2 rounded-full border border-[var(--border-dark)] bg-[var(--surface-dark-elevated)] px-4 py-1.5 text-xs font-medium text-[var(--text-on-dark)] transition-colors hover:border-[var(--text-on-dark-muted)] motion-reduce:hidden"
        >
          {paused ? (
            <>
              <Play aria-hidden="true" strokeWidth={1.5} className="h-3.5 w-3.5" />
              <span>Resume motion</span>
            </>
          ) : (
            <>
              <Pause aria-hidden="true" strokeWidth={1.5} className="h-3.5 w-3.5" />
              <span>Pause motion</span>
            </>
          )}
        </button>
      </Container>

      {/* Full-Bleed Two-Row Opposing Portfolio Canvas with Seamless Edge Fades */}
      <div className="relative w-full overflow-hidden">
        {/* Left & Right Immersive Ink Edge Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[var(--surface-dark)] to-transparent sm:w-16 lg:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[var(--surface-dark)] to-transparent sm:w-16 lg:w-28"
        />

        <div className="space-y-3.5 sm:space-y-4">
          <MarqueeRow
            cards={STUDIO_WORK_MARQUEE_ROWS.topRow}
            direction="rtl"
            rowLabel="Studio concepts gallery row one"
          />
          <MarqueeRow
            cards={STUDIO_WORK_MARQUEE_ROWS.bottomRow}
            direction="ltr"
            rowLabel="Studio concepts gallery row two"
          />
        </div>
      </div>
    </div>
  );
}
