'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import {
  HERO_VERTICAL_COLUMNS,
  type HeroCardAspect,
  type HeroVerticalCard,
} from '@/content/hero-vertical-cards';

const ASPECT_CLASS_MAP: Record<HeroCardAspect, string> = {
  portrait: 'aspect-[3/4]',
  tall: 'aspect-[4/5]',
  square: 'aspect-square',
  landscape: 'aspect-[4/3]',
};

interface VerticalCardTileProps {
  card: HeroVerticalCard;
  priority?: boolean;
}

function VerticalCardTile({ card, priority = false }: VerticalCardTileProps) {
  const isSvg = card.src.endsWith('.svg');

  return (
    <figure className="group overflow-hidden rounded-2xl border border-[var(--border-light)] bg-[var(--surface-elevated)] shadow-[0_10px_28px_-18px_rgba(22,20,19,0.22)]">
      <div
        className={`relative w-full overflow-hidden bg-[var(--surface-sand)] ${ASPECT_CLASS_MAP[card.aspect]}`}
      >
        <Image
          src={card.src}
          alt={card.alt}
          fill
          loading="eager"
          priority={priority}
          unoptimized={isSvg}
          sizes="(max-width: 639px) 46vw, (max-width: 1023px) 30vw, 18vw"
          className={`object-cover ${card.objectPosition ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
        />
      </div>
      <figcaption className="flex items-center justify-between gap-2 border-t border-[var(--border-light)]/70 bg-[var(--surface-elevated)] px-3 py-2">
        <span className="truncate text-[0.75rem] font-medium text-[var(--text-on-light)]">
          {card.caption}
        </span>
        <span className="shrink-0 font-mono text-[0.625rem] uppercase tracking-[0.08em] text-[var(--text-on-light-muted)]">
          {card.stageTag}
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * 3-column vertical opposing-direction (Up / Down / Up) moving studio-concept wall.
 *
 * - Pure CSS GPU-accelerated vertical motion (`meridio-hero-col-up` / `meridio-hero-col-down`).
 * - Top & bottom soft Atelier Ecru fades integrate cards seamlessly into the light hero surface.
 * - Hover/focus pauses all columns; explicit Pause/Resume toggle + `prefers-reduced-motion` fallback.
 */
export function HeroVerticalMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="relative">
      <div
        role="region"
        aria-label="Moving collection development showcase"
        data-paused={paused ? 'true' : 'false'}
        className="meridio-hero-vertical-marquee relative h-[23rem] overflow-hidden rounded-[var(--radius-panel)] sm:h-[31rem] lg:h-[39rem]"
      >
        {/* Soft Atelier Ecru top and bottom gradient fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-[var(--surface-light)] via-[var(--surface-light)]/75 to-transparent sm:h-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[var(--surface-light)] via-[var(--surface-light)]/75 to-transparent sm:h-20"
        />

        {/* 3 vertical opposing columns on sm+ (Up / Down / Up); 2 crisp columns on mobile */}
        <div className="grid h-full grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5">
          {HERO_VERTICAL_COLUMNS.map((column, colIndex) => {
            const directionClass =
              column.direction === 'up' ? 'meridio-hero-col-up' : 'meridio-hero-col-down';
            const speedClass = `meridio-hero-col-${column.durationClass}`;
            const hideOnTinyMobile = colIndex === 2 ? 'hidden sm:block' : '';

            return (
              <div
                key={column.id}
                data-direction={column.direction}
                className={`relative h-full overflow-hidden ${hideOnTinyMobile}`}
              >
                <div
                  className={`meridio-hero-col-track ${directionClass} ${speedClass} flex flex-col`}
                >
                  {/* Primary accessible stack */}
                  <div className="flex shrink-0 flex-col gap-3 pb-3 sm:gap-3.5 sm:pb-3.5">
                    {column.cards.map((card, cardIndex) => (
                      <VerticalCardTile
                        key={card.id}
                        card={card}
                        priority={cardIndex === 0 && !card.src.endsWith('.svg')}
                      />
                    ))}
                  </div>

                  {/* Seamless loop clone (hidden from screen readers and reduced-motion users) */}
                  <div
                    aria-hidden="true"
                    className="flex shrink-0 flex-col gap-3 pb-3 sm:gap-3.5 sm:pb-3.5 motion-reduce:hidden"
                  >
                    {column.cards.map((card) => (
                      <VerticalCardTile key={`clone-${card.id}`} card={card} />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Subtle motion toggle below the card wall (WCAG 2.2.2 Pause/Stop/Hide) */}
      <div className="mt-3 flex items-center justify-end">
        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-pressed={paused}
          aria-label={paused ? 'Resume hero card movement' : 'Pause hero card movement'}
          className="inline-flex min-h-[2rem] items-center gap-1.5 rounded-full border border-[var(--border-light)] bg-[var(--surface-elevated)] px-3 py-1 font-mono text-[0.6875rem] text-[var(--text-on-light-muted)] transition-colors hover:border-[var(--text-on-light)] hover:text-[var(--text-on-light)] motion-reduce:hidden"
        >
          {paused ? (
            <>
              <Play aria-hidden="true" className="h-3 w-3" />
              <span>Resume motion</span>
            </>
          ) : (
            <>
              <Pause aria-hidden="true" className="h-3 w-3" />
              <span>Pause motion</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
