'use client';

import type { ReactNode } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { cn } from '@/lib/cn';

/**
 * Global Motion configuration enforcing user `prefers-reduced-motion` preferences
 * across the entire application.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export interface MotionRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Restrained scroll-entry glide.
 *
 * Strictly honors the Meridio brief's accessibility and motion rule:
 * content NEVER starts at opacity: 0 and NEVER depends on animation or
 * IntersectionObserver firing to become readable.
 */
export function MotionReveal({ children, delay = 0, className }: MotionRevealProps) {
  return (
    <motion.div
      initial={{ y: 10 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
