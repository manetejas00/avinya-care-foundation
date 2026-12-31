'use client';

import * as React from 'react';
import { useReducedMotion } from 'motion/react';

interface CounterProps {
  value: number;
  suffix?: string;
  label: string;
  dark?: boolean;
}

export function Counter({ value, suffix = '', label, dark = false }: CounterProps) {
  const [display, setDisplay] = React.useState(0);
  const ref = React.useRef<HTMLDivElement | null>(null);
  const started = React.useRef(false);
  const reduce = useReducedMotion();

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (reduce) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting) || started.current) return;
        started.current = true;
        const duration = 1100;
        const start = performance.now();
        const step = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(value * eased));
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [value, reduce]);

  return (
    <div ref={ref}>
      <div
        className={`font-display text-[clamp(2.6rem,5vw,4rem)] font-medium leading-none ${
          dark ? 'text-white' : 'text-navy-900'
        }`}
      >
        {display}
        <span className="text-orange-500">{suffix}</span>
      </div>
      <div
        className={`mt-2 text-[0.75rem] font-bold uppercase tracking-[0.16em] ${
          dark ? 'text-white/65' : 'text-muted'
        }`}
      >
        {label}
      </div>
    </div>
  );
}
