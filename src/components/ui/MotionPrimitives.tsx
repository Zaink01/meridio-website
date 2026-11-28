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
 * Restrained scroll-entry reveal. Never hides content permanently and gracefully
 * degrades to static render under reduced motion.
 */
export function MotionReveal({ children, delay = 0, className }: MotionRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
