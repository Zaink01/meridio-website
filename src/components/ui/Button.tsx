import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type ButtonVariant =
  | 'primary'
  | 'secondary-light'
  | 'secondary-dark'
  | 'outline-light'
  | 'outline-dark'
  | 'link-light'
  | 'link-dark';

export type ButtonSize = 'sm' | 'md' | 'lg';

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--accent-primary)] text-white active:bg-[var(--accent-primary-hover)] hover:bg-[var(--accent-primary-hover)] border border-transparent',
  'secondary-light':
    'bg-[var(--surface-light)] text-[var(--text-on-light)] border border-[var(--border-light)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-soft)]',
  'secondary-dark':
    'bg-[var(--surface-light)] text-[var(--text-on-light)] border border-transparent hover:bg-[var(--surface-soft)]',
  'outline-light':
    'bg-[var(--surface-light)] text-[var(--text-on-light)] border border-[var(--border-light)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-soft)]',
  'outline-dark':
    'bg-[var(--surface-light)] text-[var(--text-on-light)] border border-transparent hover:bg-[var(--surface-soft)]',
  'link-light':
    'bg-transparent text-[var(--accent-text-on-light)] underline underline-offset-4 decoration-[var(--accent-text-on-light)]/40 hover:text-[var(--accent-text-on-light-active)] px-0 min-h-0 rounded-none',
  'link-dark':
    'bg-transparent text-[var(--text-on-dark)] underline underline-offset-4 decoration-white/40 hover:decoration-white px-0 min-h-0 rounded-none',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[2.5rem] px-4 py-2 text-sm',
  md: 'min-h-[2.75rem] px-6 py-3 text-base',
  lg: 'min-h-[3.25rem] px-6 py-4 text-base',
};

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-[var(--radius-panel)] font-sans font-medium transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  const isLinkVariant = variant === 'link-light' || variant === 'link-dark';

  return (
    <button
      type={type}
      className={cn(
        baseClasses,
        !isLinkVariant && sizeClasses[size],
        variantClasses[variant],
        fullWidth && 'w-full',
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

export interface ButtonLinkProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
  onClick,
  children,
}: ButtonLinkProps) {
  const isLinkVariant = variant === 'link-light' || variant === 'link-dark';

  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        baseClasses,
        !isLinkVariant && sizeClasses[size],
        variantClasses[variant],
        fullWidth && 'w-full',
        className
      )}
    >
      {children}
    </Link>
  );
}
