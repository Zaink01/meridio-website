import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface ContainerProps {
  as?: ElementType;
  size?: 'default' | 'narrow' | 'wide';
  className?: string;
  children: ReactNode;
}

const sizeClasses = {
  narrow: 'max-w-[57.5rem]', // 920px (AI Concierge & long-form reading)
  default: 'max-w-[85rem]', // 1360px
  wide: 'max-w-[96rem]',
} as const;

export function Container({
  as: Component = 'div',
  size = 'default',
  className,
  children,
}: ContainerProps) {
  return (
    <Component className={cn('mx-auto w-full px-[var(--gutter-x)]', sizeClasses[size], className)}>
      {children}
    </Component>
  );
}
