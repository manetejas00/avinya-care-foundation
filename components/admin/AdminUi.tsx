'use client';

import * as React from 'react';
import { AlertTriangle, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/format';

export function AdminPanel({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('min-w-0 rounded-card border border-line bg-white p-5 shadow-soft md:p-6', className)}
      {...props}
    />
  );
}

export function SearchField({
  value,
  onChange,
  placeholder = 'Search…',
  label = 'Search',
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
}) {
  return (
    <div className="relative w-full max-w-sm">
      <label htmlFor="admin-search" className="sr-only">
        {label}
      </label>
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
      <input
        id="admin-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="field-input h-11 rounded-full pl-10"
      />
    </div>
  );
}

export function PillTabs<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { id: T; label: string; count?: number }[];
  value: T;
  onChange: (value: T) => void;
  label: string;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
          className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-[0.83rem] font-semibold transition ${
            value === option.id
              ? 'border-navy-900 bg-navy-900 text-white'
              : 'border-line bg-white text-navy-800 hover:border-navy-900/35'
          }`}
        >
          {option.label}
          {typeof option.count === 'number' ? (
            <span
              className={`rounded-full px-1.5 text-[0.7rem] ${
                value === option.id ? 'bg-white/20 text-white' : 'bg-sand-100 text-muted'
              }`}
            >
              {option.count}
            </span>
          ) : null}
        </button>
      ))}
    </div>
  );
}

export function ConfirmButton({
  onConfirm,
  children = 'Delete',
  confirmLabel = 'Confirm delete',
  variant = 'outline',
  disabled,
  className,
}: {
  onConfirm: () => void | Promise<void>;
  children?: React.ReactNode;
  confirmLabel?: string;
  variant?: 'outline' | 'accent';
  disabled?: boolean;
  className?: string;
}) {
  const [armed, setArmed] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const timer = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const click = async () => {
    if (busy) return;
    if (!armed) {
      setArmed(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setArmed(false), 4000);
      return;
    }
    setBusy(true);
    try {
      await onConfirm();
    } finally {
      setBusy(false);
      setArmed(false);
    }
  };

  return (
    <Button
      type="button"
      variant={armed ? 'accent' : variant}
      size="sm"
      disabled={disabled || busy}
      aria-busy={busy}
      onClick={click}
      className={className}
    >
      {busy ? 'Working…' : armed ? confirmLabel : children}
    </Button>
  );
}

export function StatusPill({ status }: { status: string }) {
  const key = status.toLowerCase();
  const tone =
    ['paid', 'confirmed', 'completed', 'active', 'sent', 'ok', 'published'].includes(key)
      ? 'bg-green-50 text-green-800 border-green-100'
      : ['cancelled', 'failed', 'error', 'inactive'].includes(key)
        ? 'bg-red-50 text-red-800 border-red-200'
        : ['pending', 'rescheduled', 'partial'].includes(key)
          ? 'bg-orange-50 text-orange-700 border-orange-100'
          : 'bg-sand-100 text-navy-800 border-line';
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[0.72rem] font-bold uppercase tracking-[0.06em] ${tone}`}>
      {status || '—'}
    </span>
  );
}

export function AdminEmpty({ title, description }: { title: string; description?: string }) {
  return (
    <div className="rounded-card border border-dashed border-line bg-white p-10 text-center">
      <p className="font-display text-xl text-navy-900">{title}</p>
      {description ? <p className="mt-2 text-sm text-muted">{description}</p> : null}
    </div>
  );
}

export function AdminError({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-red-200 bg-red-50 p-5 text-sm text-red-800">
      <span className="inline-flex items-center gap-2">
        <AlertTriangle className="h-4 w-4" aria-hidden="true" /> {message}
      </span>
      {onRetry ? (
        <Button type="button" variant="outline" size="sm" onClick={onRetry}>
          Try again
        </Button>
      ) : null}
    </div>
  );
}

export function AdminTable({ children, caption }: { children: React.ReactNode; caption: string }) {
  return (
    <div className="max-w-full overflow-x-auto rounded-card border border-line bg-white shadow-soft">
      <table className="w-full min-w-[640px] border-collapse text-left text-[0.88rem]">
        <caption className="sr-only">{caption}</caption>
        {children}
      </table>
    </div>
  );
}

export function Th({ children, className }: { children?: React.ReactNode; className?: string }) {
  return (
    <th scope="col" className={cn('whitespace-nowrap border-b border-line bg-sand-50 px-4 py-3 text-[0.72rem] font-bold uppercase tracking-[0.1em] text-muted', className)}>
      {children}
    </th>
  );
}

export function Td({ children, className, title }: { children?: React.ReactNode; className?: string; title?: string }) {
  return (
    <td title={title} className={cn('border-b border-line/70 px-4 py-3 align-top text-ink', className)}>
      {children}
    </td>
  );
}

export function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 border-b border-line/60 py-2.5 last:border-b-0 sm:grid-cols-[9rem_1fr] sm:gap-3">
      <dt className="text-[0.78rem] font-bold uppercase tracking-[0.08em] text-muted">{label}</dt>
      <dd className="break-words text-[0.9rem] text-ink">{children || '—'}</dd>
    </div>
  );
}
