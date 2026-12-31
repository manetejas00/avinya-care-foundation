import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/format';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] font-semibold transition-[transform,background-color,border-color,color,box-shadow] duration-150 ease-[var(--ease-expo)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60',
  {
    variants: {
      variant: {
        primary: 'bg-orange-500 text-white hover:bg-orange-600 shadow-[0_6px_16px_rgba(242,107,15,.28)]',
        accent: 'bg-orange-500 text-white hover:bg-orange-600 shadow-[0_6px_16px_rgba(242,107,15,.28)]',
        outline: 'border border-blue-700/40 bg-white text-blue-700 hover:border-blue-700 hover:bg-blue-50 hover:text-blue-800 shadow-[0_10px_24px_-18px_rgba(11,28,63,.45)]',
        ghost: 'border border-line bg-transparent text-ink hover:border-orange-200 hover:bg-orange-50 hover:text-navy-900',
        onDark: 'border border-white/35 bg-white/14 text-white hover:border-white/55 hover:bg-white/24',
        link: 'rounded-none p-0 text-blue-700 underline underline-offset-4 hover:text-blue-800',
      },
      size: {
        sm: 'h-9 px-3.5 text-[0.82rem]',
        md: 'h-11 px-4 text-[0.92rem]',
        lg: 'h-[52px] rounded-[14px] px-6 text-base',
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
