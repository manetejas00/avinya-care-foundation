'use client';

import * as React from 'react';
import { cn } from '@/lib/format';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Scroll reveal that is progressively enhanced: content is visible by default
 * (SSR, no-JS, reduced motion). On mount, elements below the fold are hidden and
 * revealed by an IntersectionObserver with a CSS transition; in-view elements are
 * left untouched so there is no flash.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;

    node.classList.add('reveal-init');
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          node.style.transitionDelay = delay ? `${delay}s` : '';
          node.classList.add('reveal-in');
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -48px 0px', threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={cn('reveal', className)}>
      {children}
    </div>
  );
}

interface HeroRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Entrance animation driven by CSS keyframes so the server-rendered markup is
 * visible even before hydration (and with JavaScript disabled).
 */
export function HeroReveal({ children, className, delay = 0 }: HeroRevealProps) {
  return (
    <div className={cn('hero-enter', className)} style={delay ? { animationDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}
