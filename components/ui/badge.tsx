import * as React from 'react';
import { cn } from '@/lib/format';

export function Badge({
  className,
  tone = 'navy',
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: 'navy' | 'green' | 'orange' | 'neutral' | 'onDark' }) {
  const tones: Record<string, string> = {
    navy: 'bg-orange-50 text-orange-700 border-orange-100',
    green: 'bg-[#eef8ec] text-[#2f8f28] border-[#abefc6]',
    orange: 'bg-orange-50 text-orange-700 border-orange-100',
    neutral: 'bg-[#f1f5f6] text-[#40565e] border-[#dee8ea]',
    onDark: 'bg-white/12 text-white border-white/20',
  };
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.76rem] font-bold leading-none',
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
