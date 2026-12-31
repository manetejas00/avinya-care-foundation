import * as React from 'react';
import { cn } from '@/lib/format';

export function Badge({
  className,
  tone = 'navy',
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: 'navy' | 'green' | 'orange' | 'neutral' | 'onDark' }) {
  const tones: Record<string, string> = {
    navy: 'bg-forest-50 text-forest-800 border-forest-100',
    green: 'bg-sage-50 text-sage-800 border-sage-100',
    orange: 'bg-orange-50 text-orange-700 border-orange-100',
    neutral: 'bg-white text-muted border-line',
    onDark: 'bg-white/10 text-white border-white/20',
  };
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[0.75rem] font-semibold',
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
