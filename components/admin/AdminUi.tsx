'use client';

import * as React from 'react';
import { AlertTriangle, ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Download, Search } from 'lucide-react';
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
        className="field-input h-11 rounded-[10px] pl-10"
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
          className={`inline-flex h-10 items-center gap-1.5 rounded-[10px] border px-4 text-[0.83rem] font-semibold transition ${
            value === option.id
              ? 'border-navy-900 bg-navy-900 text-white'
              : 'border-line bg-white text-navy-800 hover:border-navy-900/35'
          }`}
        >
          {option.label}
          {typeof option.count === 'number' ? (
            <span
              className={`rounded-md px-1.5 text-[0.7rem] ${
                value === option.id ? 'bg-white/20 text-white' : 'bg-paper-100 text-muted'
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
    ['paid', 'confirmed', 'completed', 'active', 'sent', 'ok', 'published', 'delivered'].includes(key)
      ? 'bg-[#eef8ec] text-[#2f8f28] border-[#abefc6]'
      : ['cancelled', 'failed', 'error', 'inactive'].includes(key)
        ? 'bg-red-50 text-red-800 border-red-200'
        : ['pending', 'rescheduled', 'partial'].includes(key)
          ? 'bg-orange-50 text-orange-700 border-orange-100'
          : 'bg-paper-100 text-navy-800 border-line';
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[0.76rem] font-bold ${tone}`}>
      {status || '—'}
    </span>
  );
}

export function AdminEmpty({ title, description }: { title: string; description?: string }) {
  return (
    <div className="rounded-card border border-dashed border-line bg-white p-10 text-center">
      <p className="text-lg font-extrabold text-navy-900">{title}</p>
      {description ? <p className="mx-auto mt-2 max-w-md text-sm text-muted">{description}</p> : null}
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
    <th scope="col" className={cn('whitespace-nowrap border-b border-line bg-paper-50 px-4 py-3 text-[0.78rem] font-bold text-muted', className)}>
      {children}
    </th>
  );
}

export type SortState = { key: string; dir: 'asc' | 'desc' } | null;

export function useSortedRows<T>(
  rows: T[],
  accessors: Record<string, (row: T) => string | number>,
  initial: SortState = null,
): { sorted: T[]; sort: SortState; toggleSort: (key: string) => void; setSort: (state: SortState) => void } {
  const [sort, setSort] = React.useState<SortState>(initial);
  const sorted = React.useMemo(() => {
    if (!sort) return rows;
    const getter = accessors[sort.key];
    if (!getter) return rows;
    const copy = [...rows];
    copy.sort((a, b) => {
      const av = getter(a);
      const bv = getter(b);
      let result = 0;
      if (typeof av === 'number' && typeof bv === 'number') result = av - bv;
      else result = String(av ?? '').localeCompare(String(bv ?? ''), undefined, { numeric: true, sensitivity: 'base' });
      return sort.dir === 'asc' ? result : -result;
    });
    return copy;
  }, [rows, sort, accessors]);

  const toggleSort = React.useCallback((key: string) => {
    setSort((current) =>
      current?.key === key ? { key, dir: current.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' },
    );
  }, []);

  return { sorted, sort, toggleSort, setSort };
}

export function SortableTh({
  label,
  sortKey,
  sort,
  onSort,
  className,
}: {
  label: React.ReactNode;
  sortKey: string;
  sort: SortState;
  onSort: (key: string) => void;
  className?: string;
}) {
  const active = sort?.key === sortKey;
  const ariaSort = active ? (sort?.dir === 'asc' ? 'ascending' : 'descending') : 'none';
  return (
    <th scope="col" aria-sort={ariaSort} className={cn('whitespace-nowrap border-b border-line bg-paper-50 px-4 py-3 text-[0.78rem] font-bold text-muted', className)}>
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className="inline-flex items-center gap-1 rounded text-left hover:text-navy-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        {label}
        {active ? (
          sort?.dir === 'asc' ? (
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          )
        ) : (
          <ArrowUpDown className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
        )}
      </button>
    </th>
  );
}

export function Pagination({
  page,
  pageCount,
  total,
  pageSize,
  onPageChange,
}: {
  page: number;
  pageCount: number;
  total: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}) {
  if (total === 0) return null;
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(total, page * pageSize);
  return (
    <nav aria-label="Table pagination" className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[0.82rem] text-muted">
      <p>
        Showing <strong className="text-navy-900">{start}–{end}</strong> of <strong className="text-navy-900">{total}</strong>
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="inline-flex h-9 items-center gap-1 rounded-[10px] border border-line bg-white px-3 font-semibold text-navy-900 transition-colors hover:border-navy-900/35 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Previous
        </button>
        <span className="px-1 font-semibold text-navy-900">
          Page {page} of {pageCount}
        </span>
        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= pageCount}
          className="inline-flex h-9 items-center gap-1 rounded-[10px] border border-line bg-white px-3 font-semibold text-navy-900 transition-colors hover:border-navy-900/35 disabled:cursor-not-allowed disabled:opacity-45"
        >
          Next <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}

function csvEscape(value: unknown): string {
  const text = value === null || value === undefined ? '' : String(value);
  return `"${text.replace(/"/g, '""').replace(/\r?\n/g, ' ')}"`;
}

export function ExportCsvButton<T>({
  rows,
  columns,
  filename,
  disabled,
}: {
  rows: T[];
  columns: { label: string; value: (row: T) => unknown }[];
  filename: string;
  disabled?: boolean;
}) {
  const download = () => {
    const lines = [columns.map((column) => csvEscape(column.label)).join(',')];
    rows.forEach((row) => {
      lines.push(columns.map((column) => csvEscape(column.value(row))).join(','));
    });
    const blob = new Blob([`\uFEFF${lines.join('\r\n')}`], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <button
      type="button"
      onClick={download}
      disabled={disabled || rows.length === 0}
      className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-line bg-white px-3.5 text-[0.82rem] font-semibold text-navy-900 transition-colors hover:border-orange-200 hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-45"
    >
      <Download className="h-4 w-4" aria-hidden="true" /> Export CSV
    </button>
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
      <dt className="text-[0.85rem] font-semibold text-muted">{label}</dt>
      <dd className="break-words text-[0.9rem] text-ink">{children || '—'}</dd>
    </div>
  );
}
