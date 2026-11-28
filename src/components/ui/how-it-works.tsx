'use client';

import type { CSSProperties } from 'react';
import { LazyMotion, domAnimation, m } from 'motion/react';
import { Pin } from 'lucide-react';
import { cn } from '@/lib/utils';

export type HowItWorksColorTheme = 'coral' | 'blue' | 'forest';

export interface StepColors {
  readonly bg: string;
  readonly text: string;
  readonly border: string;
}

export interface Step {
  readonly title: string;
  readonly description: string;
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
    border: 'border-[#aa2d00]/20',
  },
  blue: {
    bg: 'bg-[#f0f6ff]',
    text: 'text-[#1b61c9]',
    border: 'border-[#1b61c9]/20',
  },
  forest: {
    bg: 'bg-[#eef6f1]',
    text: 'text-[#0a2e0e]',
    border: 'border-[#0a2e0e]/20',
  },
};

interface CardProps {
  number: string;
  title: string;
  description: string;
  colorTheme?: HowItWorksColorTheme;
  className?: string;
  rotate?: string;
  colors?: StepColors;
}

function PinnedStepCard({
  number,
  title,
  description,
  colorTheme = 'coral',
  className,
  rotate,
  colors: customColors,
}: CardProps) {
  const palette = customColors ?? THEME_PALETTES[colorTheme];

  return (
    <article
      className={cn(
        'relative w-full transition-transform duration-300 hover:z-30 hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100 md:w-[310px] lg:w-[340px]',
        rotate,
        className
      )}
    >
      <div className="rounded-[20px] border border-[var(--border-light)] bg-[var(--surface-light)] p-2.5 shadow-[0_14px_30px_-18px_rgba(24,29,38,0.22)]">
        <div className="mb-3 flex justify-center pt-1">
          <Pin
            aria-hidden="true"
            strokeWidth={1.75}
            className={cn('h-6 w-6 rotate-[28deg]', palette.text)}
          />
        </div>
        <div
          className={cn(
            'relative flex h-full flex-col overflow-hidden rounded-[var(--radius-panel)] border p-5',
            palette.bg,
            palette.border
          )}
        >
          <span
            className={cn('mb-3 font-mono text-2xl font-medium tracking-[-0.02em]', palette.text)}
          >
            {number}
          </span>
          <h3 className="mb-2 text-xl font-medium leading-snug text-[var(--text-on-light)]">
            {title}
          </h3>
          <p className="text-sm leading-relaxed text-[var(--text-body)]">{description}</p>
        </div>
      </div>
    </article>
  );
}

/**
 * Staggered alternating left/right positions supporting up to 6 stages with
 * generous vertical separation so cards never collide across md–xl viewports.
 */
const DEFAULT_SIX_STAGE_POSITIONS: readonly StepPosition[] = [
  { className: 'md:absolute md:top-0 md:left-[6%] lg:left-[10%]', rotate: 'md:-rotate-2' },
  { className: 'md:absolute md:top-[155px] md:right-[6%] lg:right-[10%]', rotate: 'md:rotate-2' },
  { className: 'md:absolute md:top-[420px] md:left-[6%] lg:left-[10%]', rotate: 'md:-rotate-2' },
  { className: 'md:absolute md:top-[585px] md:right-[6%] lg:right-[10%]', rotate: 'md:rotate-2' },
  { className: 'md:absolute md:top-[850px] md:left-[6%] lg:left-[10%]', rotate: 'md:-rotate-2' },
  { className: 'md:absolute md:top-[1015px] md:right-[6%] lg:right-[10%]', rotate: 'md:rotate-2' },
];

const DEFAULT_MERIDIO_STEPS: readonly Step[] = [
  {
    title: 'Design Kick-Off',
    description:
      'Meet with our fashion design experts to align on design and sourcing direction. We work through silhouettes together and source fabrics and trims for you to touch and feel.',
    colorTheme: 'coral',
  },
  {
    title: 'Design Approvals',
    description:
      'After working through design iterations, you approve the range and select the final fabrics. Together we match the right supply chain to your collection and growth plan.',
    colorTheme: 'blue',
  },
  {
    title: 'Tech Pack Creation',
    description:
      'We build and send factory-ready tech packs to trusted manufacturing partners, guiding you smoothly through technical review and pre-sampling approvals.',
    colorTheme: 'forest',
  },
  {
    title: 'Sample Review',
    description:
      'Test, wash, wear and fit your samples until every detail is right. Our designers guide revisions so your production sample matches what you envisioned.',
    colorTheme: 'coral',
  },
  {
    title: 'Production Starts',
    description:
      'Once your sealed sample is approved, production begins. Our team monitors timelines, enforces quality checks and raises issues while there is still time to act.',
    colorTheme: 'blue',
  },
  {
    title: 'Production Ships',
    description:
      'We coordinate final checks and shipping of your finished pieces to your destination—pre-packed and ready to launch.',
    colorTheme: 'forest',
  },
];

function buildConnectorPath(count: number): string {
  const segments = [
    'M 285 150 C 510 150, 520 290, 715 290', // 1 -> 2
    ' C 860 290, 520 420, 285 540', // 2 -> 3
    ' C 160 610, 510 720, 715 720', // 3 -> 4
    ' C 860 720, 520 860, 285 980', // 4 -> 5
    ' C 160 1050, 510 1155, 715 1155', // 5 -> 6
  ];
  return segments.slice(0, Math.max(0, count - 1)).join('');
}

function getStageHeight(count: number): number {
  if (count <= 1) return 380;
  if (count === 2) return 520;
  if (count === 3) return 780;
  if (count === 4) return 960;
  if (count === 5) return 1210;
  return 1365;
}

export default function HowItWorks({ features, className, stepPositions }: HowItWorksProps) {
  const data = features && features.length > 0 ? features : DEFAULT_MERIDIO_STEPS;
  const positions = stepPositions ?? DEFAULT_SIX_STAGE_POSITIONS;
  const height = getStageHeight(data.length);
  const pathD = buildConnectorPath(data.length);

  return (
    <LazyMotion features={domAnimation}>
      <div
        className={cn(
          'relative overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-light)] px-5 py-10 sm:px-8 md:py-16',
          className
        )}
      >
        {/* Subtle ruled pattern-paper background lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'linear-gradient(#181d26 1px, transparent 1px)',
            backgroundSize: '100% 32px',
            marginTop: '4px',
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
                className="pointer-events-none absolute left-0 top-0 z-0 hidden h-full w-full md:block"
                viewBox={`0 0 1000 ${height}`}
                preserveAspectRatio="none"
              >
                <m.path
                  d={pathD}
                  stroke="currentColor"
                  className="text-[var(--border-strong)]/65"
                  strokeWidth="2"
                  strokeDasharray="8 6"
                  fill="none"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  initial={{ strokeDashoffset: 0 }}
                  animate={{ strokeDashoffset: -140 }}
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
              </svg>
            ) : null}

            {data.map((step, index) => {
              const position = positions[index % positions.length];
              const fallbackTheme: HowItWorksColorTheme =
                index % 3 === 0 ? 'coral' : index % 3 === 1 ? 'blue' : 'forest';

              return (
                <PinnedStepCard
                  key={step.title}
                  number={`0${index + 1}`}
                  title={step.title}
                  description={step.description}
                  colorTheme={step.colorTheme ?? fallbackTheme}
                  colors={step.colors}
                  rotate={position?.rotate}
                  className={position?.className}
                />
              );
            })}
          </div>
        </div>
      </div>
    </LazyMotion>
  );
}
