'use client';

// A portfolio / capability index built as a 3D wheel you turn.
//
// At rest (`turn = 0`) the pieces sit in a ring around a central title, each
// card tangent to the circle. The first notch of scroll, drag, keyboard arrow,
// or index click blows the ring open into a vertical curved drum: the active
// piece lies flat and full-size dead-center while neighbours rotate away into
// perspective above and below.
//
// Driven by a single `turn` ref in a single rAF pass writing transforms direct
// to the DOM, keeping interactions fluid without re-rendering per frame.

import * as React from 'react';
import Image from 'next/image';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface WorksWheelItem {
  /** Capability or project name. Shown beside the front card and in the index. */
  title: string;
  /** Optional concise 1-line subtitle displayed beneath the active drum title. */
  subtitle?: string;
  /** Cover art. Verified local asset src. */
  image: string;
  /** Descriptive alt text for the cover art. */
  alt?: string;
  /** Where the card links to. Omit for a wheel that only browses. */
  href?: string;
}

export interface WorksWheelProps extends Omit<React.ComponentPropsWithoutRef<'div'>, 'children'> {
  items: readonly WorksWheelItem[];
  /** Sits in the middle of the ring. */
  label?: string;
  /** Optional small eyebrow label shown above the ring title. */
  eyebrow?: string;
  /** Label on the card's hover affordance. Omit to drop it. */
  action?: string;
  /** Accessible name for the interactive stage. */
  stageLabel?: string;
}

const CARD_H = 0.36; // front card height, of the stage
const CARD_MAX_W = 0.34; // ... never wider than this much of the stage
const CARD_RATIO = 1.45; // card width / height
const STEP = 40; // degrees between cards on the drum
const DRUM = 2.22; // drum radius, in card heights
const LENS = 2.7; // perspective distance
const RING_R = 0.96; // ring radius (keeps every ring card cleanly inside the stage)
const BOW = 1.82; // horizontal bow arc radius
const TITLE = 0.135; // ring label and front-card title scale
const INDEX = 0.056; // right-hand index scale
const CULL = 1.6;

const WHEEL_UNITS = 560;
const DRAG_UNITS = 360;
const SETTLE = 140;
const EASE = 0.12;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type Stage = { w: number; h: number };

const rad = (deg: number) => (deg * Math.PI) / 180;

const bowAt = (drumDeg: number, bow: number) => -bow * (1 - Math.cos(rad(drumDeg)));

function place(
  ringDeg: number,
  drumDeg: number,
  ringR: number,
  drumR: number,
  bow: number,
  m: number
) {
  return (
    `translateX(${m * bowAt(drumDeg, bow)}px)` +
    ` rotateZ(${(1 - m) * ringDeg}deg) translateY(${-(1 - m) * ringR}px)` +
    ` rotateX(${m * drumDeg}deg) translateZ(${m * drumR}px)`
  );
}

export function WorksWheel({
  items,
  label = 'Capabilities',
  eyebrow,
  action = 'Explore',
  stageLabel,
  className,
  ...props
}: WorksWheelProps) {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const wheelRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<(HTMLElement | null)[]>([]);
  const labelRef = React.useRef<HTMLDivElement>(null);
  const titleRef = React.useRef<HTMLDivElement>(null);

  const turn = React.useRef(0);
  const target = React.useRef(0);
  const [active, setActive] = React.useState(0);
  const [isDrumOpen, setIsDrumOpen] = React.useState(false);
  const [stage, setStage] = React.useState<Stage>({ w: 960, h: 640 });

  const count = items.length;
  const last = Math.max(count - 1, 0);

  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const read = () => setReduced(query.matches);
    read();
    query.addEventListener('change', read);
    return () => query.removeEventListener('change', read);
  }, []);

  React.useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const read = () => {
      if (el.clientWidth > 0 && el.clientHeight > 0) {
        setStage({ w: el.clientWidth, h: el.clientHeight });
      }
    };
    read();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const metrics = React.useMemo(() => {
    const { w, h } = stage;
    const isNarrow = w < 640;
    const maxWFactor = isNarrow ? 0.62 : CARD_MAX_W;
    const cardW = Math.max(110, Math.min(h * CARD_H * CARD_RATIO, w * maxWFactor));
    const cardH = cardW / CARD_RATIO;
    const drumR = cardH * DRUM;
    const ringR = cardH * (isNarrow ? 1.05 : RING_R);
    const ringScale = count
      ? clamp((((2 * Math.PI * ringR) / count) * 0.78) / (cardW || 1), 0.24, 0.72)
      : 1;
    return {
      cardW,
      cardH,
      ringR,
      ringScale,
      drumR,
      bow: cardH * BOW,
      depth: cardH * LENS,
      title: clamp(cardH * TITLE, 22, 42),
      index: clamp(cardH * INDEX, 12, 15),
    };
  }, [stage, count]);

  React.useEffect(() => {
    if (!stage.h) return;
    let frame = 0;
    const { ringR, ringScale, drumR, bow } = metrics;

    const draw = () => {
      frame = requestAnimationFrame(draw);
      const gap = target.current - turn.current;
      if (Math.abs(gap) < 0.0005) turn.current = target.current;
      else turn.current += gap * (reduced ? 1 : EASE);

      const t = turn.current;
      const m = clamp(t, 0, 1);
      const pos = Math.max(0, t - 1);

      if (wheelRef.current) {
        wheelRef.current.style.transform = `translateZ(${-m * drumR}px)`;
      }

      for (let i = 0; i < count; i++) {
        const d = i - pos;
        const drumDeg = d * STEP;
        const card = cardRefs.current[i];
        if (card) {
          card.style.transform = place(d * (360 / count), drumDeg, ringR, drumR, bow, m);
          card.style.opacity = m > 0.5 && Math.abs(d) > CULL ? '0' : '1';
          card.style.zIndex = String(Math.round(100 - Math.abs(d) * 2));
        }
        const face = card?.firstElementChild as HTMLElement | null;
        if (face) face.style.transform = `scale(${lerp(ringScale, 1, m)})`;
      }

      if (labelRef.current) labelRef.current.style.opacity = String(1 - m);
      if (titleRef.current) titleRef.current.style.opacity = String(m);

      const near = clamp(Math.round(pos), 0, last);
      setActive((prev) => (prev === near ? prev : near));
      const openNow = m > 0.35;
      setIsDrumOpen((prev) => (prev === openNow ? prev : openNow));
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [metrics, stage.h, count, last, reduced]);

  const to = React.useCallback(
    (next: number) => {
      const clamped = clamp(next, 0, last + 1);
      target.current = clamped;
      if (clamped >= 1) {
        setActive(clamp(Math.round(clamped - 1), 0, last));
        setIsDrumOpen(true);
      } else {
        setIsDrumOpen(false);
      }
    },
    [last]
  );

  const drag = React.useRef<number | null>(null);
  const settling = React.useRef<number>(0);

  React.useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      const next = target.current + event.deltaY / WHEEL_UNITS;
      if (next > 0 && next < last + 1) event.preventDefault();
      to(next);
      window.clearTimeout(settling.current);
      settling.current = window.setTimeout(() => to(Math.round(target.current)), SETTLE);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
      window.clearTimeout(settling.current);
    };
  }, [to, last]);

  const activeItem = items[active];

  return (
    <div
      data-mode={isDrumOpen ? 'drum' : 'ring'}
      className={cn(
        'relative h-full min-h-[34rem] w-full overflow-hidden bg-[var(--surface-dark)] text-[var(--text-on-dark)] select-none sm:min-h-[40rem] lg:min-h-[43rem]',
        className
      )}
      {...props}
    >
      {/* Subtle warm radial depth behind the wheel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(227,123,99,0.09)_0%,rgba(22,20,19,0)_60%)]"
      />

      {/* Interactive 3D Stage */}
      <div
        ref={stageRef}
        tabIndex={0}
        role="region"
        aria-roledescription="interactive capability wheel"
        aria-label={stageLabel ?? label}
        className="absolute inset-0 cursor-grab touch-pan-x outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[var(--accent-on-dark-text)] active:cursor-grabbing"
        style={{ perspective: `${metrics.depth}px` }}
        onPointerDown={(event) => {
          drag.current = event.clientY;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (drag.current === null) return;
          to(target.current + (drag.current - event.clientY) / DRAG_UNITS);
          drag.current = event.clientY;
        }}
        onPointerUp={() => {
          drag.current = null;
          if (target.current > 1) to(Math.round(target.current));
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
            to(Math.round(target.current) + 1);
          } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
            to(Math.round(target.current) - 1);
          } else if (event.key === 'Home') {
            to(0);
          } else {
            return;
          }
          event.preventDefault();
        }}
      >
        <div ref={wheelRef} className="absolute left-1/2 top-1/2 [transform-style:preserve-3d]">
          {items.map((item, i) => {
            const isSvg = item.image.endsWith('.svg');
            const isFront = isDrumOpen && i === active;

            return (
              <div
                key={item.title}
                ref={(node) => {
                  cardRefs.current[i] = node;
                }}
                onClick={() => to(i + 1)}
                className="group absolute [backface-visibility:hidden]"
                style={{
                  width: metrics.cardW,
                  height: metrics.cardH,
                  marginLeft: -metrics.cardW / 2,
                  marginTop: -metrics.cardH / 2,
                }}
              >
                <span className="relative block size-full overflow-hidden rounded-xl border border-[var(--border-dark)] bg-[var(--surface-sand)] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.65)]">
                  <Image
                    src={item.image}
                    alt={item.alt ?? item.title}
                    fill
                    loading="eager"
                    unoptimized={isSvg}
                    draggable={false}
                    sizes="(max-width: 639px) 62vw, 34vw"
                    className="object-cover"
                  />
                  {action && item.href && isFront ? (
                    <a
                      href={item.href}
                      onClick={(event) => event.stopPropagation()}
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full border border-[var(--border-dark)] bg-[var(--surface-dark)]/90 px-3.5 py-1.5 text-[0.75rem] font-medium text-[var(--text-on-dark)] backdrop-blur-sm transition-colors hover:border-[var(--accent-on-dark-text)] hover:text-[var(--accent-on-dark-text)]"
                    >
                      <span>{action}</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Ring center label (fades out as ring unfurls into the drum) */}
      <div
        ref={labelRef}
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        {eyebrow ? (
          <span className="mb-2 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[var(--text-on-dark-muted)]">
            {eyebrow}
          </span>
        ) : null}
        <p
          className="font-editorial-italic tracking-tight text-[var(--text-on-dark)]"
          style={{ fontSize: metrics.title }}
        >
          {label}
        </p>
      </div>

      {/* Front-card title & subtitle (fades in beside the front drum card) */}
      <div
        ref={titleRef}
        aria-live="polite"
        className="pointer-events-none absolute left-5 top-6 max-w-[16rem] opacity-0 sm:left-8 md:left-[5%] md:top-1/2 md:max-w-[17rem] md:-translate-y-1/2 lg:max-w-[20rem]"
      >
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--accent-on-dark-text)]">
          0{active + 1} / 0{count}
        </p>
        <p
          className="mt-1 font-medium leading-[1.1] tracking-tight text-[var(--text-on-dark)]"
          style={{ fontSize: Math.min(metrics.title, 34) }}
        >
          {activeItem?.title}
        </p>
        {activeItem?.subtitle ? (
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-on-dark-muted)]">
            {activeItem.subtitle}
          </p>
        ) : null}
      </div>

      {/* Right-hand editorial capability index (desktop/tablet) + bottom bar (mobile) */}
      <ol
        aria-label="Select a capability"
        className="absolute inset-x-4 bottom-4 z-20 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-2xl border border-[var(--border-dark)]/80 bg-[var(--surface-dark)]/85 px-3.5 py-2.5 backdrop-blur-sm md:inset-x-auto md:bottom-auto md:right-[3%] md:top-[8%] md:block md:space-y-1 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:text-right md:backdrop-blur-none"
        style={{ fontSize: metrics.index }}
      >
        {items.map((item, i) => {
          const isCurrent = isDrumOpen && i === active;
          return (
            <li key={item.title}>
              <button
                type="button"
                onClick={() => to(i + 1)}
                aria-current={isCurrent ? 'true' : undefined}
                className={cn(
                  'cursor-pointer rounded-sm px-1.5 py-0.5 text-left transition-colors outline-none focus-visible:outline-2 focus-visible:outline-[var(--accent-on-dark-text)] md:px-0 md:text-right',
                  isCurrent
                    ? 'font-medium text-[var(--accent-on-dark-text)]'
                    : 'text-[var(--text-on-dark-muted)] hover:text-[var(--text-on-dark)]'
                )}
              >
                {item.title}
              </button>
            </li>
          );
        })}
      </ol>

      {/* Subtle interaction cue & Ring reset button */}
      <div className="pointer-events-none absolute left-5 top-5 z-20 hidden items-center gap-3 md:bottom-6 md:left-[5%] md:top-auto md:flex">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-[var(--text-on-dark-muted)]">
          Scroll, drag, or choose a capability
        </p>
        {isDrumOpen ? (
          <button
            type="button"
            onClick={() => to(0)}
            className="pointer-events-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-dark)] bg-[var(--surface-dark-elevated)] px-3 py-1 font-mono text-[0.6875rem] text-[var(--text-on-dark)] transition-colors hover:border-[var(--accent-on-dark-text)] hover:text-[var(--accent-on-dark-text)]"
          >
            <RotateCcw aria-hidden="true" className="h-3 w-3" />
            <span>Ring view</span>
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default WorksWheel;
