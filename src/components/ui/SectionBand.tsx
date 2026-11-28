import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type SectionSurface =
  'light' | 'sand' | 'elevated' | 'dark' | 'dark-elevated' | 'coral' | 'forest';

export interface SectionBandProps {
  id?: string;
  surface?: SectionSurface;
  spacing?: 'default' | 'compact' | 'none';
  hairlineTop?: boolean;
  hairlineBottom?: boolean;
  className?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  children: ReactNode;
}

const surfaceClasses: Record<SectionSurface, string> = {
  light: 'bg-[var(--surface-light)] text-[var(--text-on-light)]',
  sand: 'bg-[var(--surface-sand)] text-[var(--text-on-light)]',
  elevated: 'bg-[var(--surface-elevated)] text-[var(--text-on-light)]',
  dark: 'bg-[var(--surface-dark)] text-[var(--text-on-dark)]',
  'dark-elevated': 'bg-[var(--surface-dark-elevated)] text-[var(--text-on-dark)]',
  coral: 'bg-[var(--signature-coral)] text-[var(--text-on-dark)]',
  forest: 'bg-[var(--signature-forest)] text-[var(--text-on-dark)]',
};

const spacingClasses = {
  default: 'py-[var(--section-py)]',
  compact: 'py-[var(--section-py-compact)]',
  none: '',
} as const;

export function SectionBand({
  id,
  surface = 'light',
  spacing = 'default',
  hairlineTop = false,
  hairlineBottom = false,
  className,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  children,
}: SectionBandProps) {
  const isDark =
    surface === 'dark' ||
    surface === 'dark-elevated' ||
    surface === 'coral' ||
    surface === 'forest';
  const borderColor =
    surface === 'coral' || surface === 'forest'
      ? 'border-white/20'
      : isDark
        ? 'border-[var(--border-dark)]'
        : 'border-[var(--border-light)]';

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      data-surface={surface}
      className={cn(
        surfaceClasses[surface],
        spacingClasses[spacing],
        hairlineTop && `border-t ${borderColor}`,
        hairlineBottom && `border-b ${borderColor}`,
        className
      )}
    >
      {children}
    </section>
  );
}
