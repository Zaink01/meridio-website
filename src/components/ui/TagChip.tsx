import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface TagChipProps {
  tone?: 'on-light' | 'on-dark' | 'accent';
  interactive?: boolean;
  onClick?: () => void;
  className?: string;
  children: ReactNode;
}

const toneClasses = {
  'on-light':
    'border-[var(--border-light)] bg-[var(--surface-elevated)] text-[var(--text-on-light)]',
  'on-dark':
    'border-[var(--border-dark)] bg-[var(--surface-dark-elevated)] text-[var(--text-on-dark)]',
  accent: 'border-[var(--accent-primary)]/25 bg-[var(--accent-tint)] text-[var(--text-on-light)]',
} as const;

export function TagChip({
  tone = 'on-light',
  interactive = false,
  onClick,
  className,
  children,
}: TagChipProps) {
  const classes = cn(
    'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[0.8125rem] leading-snug font-medium',
    toneClasses[tone],
    interactive &&
      'min-h-[2.5rem] cursor-pointer transition-colors duration-200 hover:border-[var(--accent-primary)] hover:bg-[var(--surface-sand)]',
    className
  );

  if (interactive || onClick) {
    return (
      <button type="button" onClick={onClick} className={classes}>
        {children}
      </button>
    );
  }

  return <span className={classes}>{children}</span>;
}
