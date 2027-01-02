'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { cn } from '@/lib/format';
import { BRAND } from '@/content/brand';
import { waLink, type WhatsAppTopic } from '@/lib/whatsapp';

interface WhatsAppButtonProps {
  topic?: WhatsAppTopic;
  label?: string;
  variant?: 'primary' | 'outline' | 'link';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showIcon?: boolean;
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-[10px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2';

const variants: Record<NonNullable<WhatsAppButtonProps['variant']>, string> = {
  primary: 'bg-orange-500 text-white shadow-[0_6px_16px_rgba(242,107,15,.28)] hover:bg-orange-600',
  outline: 'border border-blue-700/30 bg-white text-blue-800 hover:border-orange-300 hover:bg-orange-50',
  link: 'text-blue-700 underline-offset-4 hover:underline',
};

const sizes: Record<NonNullable<WhatsAppButtonProps['size']>, string> = {
  sm: 'h-10 px-4 text-[0.84rem]',
  md: 'h-11 px-5 text-[0.9rem]',
  lg: 'h-13 px-6 text-[0.95rem]',
};

/**
 * Contextual WhatsApp button. Opens the official Foundation WhatsApp number with
 * the standard editable enquiry template and current page link.
 */
export function WhatsAppButton({
  topic = 'general',
  label = 'Chat on WhatsApp',
  variant = 'primary',
  size = 'md',
  className,
  showIcon = true,
}: WhatsAppButtonProps) {
  const pathname = usePathname();
  const pageUrl = React.useMemo(() => {
    if (typeof window !== 'undefined') return window.location.href;
    return `${BRAND.siteUrl}${pathname === '/' ? '/' : pathname}`;
  }, [pathname]);

  return (
    <a
      href={waLink(topic, pageUrl)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(base, variants[variant], sizes[size], className)}
      aria-label={`${label} on WhatsApp (opens an editable message in a new tab)`}
    >
      {showIcon ? <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" /> : null}
      {label}
    </a>
  );
}
