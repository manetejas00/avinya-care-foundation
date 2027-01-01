import * as React from 'react';
import { cn } from '@/lib/format';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Kept for API compatibility — no animation is applied. */
  delay?: number;
  /** Kept for API compatibility — no animation is applied. */
  y?: number;
}

/**
 * Static, motion-free wrapper. Scroll-triggered animations were removed so
 * content is always rendered immediately (accessible by default, no JS needed).
 */
export function Reveal({ children, className }: RevealProps) {
  return <div className={cn(className)}>{children}</div>;
}

interface HeroRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Kept for API compatibility — no animation is applied. */
  delay?: number;
}

export function HeroReveal({ children, className }: HeroRevealProps) {
  return <div className={className}>{children}</div>;
}
