'use client';

import type { ReactNode } from 'react';
import { Container } from '@/components/ui/Container';
import { MERIDIO_FLAGS } from '@/content/flags';
import {
  RETAIL_EXPERIENCE_STRIP_CONTENT,
  type RetailBrandId,
} from '@/content/retail-experience-brands';

interface RetailExperienceStripProps {
  /** Override MERIDIO_FLAGS.RETAIL_EXPERIENCE_STRIP_ENABLED (useful for tests/previews). */
  enabled?: boolean;
}

/**
 * Crisp monochrome editorial SVG wordmarks for ZARA, H&M, M&S, ASOS, MANGO, and COS.
 *
 * Rendered in Meridio's Deep Ink Charcoal (currentColor) so the strip stays cohesive
 * with Direction A and can be swapped for official licensed brand SVG assets at any time.
 */
function RetailBrandWordmark({ id }: { id: RetailBrandId }): ReactNode {
  switch (id) {
    case 'zara':
      return (
        <svg
          viewBox="0 0 134 42"
          className="h-7 w-auto sm:h-8"
          aria-hidden="true"
          focusable="false"
        >
          {/* High-contrast Didone editorial ZARA wordmark (pure vector paths) */}
          <g fill="currentColor" fillRule="evenodd">
            {/* Z */}
            <path d="M7 6h31L16 34.4h16c3 0 4.8-2.4 5.8-6.2H39L38 36H5.5L27.6 7.6H13c-2.8 0-4.4 2.2-5.4 5.8H6.4L7 6z" />
            {/* First A */}
            <path d="M50.5 5.8h2.3l12.6 28.8H68V36H54.4v-1.4h3.2l-3.4-8.1H42.6l-3.5 8.1H43V36h-9.2v-1.4h3L50.5 5.8zm-7.1 19.1h10.1l-4.9-11.8-5.2 11.8z" />
            {/* R */}
            <path d="M66 6h16.5c6.7 0 10.7 3.1 10.7 7.8 0 4-3.1 6.7-8.4 7.5 3.4.8 5.3 2.9 6.3 6.3l1.4 4.5c.7 2 1.6 2.7 2.8 2.7.7 0 1.3-.3 1.7-.8l.6 1.1c-.9.9-2.2 1.3-4 1.3-4.2 0-6.3-1.7-7.5-5.6l-1.2-4.1c-1-3.4-2.8-4.8-6.3-4.8h-3.1v12.7H79V36H66v-1.4h3.2V7.4H66V6zm9.5 1.5v12.8h3.9c4.9 0 7.2-2.3 7.2-6.4s-2.3-6.4-7.2-6.4h-3.9z" />
            {/* Second A (identical Didone geometry, tightly kerned after R) */}
            <path
              transform="translate(60 0)"
              d="M50.5 5.8h2.3l12.6 28.8H68V36H54.4v-1.4h3.2l-3.4-8.1H42.6l-3.5 8.1H43V36h-9.2v-1.4h3L50.5 5.8zm-7.1 19.1h10.1l-4.9-11.8-5.2 11.8z"
            />
          </g>
        </svg>
      );

    case 'hm':
      return (
        <svg
          viewBox="0 0 112 44"
          className="h-8 w-auto sm:h-9"
          aria-hidden="true"
          focusable="false"
        >
          {/* Expressive slanted calligraphic italic H&M lockup */}
          <g fill="currentColor">
            {/* Slanted H */}
            <path d="M10 38L18.8 6.5h6.1l-3.7 13.4h11.6L36.5 6.5h6.1L33.8 38h-6.1l3.8-13.6H19.9L16.1 38H10z" />
            {/* Compact slanted & */}
            <path d="M51.7 36.2c-4.4 0-7.2-2.2-7.2-5.7 0-2.7 1.6-4.9 4.7-6.6-1.1-1.6-1.6-3.1-1.6-4.7 0-3.3 2.6-5.7 6.3-5.7 3.2 0 5.3 1.8 5.3 4.5 0 2.5-1.5 4.4-4.7 6l3.3 4.3c.8-1.3 1.4-2.8 1.9-4.5h3.5c-.7 2.8-1.8 5.2-3.3 7.2l2.9 3.7-3.4 1.8-1.9-2.5c-1.7 1.5-3.6 2.2-5.8 2.2zm.7-3.2c1.2 0 2.3-.4 3.4-1.3l-4.6-5.9c-1.8 1.1-2.8 2.4-2.8 4 0 1.9 1.6 3.2 4 3.2zm1.4-11.2c1.8-1 2.7-2.1 2.7-3.5 0-1.3-.9-2.2-2.2-2.2-1.5 0-2.6 1.1-2.6 2.6 0 1 .4 2 1.2 3.1h.9z" />
            {/* Slanted M */}
            <path d="M64.8 38L73.6 6.5h6.7l2.2 19.6 10.6-19.6h6.9L91.2 38h-5.8l6.3-22.5L80.1 36h-3.6L74.3 15.5 68 38h-3.2z" />
          </g>
        </svg>
      );

    case 'ms':
      return (
        <svg
          viewBox="0 0 116 40"
          className="h-7 w-auto sm:h-8"
          aria-hidden="true"
          focusable="false"
        >
          {/* Modern bold architectural geometric M&S lockup */}
          <g fill="currentColor">
            {/* M */}
            <path d="M8 33V7h6.3l8.6 15.3L31.5 7h6.3v26h-5.2V16.1l-8.1 14.1h-3.2l-8.1-14.1V33H8z" />
            {/* & */}
            <path d="M56.2 33.5c-5.4 0-9.1-3-9.1-7.4 0-3.3 1.9-5.8 5.4-7.5-1.5-1.9-2.2-3.7-2.2-5.6 0-3.9 3.1-6.6 7.4-6.6 3.9 0 6.6 2.3 6.6 5.6 0 2.9-1.8 5.1-5.4 6.8l5 6c1-1.5 1.8-3.3 2.3-5.3h4.5c-.8 3.2-2.1 6-4 8.3l3.9 4.5-4.4 1.3-2.5-2.9c-2.1 1.9-4.6 2.8-7.5 2.8zm.8-4c1.6 0 3.1-.5 4.4-1.6l-6.1-7.3c-2.3 1.2-3.4 2.8-3.4 4.8 0 2.4 2.1 4.1 5.1 4.1zm1-13.2c2.1-1.1 3.1-2.3 3.1-3.9 0-1.5-1.1-2.5-2.8-2.5-1.8 0-3.1 1.2-3.1 2.9 0 1.2.5 2.3 1.7 3.5h1.1z" />
            {/* S */}
            <path d="M90.1 33.5c-5.7 0-9.8-2.8-10.6-7.4l5.1-1c.5 2.7 2.5 4.2 5.6 4.2 3 0 4.9-1.3 4.9-3.3 0-1.9-1.2-2.8-4.5-3.6l-2.8-.7c-5.1-1.2-7.5-3.5-7.5-7.4 0-4.6 3.8-7.8 9.4-7.8 5.1 0 8.8 2.5 9.7 6.7l-5 1.1c-.6-2.3-2.2-3.6-4.8-3.6-2.6 0-4.3 1.2-4.3 3.1 0 1.7 1.1 2.6 4.2 3.3l2.9.7c5.4 1.3 7.8 3.6 7.8 7.6 0 4.8-4 8.1-10.1 8.1z" />
          </g>
        </svg>
      );

    case 'asos':
      return (
        <svg
          viewBox="0 0 120 38"
          className="h-6 w-auto sm:h-7"
          aria-hidden="true"
          focusable="false"
        >
          {/* Iconic bold lowercase geometric asos wordmark */}
          <g fill="currentColor">
            {/* a */}
            <path d="M23.5 31.5v-2.6c-1.7 2-4.1 3.1-7.2 3.1-5.8 0-10.1-4.6-10.1-10.8 0-6.2 4.3-10.8 10.1-10.8 3.1 0 5.5 1.1 7.2 3.1V11h5.1v20.5h-5.1zm-6.2-4.2c3.6 0 6.2-2.6 6.2-6.1s-2.6-6.1-6.2-6.1c-3.5 0-6 2.6-6 6.1s2.5 6.1 6 6.1z" />
            {/* s */}
            <path d="M44.3 32c-5.1 0-8.6-2.4-9.3-6.3l4.7-.9c.4 1.9 2 3 4.6 3 2.4 0 3.8-.8 3.8-2.2 0-1.2-.9-1.9-3.6-2.4l-2.4-.5c-4.3-.9-6.5-2.8-6.5-6.1 0-3.8 3.3-6.4 8.1-6.4 4.5 0 7.7 2 8.5 5.6l-4.5.9c-.4-1.6-1.8-2.6-4-2.6-2 0-3.3.8-3.3 2 0 1.2.9 1.8 3.3 2.3l2.5.5c4.6.9 6.8 2.8 6.8 6.2 0 4.1-3.5 6.9-8.7 6.9z" />
            {/* o */}
            <path d="M68.6 32c-6.3 0-11-4.5-11-10.8s4.7-10.8 11-10.8 11 4.5 11 10.8S74.9 32 68.6 32zm0-4.7c3.5 0 5.9-2.5 5.9-6.1s-2.4-6.1-5.9-6.1-5.9 2.5-5.9 6.1 2.4 6.1 5.9 6.1z" />
            {/* s */}
            <path d="M93.5 32c-5.1 0-8.6-2.4-9.3-6.3l4.7-.9c.4 1.9 2 3 4.6 3 2.4 0 3.8-.8 3.8-2.2 0-1.2-.9-1.9-3.6-2.4l-2.4-.5c-4.3-.9-6.5-2.8-6.5-6.1 0-3.8 3.3-6.4 8.1-6.4 4.5 0 7.7 2 8.5 5.6l-4.5.9c-.4-1.6-1.8-2.6-4-2.6-2 0-3.3.8-3.3 2 0 1.2.9 1.8 3.3 2.3l2.5.5c4.6.9 6.8 2.8 6.8 6.2 0 4.1-3.5 6.9-8.7 6.9z" />
          </g>
        </svg>
      );

    case 'mango':
      return (
        <svg
          viewBox="0 0 164 36"
          className="h-5 w-auto sm:h-6"
          aria-hidden="true"
          focusable="false"
        >
          {/* Modernist geometric tracked MANGO wordmark */}
          <g fill="currentColor">
            {/* M */}
            <path d="M6 29V7h4.2l8.5 14.5L27.2 7h4.2v22h-3.6V13.8l-7.6 12.8h-3L9.6 13.8V29H6z" />
            {/* A */}
            <path d="M39.5 29L49.4 7h3.8l9.9 22h-4l-2.4-5.5H45.9L43.5 29h-4zm7.9-8.8h7.8l-3.9-9.1-3.9 9.1z" />
            {/* N */}
            <path d="M70.6 29V7h3.8l13.2 15.9V7h3.6v22h-3.6L74.2 12.9V29h-3.6z" />
            {/* G */}
            <path d="M111.7 29.5c-6.8 0-11.6-4.8-11.6-11.5s4.9-11.5 11.7-11.5c4.7 0 8.5 2.3 10.2 6l-3.5 1.5c-1.2-2.5-3.7-4-6.7-4-4.7 0-7.9 3.4-7.9 8s3.2 8 8 8c3.9 0 6.8-2.2 7.3-5.6h-7.4v-3.2h11.1v2.1c0 6-4.3 10.2-11.1 10.2z" />
            {/* O */}
            <path d="M142.3 29.5c-6.8 0-11.7-4.8-11.7-11.5s4.9-11.5 11.7-11.5S154 11.3 154 18s-4.9 11.5-11.7 11.5zm0-3.5c4.6 0 7.9-3.4 7.9-8s-3.3-8-7.9-8-7.9 3.4-7.9 8 3.3 8 7.9 8z" />
          </g>
        </svg>
      );

    case 'cos':
      return (
        <svg
          viewBox="0 0 116 36"
          className="h-6 w-auto sm:h-7"
          aria-hidden="true"
          focusable="false"
        >
          {/* Minimalist Scandinavian geometric COS wordmark */}
          <g fill="currentColor">
            {/* C */}
            <path d="M22.8 30.2c-7.1 0-12.3-5.1-12.3-12.2S15.7 5.8 22.8 5.8c4.6 0 8.2 2 10.2 5.4l-3.4 1.9c-1.4-2.3-3.8-3.7-6.8-3.7-5 0-8.3 3.6-8.3 8.6s3.3 8.6 8.3 8.6c3.1 0 5.5-1.4 6.9-3.8l3.4 1.9c-2 3.5-5.7 5.5-10.3 5.5z" />
            {/* O */}
            <path d="M58 30.2c-7.2 0-12.4-5.1-12.4-12.2S50.8 5.8 58 5.8 70.4 10.9 70.4 18 65.2 30.2 58 30.2zm0-3.6c4.9 0 8.4-3.6 8.4-8.6S62.9 9.4 58 9.4s-8.4 3.6-8.4 8.6 3.5 8.6 8.4 8.6z" />
            {/* S */}
            <path d="M93.7 30.2c-5.3 0-9.1-2.5-10.1-6.5l3.7-1c.7 2.5 2.9 4 6.4 4 3.4 0 5.6-1.5 5.6-3.7 0-2-1.4-3.1-4.9-3.9l-2.9-.7c-4.7-1.1-7-3.2-7-6.6 0-3.9 3.4-6.4 8.5-6.4 4.5 0 7.9 2.1 9 5.6l-3.6 1.1c-.8-2.1-2.6-3.2-5.4-3.2-2.9 0-4.7 1.3-4.7 3.1 0 1.7 1.2 2.7 4.4 3.4l3 .7c5 1.1 7.4 3.2 7.4 6.9 0 4.4-3.8 7.2-9.4 7.2z" />
          </g>
        </svg>
      );
  }
}

/**
 * Editorial monochrome retail-experience brand marquee.
 *
 * Sits cleanly at the bottom of the light Hero section, directly above the
 * dark studio artefacts showcase & Capability Strip.
 * - Uses a factual, non-endorsement heading ("Experience shaped by global retail standards").
 * - Smooth pure-CSS horizontal marquee with edge fades, hover/focus pause, and
 *   prefers-reduced-motion static centered wrap fallback.
 * - Gated by MERIDIO_FLAGS.RETAIL_EXPERIENCE_STRIP_ENABLED for one-line toggling.
 */
export function RetailExperienceStrip({
  enabled = MERIDIO_FLAGS.RETAIL_EXPERIENCE_STRIP_ENABLED,
}: RetailExperienceStripProps) {
  if (!enabled) {
    return null;
  }

  const { heading, regionLabel, brands } = RETAIL_EXPERIENCE_STRIP_CONTENT;

  return (
    <div
      role="region"
      aria-label={regionLabel}
      className="relative border-t border-[var(--border-light)]/70 bg-[var(--surface-light)] py-8 sm:py-10"
    >
      <Container className="space-y-7">
        {/* Hairline-flanked editorial heading */}
        <div className="mx-auto flex w-full max-w-3xl items-center gap-4">
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--border-light)] to-[var(--border-light)]"
          />
          <p className="text-center text-xs font-medium tracking-[0.02em] text-[var(--text-on-light-muted)] sm:text-[0.8125rem]">
            {heading}
          </p>
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-l from-transparent via-[var(--border-light)] to-[var(--border-light)]"
          />
        </div>

        {/* Smooth marquee on standard motion; centered static flex-wrap when prefers-reduced-motion */}
        <div className="meridio-brand-marquee relative overflow-hidden">
          {/* Subtle left/right Atelier Ecru edge fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[var(--surface-light)] to-transparent sm:w-20 motion-reduce:hidden"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[var(--surface-light)] to-transparent sm:w-20 motion-reduce:hidden"
          />

          <div className="meridio-brand-marquee-track flex w-max items-center motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-6">
            {/* Primary accessible brand list */}
            <ul className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16 lg:gap-20 lg:pr-20 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-12 motion-reduce:gap-y-6 motion-reduce:pr-0">
              {brands.map((brand) => (
                <li
                  key={brand.id}
                  className="flex shrink-0 items-center text-[var(--text-on-light)]/75 transition-opacity duration-200 hover:text-[var(--text-on-light)]"
                >
                  <span className="sr-only">{brand.ariaLabel}</span>
                  <RetailBrandWordmark id={brand.id} />
                </li>
              ))}
            </ul>

            {/* Seamless loop clone (hidden from assistive technology and reduced-motion users) */}
            <ul
              aria-hidden="true"
              className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16 lg:gap-20 lg:pr-20 motion-reduce:hidden"
            >
              {brands.map((brand) => (
                <li
                  key={`clone-${brand.id}`}
                  className="flex shrink-0 items-center text-[var(--text-on-light)]/75 transition-opacity duration-200 hover:text-[var(--text-on-light)]"
                >
                  <RetailBrandWordmark id={brand.id} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </div>
  );
}
