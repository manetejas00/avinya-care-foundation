import * as React from 'react';
import { cn } from '@/lib/format';

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: 'left' | 'center';
  dark?: boolean;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  dark = false,
  className,
  as: Tag = 'h2',
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl',
        className,
      )}
    >
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <Tag
        className={cn(
          'display-title mt-3',
          Tag === 'h1' ? 'text-[clamp(2.6rem,5.4vw,4.4rem)]' : 'text-[clamp(2rem,3.6vw,3rem)]',
        )}
      >
        {title}
      </Tag>
      {intro ? (
        <p
          className={cn(
            'mt-5 max-w-[62ch] text-[1.04rem] leading-relaxed',
            align === 'center' && 'mx-auto',
            dark ? 'text-white/75' : 'text-muted',
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
