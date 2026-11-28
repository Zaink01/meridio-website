import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface EyebrowProps {
  as?: ElementType;
  tone?: 'on-light' | 'on-dark';
  className?: string;
  children: ReactNode;
}

export function Eyebrow({
  as: Component = 'p',
  tone = 'on-light',
  className,
  children,
}: EyebrowProps) {
  return (
    <Component
      className={cn(
        'font-mono text-[0.75rem] font-medium uppercase leading-[1.3] tracking-[0.14em]',
        tone === 'on-dark'
          ? 'text-[var(--text-on-dark-muted)]'
          : 'text-[var(--text-on-light-muted)]',
        className
      )}
    >
      {children}
    </Component>
  );
}
