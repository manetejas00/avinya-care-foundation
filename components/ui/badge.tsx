import * as React from 'react';
import { cn } from '@/lib/format';

export function Badge({
  className,
  tone = 'navy',
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: 'navy' | 'green' | 'orange' | 'neutral' | 'onDark' }) {
  const tones: Record<string, string> = {
    navy: 'bg-navy-50 text-navy-800 border-navy-100',
    green: 'bg-green-50 text-green-800 border-green-100',
    orange: 'bg-orange-50 text-orange-700 border-orange-100',
    neutral: 'bg-white text-muted border-line',
    onDark: 'bg-white/10 text-white border-white/20',
  };
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.72rem] font-bold uppercase tracking-[0.1em]',
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
