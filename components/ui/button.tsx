import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/format';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] font-semibold transition-[transform,background-color,border-color,color,box-shadow] duration-150 ease-[var(--ease-expo)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60',
  {
    variants: {
      variant: {
        primary: 'bg-forest-900 text-white hover:bg-forest-800 shadow-[0_10px_24px_-10px_rgba(13,42,32,.5)]',
        accent: 'bg-orange-700 text-white hover:bg-orange-800 shadow-[0_10px_24px_-10px_rgba(179,74,14,.55)]',
        outline: 'border border-forest-900/15 bg-white/70 text-forest-900 hover:border-forest-900/35 hover:bg-white',
        ghost: 'text-forest-900 hover:bg-forest-900/5',
        onDark: 'border border-white/25 bg-white/5 text-white hover:border-white/50 hover:bg-white/10',
        link: 'rounded-none p-0 text-sage-700 underline underline-offset-4 hover:text-forest-900',
      },
      size: {
        sm: 'h-9 px-4 text-[0.82rem]',
        md: 'h-11 px-5 text-[0.92rem]',
        lg: 'h-13 px-7 text-base',
        icon: 'h-11 w-11 shrink-0',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button';
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
