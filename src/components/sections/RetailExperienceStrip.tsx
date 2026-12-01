'use client';

import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { MERIDIO_FLAGS } from '@/content/flags';
import {
  RETAIL_EXPERIENCE_STRIP_CONTENT,
  type RetailExperienceBrand,
} from '@/content/retail-experience-brands';

interface RetailExperienceStripProps {
  enabled?: boolean;
}

function BrandLogo({
  brand,
  decorative = false,
}: {
  brand: RetailExperienceBrand;
  decorative?: boolean;
}) {
  return (
    <li className="flex h-20 w-44 shrink-0 items-center justify-center sm:w-52">
      <Image
        src={brand.src}
        alt={decorative ? '' : brand.name}
        width={brand.width}
        height={brand.height}
        unoptimized
        className="max-h-16 max-w-full object-contain"
      />
    </li>
  );
}

export function RetailExperienceStrip({
  enabled = MERIDIO_FLAGS.RETAIL_EXPERIENCE_STRIP_ENABLED,
}: RetailExperienceStripProps) {
  if (!enabled) return null;

  const { heading, regionLabel, brands } = RETAIL_EXPERIENCE_STRIP_CONTENT;

  return (
    <div
      role="region"
      aria-label={regionLabel}
      className="relative border-t border-[var(--border-light)]/70 bg-[var(--surface-light)] py-8 sm:py-10"
    >
      <Container className="space-y-7">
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

        <div className="meridio-brand-marquee relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[var(--surface-light)] to-transparent sm:w-20 motion-reduce:hidden"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[var(--surface-light)] to-transparent sm:w-20 motion-reduce:hidden"
          />

          <div className="meridio-brand-marquee-track flex w-max items-center motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-6">
            <ul className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16 lg:gap-20 lg:pr-20 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-12 motion-reduce:gap-y-6 motion-reduce:pr-0">
              {brands.map((brand) => (
                <BrandLogo key={brand.id} brand={brand} />
              ))}
            </ul>
            <ul
              aria-hidden="true"
              className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16 lg:gap-20 lg:pr-20 motion-reduce:hidden"
            >
              {brands.map((brand) => (
                <BrandLogo key={`clone-${brand.id}`} brand={brand} decorative />
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </div>
  );
}
