import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number, options?: { maximumFractionDigits?: number }): string {
  return `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: options?.maximumFractionDigits ?? 2 }).format(Number(value) || 0)}`;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-IN').format(Number(value) || 0);
}

export function formatDate(value?: string | null): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
}

export function todayISO(): string {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
}

export function shareOnWhatsApp(text: string) {
  if (typeof window === 'undefined') return;
  const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}
