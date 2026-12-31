'use client';

import * as React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BRAND } from '@/content/brand';
import type { ValidationErrors } from '@/lib/validation';

export function ModalShell({
  title,
  description,
  kicker,
  children,
  wide = false,
}: {
  title: string;
  description: string;
  kicker?: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <DialogContent className={wide ? 'max-w-2xl' : 'max-w-lg'}>
      <div className="border-b border-line/80 bg-paper-50 px-6 pb-5 pt-6">
        <div className="mb-4 flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/logo-emblem.png" alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover" />
          {kicker ? <Badge tone="orange">{kicker}</Badge> : null}
        </div>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
      </div>
      <div className="overflow-y-auto px-6 py-6">{children}</div>
    </DialogContent>
  );
}

export function PrivacyNote() {
  return (
    <p className="text-[0.8rem] leading-relaxed text-muted">
      We use these details to respond to your request. Share only necessary information.{' '}
      <a href="/privacy" className="underline underline-offset-2 hover:text-navy-900">
        Read the privacy notice
      </a>
      .
    </p>
  );
}

export function SuccessPanel({
  title,
  message,
  reference,
  note,
  onClose,
  extra,
}: {
  title: string;
  message?: string;
  reference?: string;
  note?: string;
  onClose: () => void;
  extra?: React.ReactNode;
}) {
  return (
    <div role="status" className="text-center">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-3xl text-blue-700">
        ✓
      </div>
      <Badge tone="green">Request received</Badge>
      <h2 className="mt-3 font-extrabold text-[1.2rem] font-extrabold text-navy-900">{title}</h2>
      {message ? <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{message}</p> : null}
      {reference ? (
        <p className="mt-4 rounded-xl border border-line bg-paper-50 px-4 py-3 text-sm text-ink">
          Reference: <strong className="font-mono text-navy-900">{reference}</strong>
        </p>
      ) : null}
      {note ? <p className="mt-3 text-sm leading-relaxed text-muted">{note}</p> : null}
      {extra ? <div className="mt-5 space-y-3">{extra}</div> : null}
      <Button type="button" variant="primary" className="mt-6 w-full" onClick={onClose}>
        Return to website
      </Button>
    </div>
  );
}

export function ErrorPanel({
  message,
  onClose,
  onRetry,
}: {
  message: string;
  onClose: () => void;
  onRetry?: () => void;
}) {
  return (
    <div role="alert" className="text-center">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-red-200 bg-red-50 text-3xl text-red-700">
        !
      </div>
      <h2 className="font-extrabold text-[1.2rem] font-extrabold text-navy-900">Something went wrong</h2>
      <p className="mt-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-left text-sm leading-relaxed text-red-800">
        {message}
      </p>
      <p className="mt-4 text-sm text-muted">
        You can also call{' '}
        <a href={BRAND.phoneTel} className="font-semibold text-navy-900 underline underline-offset-2">
          {BRAND.phoneDisplay}
        </a>{' '}
        or email{' '}
        <a href={`mailto:${BRAND.email}`} className="font-semibold text-navy-900 underline underline-offset-2">
          {BRAND.email}
        </a>
        .
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        {onRetry ? (
          <Button type="button" variant="primary" className="flex-1" onClick={onRetry}>
            Try again
          </Button>
        ) : null}
        <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
          Close
        </Button>
      </div>
    </div>
  );
}

export type SubmitState =
  | { stage: 'form'; errors: ValidationErrors; submitting: boolean; formError?: string }
  | { stage: 'success'; response: Record<string, unknown> }
  | { stage: 'error'; message: string };

export function focusFirstError(errors: ValidationErrors, form: HTMLFormElement | null) {
  if (!form) return;
  const first = form.querySelector<HTMLElement>('[aria-invalid="true"]');
  first?.focus();
}
