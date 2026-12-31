'use client';

import * as React from 'react';
import { ArrowUpRight, Smartphone } from 'lucide-react';
import { BRAND } from '@/content/brand';
import { Button } from '@/components/ui/button';
import { Label, Select, Input, FieldError } from '@/components/ui/field';
import { buildUpiPaymentUri, sanitizeUpiReference } from '@/lib/donations';
import { formatCurrency } from '@/lib/format';

interface UpiPanelProps {
  withReference?: boolean;
  claim?: 'interest' | 'paid';
  onClaimChange?: (claim: 'interest' | 'paid') => void;
  reference?: string;
  onReferenceChange?: (value: string) => void;
  referenceError?: string;
  amount?: number;
  category?: string;
}

export function UpiPanel({
  withReference = false,
  claim = 'interest',
  onClaimChange,
  reference = '',
  onReferenceChange,
  referenceError,
  amount,
  category,
}: UpiPanelProps) {
  const [status, setStatus] = React.useState('');
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  const amountNumber = Number(amount);
  const hasAmount = Number.isFinite(amountNumber) && amountNumber >= 100 && amountNumber <= 10000000;
  const paymentNote = `AvinyaCare donation${category ? ` - ${category}` : ''}`;
  const upiLink = buildUpiPaymentUri(BRAND.upiId, hasAmount ? amountNumber : null, paymentNote);

  const copyUpi = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.upiId);
      setStatus('UPI ID copied.');
    } catch {
      inputRef.current?.select();
      setStatus('Select and copy the UPI ID above.');
    }
  };

  return (
    <section className="rounded-2xl border border-line bg-paper-50 p-5" aria-labelledby="upi-panel-title">
      <p className="eyebrow">Direct UPI payment</p>
      <h3 id="upi-panel-title" className="mt-1 font-extrabold text-[1.05rem] text-navy-900">
        Bring care closer.
      </h3>
      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/payments/avinya-upi-qr.png"
          width={148}
          height={147}
          alt="Scan to pay Avinya Care Foundation using any UPI app"
          className="h-auto w-36 shrink-0 rounded-xl border border-line bg-white p-2"
          loading="lazy"
        />
        <div className="min-w-0 flex-1 space-y-3">
          <p className="text-sm text-muted">
            Check the payee name in your app: <strong className="text-navy-900">AVINYA CARE FOUNDATION</strong>
          </p>
          <div>
            <Label htmlFor="upi-id-input">UPI ID</Label>
            <input
              id="upi-id-input"
              ref={inputRef}
              readOnly
              value={BRAND.upiId}
              className="field-input font-mono text-[0.9rem]"
              aria-label="Foundation UPI ID"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button asChild variant="primary" size="md" className="w-full sm:w-auto">
              <a href={upiLink} aria-label={hasAmount ? `Pay ${formatCurrency(amountNumber)} in your UPI app` : 'Open UPI app'}>
                <Smartphone className="h-4 w-4" aria-hidden="true" />
                {hasAmount ? `Pay ${formatCurrency(amountNumber)} in UPI app` : 'Open UPI app'}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <button
              type="button"
              onClick={copyUpi}
              className="inline-flex h-11 items-center rounded-[10px] border border-navy-900/20 bg-white px-4 text-sm font-semibold text-navy-900 transition-colors hover:bg-orange-50"
            >
              Copy UPI ID
            </button>
            <a
              href="/assets/payments/avinya-upi-payment-card.png"
              download
              className="inline-flex h-11 items-center text-sm font-semibold text-blue-700 underline underline-offset-4 hover:text-navy-900"
            >
              Download payment QR
            </a>
          </div>
          <p role="status" aria-live="polite" className="min-h-5 text-sm font-semibold text-blue-700">
            {status}
          </p>
        </div>
      </div>
      <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">
        On mobile, the pay button opens your UPI app with the payee{hasAmount ? ', amount' : ''} and note pre-filled. On
        desktop, scan the QR or copy the UPI ID — enter the amount in your app if it is not pre-filled. Confirm the amount
        and recipient before approving, and never share your UPI PIN or OTP. A payment reference is subject to bank
        verification.
      </p>

      {withReference ? (
        <div className="mt-5 space-y-4 border-t border-line pt-4">
          <div>
            <Label htmlFor="donor-payment-claim">Payment status</Label>
            <Select
              id="donor-payment-claim"
              name="payment_claim"
              value={claim}
              onChange={(event) => onClaimChange?.(event.target.value === 'paid' ? 'paid' : 'interest')}
            >
              <option value="interest">I will pay later — record my interest only</option>
              <option value="paid">I have already paid via UPI</option>
            </Select>
          </div>
          {claim === 'paid' ? (
            <div>
              <Label htmlFor="donor-transaction-id">UPI reference / UTR (12 digits) *</Label>
              <Input
                id="donor-transaction-id"
                name="transaction_id"
                inputMode="numeric"
                pattern="[0-9]{12}"
                maxLength={12}
                autoComplete="off"
                placeholder="12-digit UPI reference"
                value={reference}
                onChange={(event) => onReferenceChange?.(sanitizeUpiReference(event.target.value))}
                aria-invalid={referenceError ? 'true' : undefined}
                aria-describedby={referenceError ? 'donor-transaction-id-error' : undefined}
                required
              />
              <FieldError id="donor-transaction-id-error" message={referenceError} />
              <p className="mt-1 text-[0.8rem] text-muted">
                Copy the 12-digit reference from your successful UPI transaction. The team verifies it against the bank
                transaction before marking your donation as paid and issuing a receipt.
              </p>
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
