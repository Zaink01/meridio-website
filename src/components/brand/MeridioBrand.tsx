import { cn } from '@/lib/cn';

/**
 * TEMPORARY MERIDIO WORDMARK & MONOGRAM — Single Brand Asset Swap Point.
 *
 * When final approved brand assets arrive (Asset Register Item #1), drop the
 * official SVGs into `/public/brand/` and replace the markup inside this file
 * only. Every header, footer, mobile drawer, and concierge reference updates
 * automatically.
 */

export interface MeridioWordmarkProps {
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const wordmarkSizes = {
  sm: 'text-[1.0625rem] tracking-[0.14em]',
  md: 'text-[1.1875rem] md:text-[1.25rem] tracking-[0.14em]',
  lg: 'text-[1.5rem] tracking-[0.14em]',
} as const;

export function MeridioWordmark({ tone = 'light', size = 'md', className }: MeridioWordmarkProps) {
  return (
    <span
      data-brand-asset="temporary-wordmark"
      className={cn(
        'inline-flex items-center font-serif font-normal uppercase leading-none select-none',
        wordmarkSizes[size],
        tone === 'light' ? 'text-[var(--text-on-dark)]' : 'text-[var(--text-on-light)]',
        className
      )}
    >
      Meridio
    </span>
  );
}

export interface MeridioMonogramProps {
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md';
  className?: string;
}

export function MeridioMonogram({ tone = 'dark', size = 'md', className }: MeridioMonogramProps) {
  return (
    <span
      aria-hidden="true"
      data-brand-asset="temporary-monogram"
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full border font-serif font-normal leading-none select-none',
        size === 'sm' ? 'h-7 w-7 text-sm' : 'h-8 w-8 text-base',
        tone === 'dark'
          ? 'border-[var(--border-light)] bg-[var(--surface-sand)] text-[var(--text-on-light)]'
          : 'border-[var(--border-dark)] bg-[var(--surface-dark-elevated)] text-[var(--text-on-dark)]',
        className
      )}
    >
      M
    </span>
  );
}
