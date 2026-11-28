'use client';

import type { CSSProperties } from 'react';
import { LazyMotion, domAnimation, m, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

export type HowItWorksColorTheme = 'coral' | 'blue' | 'forest';

export interface StepColors {
  readonly bg: string;
  readonly text: string;
  readonly border: string;
  readonly eyelet: string;
  readonly cord: string;
}

export interface Step {
  readonly title: string;
  readonly description: string;
  readonly stageLabel?: string;
  readonly colorTheme?: HowItWorksColorTheme;
  readonly colors?: StepColors;
}

export interface StepPosition {
  readonly className?: string;
  readonly rotate?: string;
}

export interface HowItWorksProps {
  readonly features?: readonly Step[];
  readonly className?: string;
  readonly stepPositions?: readonly StepPosition[];
}

const THEME_PALETTES: Record<HowItWorksColorTheme, StepColors> = {
  coral: {
    bg: 'bg-[#fdf2ee]',
    text: 'text-[#aa2d00]',
    border: 'border-[#aa2d00]/30',
    eyelet: '#aa2d00',
    cord: '#aa2d00',
  },
  blue: {
    bg: 'bg-[#f0f6ff]',
    text: 'text-[#1b61c9]',
    border: 'border-[#1b61c9]/30',
    eyelet: '#1b61c9',
    cord: '#1b61c9',
  },
  forest: {
    bg: 'bg-[#eef6f1]',
    text: 'text-[#0a2e0e]',
    border: 'border-[#0a2e0e]/30',
    eyelet: '#0a2e0e',
    cord: '#0a2e0e',
  },
};

/**
 * Brass grommet eyelet + knotted atelier hang-tag string replacing generic office pins.
 */
function HangTagGrommet({ color }: { color: string }) {
  return (
    <div aria-hidden="true" className="relative -mt-1 mb-2.5 flex flex-col items-center">
      {/* Knotted hanging loop above the hang-tag eyelet */}
      <svg viewBox="0 0 44 28" className="h-7 w-11 overflow-visible">
        {/* Hanging cord loop */}
        <path
          d="M22 19 C15 11, 16 2, 22 2 C28 2, 29 11, 22 19"
          fill="none"
          stroke={color}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Tiny braided wool knot */}
        <circle cx="22" cy="14" r="2.2" fill={color} />
        {/* Reinforced brass / ink grommet eyelet */}
        <circle cx="22" cy="21" r="6.5" fill="#ffffff" stroke={color} strokeWidth="2.2" />
        <circle cx="22" cy="21" r="3.4" fill="#f5e9d4" stroke="#181d26" strokeWidth="1.2" />
      </svg>
    </div>
  );
}

/**
 * Pinked zig-zag textile swatch bottom edge SVG trim for authentic fashion studio craft.
 */
function SwatchPinkedEdge({ strokeColor }: { strokeColor: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 10"
      preserveAspectRatio="none"
      className="mt-3 block h-2.5 w-full opacity-45"
    >
      <path
        d="M0 8 L10 2 L20 8 L30 2 L40 8 L50 2 L60 8 L70 2 L80 8 L90 2 L100 8 L110 2 L120 8 L130 2 L140 8 L150 2 L160 8 L170 2 L180 8 L190 2 L200 8 L210 2 L220 8 L230 2 L240 8"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface CardProps {
  number: string;
  title: string;
  description: string;
  stageLabel?: string;
  colorTheme?: HowItWorksColorTheme;
  className?: string;
  rotate?: string;
  colors?: StepColors;
}

/**
 * Fashion-atelier garment hang-tag / woven swatch card with corner-chamfer silhouette,
 * grommet eyelet + knotted cord, dashed tailoring stitch seam, and pinked fabric hem.
 */
function AtelierSwatchTagCard({
  number,
  title,
  description,
  stageLabel,
  colorTheme = 'coral',
  className,
  rotate,
  colors: customColors,
}: CardProps) {
  const palette = customColors ?? THEME_PALETTES[colorTheme];

  return (
    <article
      className={cn(
        'relative w-full transition-transform duration-300 hover:z-30 hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100 md:w-[316px] lg:w-[348px]',
        rotate,
        className
      )}
    >
      {/* Hang-tag outer heavy cotton card stock with subtle beveled top shoulders */}
      <div className="relative rounded-[18px] border border-[var(--border-light)] bg-[var(--surface-light)] p-2.5 shadow-[0_14px_30px_-18px_rgba(24,29,38,0.24)]">
        {/* Top corner notches evoking classic fashion hang-tags */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-3 h-2 w-2 border-l border-t border-[var(--border-strong)]/50"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-3 h-2 w-2 border-r border-t border-[var(--border-strong)]/50"
        />

        <HangTagGrommet color={palette.eyelet} />

        {/* Inner woven fabric swatch card with dashed tailoring stitch perimeter */}
        <div
          className={cn(
            'relative flex h-full flex-col overflow-hidden rounded-[var(--radius-panel)] border border-dashed p-5',
            palette.bg,
            palette.border
          )}
        >
          {/* Subtle woven diagonal linen texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(135deg, #181d26 0 1px, transparent 1px 7px)',
            }}
          />

          <div className="relative z-10 flex items-center justify-between gap-2 pb-3">
            <span className={cn('font-mono text-2xl font-medium tracking-[-0.02em]', palette.text)}>
              {number}
            </span>
            <span
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border bg-[var(--surface-light)]/90 px-2.5 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.12em]',
                palette.border,
                palette.text
              )}
            >
              <span aria-hidden="true">✕</span>
              <span>{stageLabel ?? `Stage ${number}`}</span>
            </span>
          </div>

          <h3 className="relative z-10 mb-2 text-xl font-medium leading-snug text-[var(--text-on-light)]">
            {title}
          </h3>
          <p className="relative z-10 text-sm leading-relaxed text-[var(--text-body)]">
            {description}
          </p>

          <SwatchPinkedEdge strokeColor={palette.cord} />
        </div>
      </div>
    </article>
  );
}

/**
 * Staggered alternating left/right positions supporting up to 6 stages with
 * generous vertical separation so hang-tags never collide across md–xl viewports.
 */
const DEFAULT_SIX_STAGE_POSITIONS: readonly StepPosition[] = [
  { className: 'md:absolute md:top-0 md:left-[6%] lg:left-[9%]', rotate: 'md:-rotate-2' },
  { className: 'md:absolute md:top-[165px] md:right-[6%] lg:right-[9%]', rotate: 'md:rotate-2' },
  { className: 'md:absolute md:top-[445px] md:left-[6%] lg:left-[9%]', rotate: 'md:-rotate-2' },
  { className: 'md:absolute md:top-[615px] md:right-[6%] lg:right-[9%]', rotate: 'md:rotate-2' },
  { className: 'md:absolute md:top-[895px] md:left-[6%] lg:left-[9%]', rotate: 'md:-rotate-2' },
  { className: 'md:absolute md:top-[1065px] md:right-[6%] lg:right-[9%]', rotate: 'md:rotate-2' },
];

const DEFAULT_MERIDIO_STEPS: readonly Step[] = [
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

function buildWoolThreadPath(count: number): string {
  const segments = [
    'M 295 160 C 515 160, 520 305, 710 305', // 1 -> 2
    ' C 865 305, 520 445, 295 575', // 2 -> 3
    ' C 150 650, 515 760, 710 760', // 3 -> 4
    ' C 865 760, 520 910, 295 1030', // 4 -> 5
    ' C 150 1105, 515 1210, 710 1210', // 5 -> 6
  ];
  return segments.slice(0, Math.max(0, count - 1)).join('');
}

function getStageHeight(count: number): number {
  if (count <= 1) return 400;
  if (count === 2) return 540;
  if (count === 3) return 820;
  if (count === 4) return 1010;
  if (count === 5) return 1270;
  return 1435;
}

export default function HowItWorks({ features, className, stepPositions }: HowItWorksProps) {
  const prefersReducedMotion = useReducedMotion();
  const data = features && features.length > 0 ? features : DEFAULT_MERIDIO_STEPS;
  const positions = stepPositions ?? DEFAULT_SIX_STAGE_POSITIONS;
  const height = getStageHeight(data.length);
  const pathD = buildWoolThreadPath(data.length);
  const threadPathId = 'meridio-woolen-thread-curve';

  return (
    <LazyMotion features={domAnimation}>
      <div
        className={cn(
          'relative overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-light)] px-5 py-10 sm:px-8 md:py-16',
          className
        )}
      >
        {/* Subtle pattern-cutting table grid backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage:
              'linear-gradient(#181d26 1px, transparent 1px), linear-gradient(90deg, #181d26 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[var(--surface-light)] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[var(--surface-light)] to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-5xl">
          <div
            className="relative mx-auto flex h-auto w-full max-w-[1000px] flex-col space-y-6 md:block md:h-[var(--md-height)] md:space-y-0"
            style={{ '--md-height': `${height}px` } as CSSProperties}
          >
            {data.length > 1 && pathD ? (
              <svg
                aria-hidden="true"
                data-testid="woolen-thread-needle-svg"
                className="pointer-events-none absolute left-0 top-0 z-10 hidden h-full w-full overflow-visible md:block"
                viewBox={`0 0 1000 ${height}`}
                preserveAspectRatio="none"
              >
                <defs>
                  {/* Soft wool fuzzy fiber filter */}
                  <filter id="wool-soft-blur" x="-10%" y="-10%" width="120%" height="120%">
                    <feGaussianBlur stdDeviation="1.4" />
                  </filter>
                  <path id={threadPathId} d={pathD} />
                </defs>

                {/* Layer 1: Soft fuzzy woolen yarn halo shadow */}
                <path
                  d={pathD}
                  stroke="#aa2d00"
                  strokeOpacity="0.18"
                  strokeWidth="9"
                  fill="none"
                  strokeLinecap="round"
                  filter="url(#wool-soft-blur)"
                />

                {/* Layer 2: Spun warm coral woolen yarn core */}
                <path
                  d={pathD}
                  stroke="#aa2d00"
                  strokeWidth="4.2"
                  fill="none"
                  strokeLinecap="round"
                />

                {/* Layer 3: Twisted light-peach ply strand animating gently along the yarn */}
                <m.path
                  d={pathD}
                  stroke="#fcab79"
                  strokeWidth="2.1"
                  strokeDasharray="6 7"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ strokeDashoffset: 0 }}
                  animate={prefersReducedMotion ? undefined : { strokeDashoffset: -130 }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />

                {/* Layer 4: Dark ply twist shadow for authentic spun wool texture */}
                <m.path
                  d={pathD}
                  stroke="#5c1700"
                  strokeOpacity="0.55"
                  strokeWidth="1.25"
                  strokeDasharray="3 10"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ strokeDashoffset: 4 }}
                  animate={prefersReducedMotion ? undefined : { strokeDashoffset: -126 }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
              </svg>
            ) : null}

            {/* Gliding Tapestry Needle Overlay (z-30 so the needle stays clearly visible while stitching) */}
            {data.length > 1 && pathD ? (
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 z-30 hidden h-full w-full overflow-visible md:block"
                viewBox={`0 0 1000 ${height}`}
                preserveAspectRatio="none"
              >
                <defs>
                  <path id={`${threadPathId}-needle`} d={pathD} />
                </defs>
                <g
                  data-testid="woolen-tapestry-needle"
                  transform={prefersReducedMotion ? 'translate(515, 445) rotate(148)' : undefined}
                >
                  {!prefersReducedMotion ? (
                    <animateMotion dur="14s" repeatCount="indefinite" rotate="auto">
                      <mpath href={`#${threadPathId}-needle`} />
                    </animateMotion>
                  ) : null}

                  <g transform="scale(1.28)">
                    {/* Subtle drop shadow under the needle */}
                    <ellipse cx="0" cy="4.8" rx="28" ry="3.5" fill="rgba(24,29,38,0.22)" />

                    {/* Trailing wool loop knotted tightly through the needle eye */}
                    <path
                      d="M-19 0 C-27 -5, -34 4, -44 0"
                      fill="none"
                      stroke="#aa2d00"
                      strokeWidth="3.8"
                      strokeLinecap="round"
                    />
                    <path
                      d="M-19 0 C-27 -5, -34 4, -44 0"
                      fill="none"
                      stroke="#fcab79"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                      strokeLinecap="round"
                    />

                    {/* Hand-sketched tapered steel tapestry needle */}
                    <path
                      d="M34 0 Q6 -4.8 -22 -4.8 Q-28 -3.5 -28 0 Q-28 3.5 -22 4.8 Q6 4.8 34 0 Z"
                      fill="#eef1f5"
                      stroke="#181d26"
                      strokeWidth="1.8"
                    />
                    {/* Metallic specular highlight */}
                    <path
                      d="M24 -1.1 L-10 -1.9"
                      stroke="#ffffff"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                    />
                    {/* Elongated tapestry needle eye */}
                    <ellipse
                      cx="-17"
                      cy="0"
                      rx="6"
                      ry="1.8"
                      fill="#ffffff"
                      stroke="#181d26"
                      strokeWidth="1.3"
                    />
                    {/* Wool strand passing directly through eye */}
                    <path
                      d="M-13.5 0 Q-18 -2.3 -23.5 0.6"
                      fill="none"
                      stroke="#aa2d00"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </g>
                </g>
              </svg>
            ) : null}

            {data.map((step, index) => {
              const position = positions[index % positions.length];
              const fallbackTheme: HowItWorksColorTheme =
                index % 3 === 0 ? 'coral' : index % 3 === 1 ? 'blue' : 'forest';

              return (
                <AtelierSwatchTagCard
                  key={step.title}
                  number={`0${index + 1}`}
                  title={step.title}
                  description={step.description}
                  stageLabel={step.stageLabel}
                  colorTheme={step.colorTheme ?? fallbackTheme}
                  colors={step.colors}
                  rotate={position?.rotate}
                  className={cn('z-20', position?.className)}
                />
              );
            })}
          </div>
        </div>
      </div>
    </LazyMotion>
  );
}
