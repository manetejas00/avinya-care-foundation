'use client';

import * as React from 'react';
import { BRAND } from '@/content/brand';
import { Label, Select, Input, FieldError } from '@/components/ui/field';

interface UpiPanelProps {
  withReference?: boolean;
  claim?: 'interest' | 'paid';
  onClaimChange?: (claim: 'interest' | 'paid') => void;
  reference?: string;
  onReferenceChange?: (value: string) => void;
  referenceError?: string;
}

export function UpiPanel({
  withReference = false,
  claim = 'interest',
  onClaimChange,
  reference = '',
  onReferenceChange,
  referenceError,
}: UpiPanelProps) {
  const [status, setStatus] = React.useState('');
  const inputRef = React.useRef<HTMLInputElement | null>(null);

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
      <h3 id="upi-panel-title" className="mt-1 font-display text-xl text-forest-900">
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
            Check the payee name in your app: <strong className="text-forest-900">AVINYA CARE FOUNDATION</strong>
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
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={copyUpi}
              className="inline-flex h-10 items-center rounded-[10px] border border-forest-900/20 bg-white px-4 text-sm font-semibold text-forest-900 hover:bg-paper-100"
            >
              Copy UPI ID
            </button>
            <a
              href="/assets/payments/avinya-upi-payment-card.png"
              download
              className="text-sm font-semibold text-sage-700 underline underline-offset-4 hover:text-forest-900"
            >
              Download payment QR
            </a>
          </div>
          <p role="status" aria-live="polite" className="min-h-5 text-sm font-semibold text-sage-700">
            {status}
          </p>
        </div>
      </div>
      <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">
        Pay using your UPI app. Confirm the amount and recipient before approving. Never share your UPI PIN or OTP. A
        payment reference is subject to bank verification.
      </p>

      {withReference ? (
        <div className="mt-5 space-y-4 border-t border-line pt-4">
          <div>
            <Label htmlFor="donor-payment-claim">Payment details</Label>
            <Select
              id="donor-payment-claim"
              name="payment_claim"
              value={claim}
              onChange={(event) => onClaimChange?.(event.target.value === 'paid' ? 'paid' : 'interest')}
            >
              <option value="interest">Donation interest only — not paid yet</option>
              <option value="paid">I have paid by UPI</option>
            </Select>
          </div>
          {claim === 'paid' ? (
            <div>
              <Label htmlFor="donor-transaction-id">12-digit UPI reference / UTR *</Label>
              <Input
                id="donor-transaction-id"
                name="transaction_id"
                inputMode="numeric"
                pattern="[0-9]{12}"
                maxLength={12}
                autoComplete="off"
                placeholder="12-digit UPI reference"
                value={reference}
                onChange={(event) => onReferenceChange?.(event.target.value.replace(/\D/g, '').slice(0, 12))}
                aria-invalid={referenceError ? 'true' : undefined}
                aria-describedby={referenceError ? 'donor-transaction-id-error' : undefined}
              />
              <FieldError id="donor-transaction-id-error" message={referenceError} />
              <p className="mt-1 text-[0.8rem] text-muted">
                Copy the 12-digit reference from your successful bank transaction. We verify receipt before issuing a
                paid receipt.
              </p>
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
