'use client';

import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionBand } from '@/components/ui/SectionBand';
import { getCapabilityStripItems } from '@/content/home';
import { cn } from '@/lib/cn';

export interface CapabilityStripProps {
  /** Optional override primarily for testing conditional capability gating. */
  virtualSamplingConfirmed?: boolean;
}

export function CapabilityStrip({ virtualSamplingConfirmed }: CapabilityStripProps) {
  const [paused, setPaused] = useState(false);
  const items = getCapabilityStripItems(virtualSamplingConfirmed);

  return (
    <SectionBand
      surface="light"
      spacing="none"
      hairlineTop
      hairlineBottom
      aria-label="Meridio capabilities"
      className="py-5 sm:py-6"
    >
      <Container>
        {/* Quiet Centered Editorial Line (Desktop & Tablet) */}
        <ul className="hidden flex-wrap items-center justify-center gap-x-4 gap-y-2 md:flex">
          {items.map((capability, index) => (
            <li key={capability} className="inline-flex items-center gap-4">
              <span className="text-[0.9375rem] font-medium tracking-[-0.005em] text-[var(--text-on-light)]">
                {capability}
              </span>
              {index < items.length - 1 ? (
                <span aria-hidden="true" className="text-[var(--text-on-light-muted)]">
                  ·
                </span>
              ) : null}
            </li>
          ))}
        </ul>

        {/* Mobile Compact View — Optional Slow Marquee with Pause & Reduced-Motion Static Fallback */}
        <div className="flex items-center gap-3 md:hidden">
          <div className="min-w-0 flex-1 overflow-hidden">
            <div
              data-paused={paused ? 'true' : 'false'}
              className={cn(
                'meridio-marquee-track flex w-max items-center gap-3 motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:animate-none'
              )}
            >
              {items.map((capability, index) => (
                <span
                  key={capability}
                  className="inline-flex shrink-0 items-center gap-3 text-sm font-medium text-[var(--text-on-light)]"
                >
                  <span>{capability}</span>
                  {index < items.length - 1 ? (
                    <span aria-hidden="true" className="text-[var(--text-on-light-muted)]">
                      ·
                    </span>
                  ) : null}
                </span>
              ))}
              {/* Duplicate set strictly hidden from assistive tech & reduced-motion users */}
              <span
                aria-hidden="true"
                className="inline-flex shrink-0 items-center gap-3 text-sm font-medium text-[var(--text-on-light)] motion-reduce:hidden"
              >
                <span className="text-[var(--text-on-light-muted)]">·</span>
                {items.map((capability, index) => (
                  <span
                    key={`dup-${capability}`}
                    className="inline-flex shrink-0 items-center gap-3"
                  >
                    <span>{capability}</span>
                    {index < items.length - 1 ? (
                      <span className="text-[var(--text-on-light-muted)]">·</span>
                    ) : null}
                  </span>
                ))}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-pressed={paused}
            aria-label={
              paused ? 'Resume capability strip movement' : 'Pause capability strip movement'
            }
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-light)] bg-[var(--surface-elevated)] text-[var(--text-on-light)] transition-colors hover:border-[var(--text-on-light)] motion-reduce:hidden"
          >
            {paused ? (
              <Play aria-hidden="true" strokeWidth={1.5} className="h-3.5 w-3.5" />
            ) : (
              <Pause aria-hidden="true" strokeWidth={1.5} className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </Container>
    </SectionBand>
  );
}
