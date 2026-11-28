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
    'bg-[var(--accent-primary)] text-white hover:bg-[var(--accent-primary-hover)] border border-transparent',
  'secondary-light':
    'bg-[var(--surface-dark)] text-[var(--text-on-dark)] hover:bg-[var(--surface-dark-elevated)] border border-transparent',
  'secondary-dark':
    'bg-[var(--surface-light)] text-[var(--text-on-light)] hover:bg-[var(--surface-sand)] border border-transparent',
  'outline-light':
    'bg-transparent text-[var(--text-on-light)] border border-[var(--border-light)] hover:border-[var(--text-on-light)] hover:bg-[var(--surface-sand)]',
  'outline-dark':
    'bg-transparent text-[var(--text-on-dark)] border border-[var(--border-dark)] hover:border-[var(--text-on-dark-muted)] hover:bg-[var(--surface-dark-elevated)]',
  'link-light':
    'bg-transparent text-[var(--text-on-light)] underline underline-offset-4 decoration-[var(--border-light)] hover:decoration-[var(--text-on-light)] px-0 min-h-0 rounded-none',
  'link-dark':
    'bg-transparent text-[var(--text-on-dark)] underline underline-offset-4 decoration-[var(--border-dark)] hover:decoration-[var(--text-on-dark)] px-0 min-h-0 rounded-none',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[2.5rem] px-4 py-2 text-sm',
  md: 'min-h-[2.75rem] px-6 py-2.5 text-[0.9375rem]', // >= 44px touch target
  lg: 'min-h-[3.125rem] px-7 py-3 text-base',
};

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-full font-sans font-medium transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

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
