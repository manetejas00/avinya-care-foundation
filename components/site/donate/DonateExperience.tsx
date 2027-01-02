'use client';

import * as React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, Download, Printer, Share2, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FieldError, Input, Label, Select } from '@/components/ui/field';
import { UpiPanel } from '@/components/site/modals/UpiPanel';
import { submitForm } from '@/lib/api';
import { formatCurrency } from '@/lib/format';
import { validateDonation, type ValidationErrors } from '@/lib/validation';
import { BRAND } from '@/content/brand';
import { waLink } from '@/lib/whatsapp';
import { trackEvent } from '@/lib/analytics';

export interface DonateCampaignOption {
  id: string;
  title: string;
  category: string;
}

const PRESETS = [100, 300, 500, 1000, 2500, 5000];
const GENERAL_FUND = 'General Fund';

interface Props {
  campaigns: DonateCampaignOption[];
}

type Step = 1 | 2 | 3 | 4;

interface Confirmation {
  submissionId: string;
  amount: number;
  cause: string;
  claim: 'interest' | 'paid';
  reference: string;
  name: string;
  anonymous: boolean;
  confirmed: boolean;
}

function buildAcknowledgementHtml(info: Confirmation): string {
  const rows = [
    ['Reference', info.submissionId],
    ['Donor', info.anonymous ? 'Anonymous supporter' : info.name || 'Supporter'],
    ['Amount', formatCurrency(info.amount, { maximumFractionDigits: 2 })],
    ['Purpose', info.cause],
    ['Payment status', info.confirmed ? 'Verified' : info.claim === 'paid' ? 'UPI reference submitted · verification pending' : 'Interest recorded · payment pending'],
    ['UTR / UPI reference', info.reference || '—'],
    ['Date', new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })],
  ];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Acknowledgement ${info.submissionId} — ${BRAND.name}</title>
<style>body{font-family:Inter,Arial,sans-serif;color:#111c36;padding:40px;max-width:720px;margin:auto}h1{color:#0b1c3f;font-size:22px}p{line-height:1.6;font-size:14px}table{width:100%;border-collapse:collapse;margin:20px 0}td{border-bottom:1px solid #e8dfd5;padding:10px 8px;font-size:14px;vertical-align:top}td:first-child{color:#5c6678;width:34%;font-weight:600}.note{background:#fff4ea;border:1px solid #ffe9d6;padding:14px;border-radius:10px;font-size:13px;color:#7a3b12}</style></head>
<body><h1>${BRAND.name}</h1><p>${BRAND.slogan}</p><p>Donation acknowledgement</p>
<table>${rows.map(([label, value]) => `<tr><td>${label}</td><td>${String(value).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c] as string))}</td></tr>`).join('')}</table>
<p class="note">This is an acknowledgement from ${BRAND.name}, not an official tax receipt or 80G certificate. Payment confirmation depends on bank verification. Ask the foundation for current tax-exemption status and receipt eligibility. For queries call ${BRAND.phoneDisplay} or email ${BRAND.email}.</p>
<p>Registered office: ${BRAND.addressLine1}, ${BRAND.addressLine2}</p></body></html>`;
}

export function DonateExperience({ campaigns }: Props) {
  const params = useSearchParams();
  const presetAmount = React.useMemo(() => {
    const raw = params.get('amount');
    if (!raw) return null;
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed >= 100 && parsed <= 10000000 ? parsed : null;
  }, [params]);

  const initialTitle = React.useMemo(() => {
    const key = params.get('campaign') || params.get('cause');
    if (!key) return '';
    const match = campaigns.find(
      (campaign) =>
        campaign.id === key ||
        campaign.category === key ||
        campaign.title.toLowerCase() === key.toLowerCase(),
    );
    return match ? match.title : key;
  }, [campaigns, params]);

  const [step, setStep] = React.useState<Step>(1);
  const [preset, setPreset] = React.useState<number | null>(
    presetAmount && PRESETS.includes(presetAmount) ? presetAmount : presetAmount ? null : 1000,
  );
  const [customMode, setCustomMode] = React.useState(Boolean(presetAmount && !PRESETS.includes(presetAmount)));
  const [customAmount, setCustomAmount] = React.useState(presetAmount && !PRESETS.includes(presetAmount) ? String(presetAmount) : '');
  const [cause, setCause] = React.useState(initialTitle || GENERAL_FUND);
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [anonymous, setAnonymous] = React.useState(false);
  const [claim, setClaim] = React.useState<'interest' | 'paid'>('interest');
  const [reference, setReference] = React.useState('');
  const [errors, setErrors] = React.useState<ValidationErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [serverError, setServerError] = React.useState('');
  const [confirmation, setConfirmation] = React.useState<Confirmation | null>(null);
  const topRef = React.useRef<HTMLDivElement | null>(null);

  const amount = customMode ? Number(customAmount) : Number(preset ?? 0);
  const amountValid = Number.isFinite(amount) && amount >= 100 && amount <= 10000000;

  const payload = React.useMemo(
    () => ({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      pan: '',
      amount,
      category: cause,
      interest: cause,
      frequency: 'one-time' as const,
      payment_status: 'PENDING' as const,
      payment_claim: claim,
      transaction_id: claim === 'paid' ? reference.trim() : '',
      is_anonymous: anonymous,
    }),
    [name, email, phone, amount, cause, claim, reference, anonymous],
  );

  const goTo = (next: Step) => {
    setServerError('');
    setStep(next);
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  const validateStep = (target: Step): ValidationErrors => {
    if (target <= 1) {
      const next: ValidationErrors = {};
      if (!cause.trim()) next.category = 'Select the project or fund you would like to support.';
      if (!amountValid) next.amount = 'Enter an amount between ₹100 and ₹1,00,00,000.';
      return next;
    }
    if (target <= 2) {
      const full = validateDonation(payload);
      const relevant: ValidationErrors = {};
      for (const key of ['name', 'email', 'phone', 'transaction_id', 'payment_claim']) {
        if (full[key]) relevant[key] = full[key];
      }
      return relevant;
    }
    return {};
  };

  const nextFrom = (current: Step) => {
    const nextErrors = validateStep(current);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      requestAnimationFrame(() => topRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    goTo((current + 1) as Step);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    const fullErrors = validateDonation(payload);
    setErrors(fullErrors);
    if (Object.keys(fullErrors).length) {
      setServerError('Please review the highlighted fields before submitting.');
      goTo(fullErrors.name || fullErrors.email || fullErrors.phone || fullErrors.transaction_id ? 2 : 1);
      return;
    }
    setSubmitting(true);
    setServerError('');
    try {
      const response = await submitForm('donation', payload);
      if (response.status !== 'ok') throw new Error(response.message || 'Server response error');
      const paymentStatus = String(response.paymentStatus || 'PENDING').toUpperCase();
      const confirmed = ['SUCCESS', 'CONFIRMED', 'PAID'].includes(paymentStatus);
      setConfirmation({
        submissionId: String(response.submissionId || ''),
        amount,
        cause,
        claim,
        reference: reference.trim(),
        name: name.trim(),
        anonymous,
        confirmed,
      });
      if (confirmed) trackEvent('donation_completed');
      try {
        window.dispatchEvent(
          new CustomEvent(confirmed ? 'avinya:donation_success' : 'avinya:donation_submitted', {
            detail: {
              id: response.submissionId,
              name: anonymous ? 'Anonymous Donor' : name || 'Anonymous Supporter',
              amount,
              cause,
            },
          }),
        );
      } catch {
        /* ignore */
      }
      goTo(4);
    } catch (error) {
      setServerError(error instanceof Error ? error.message : 'Could not submit your donation details. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const downloadAcknowledgement = () => {
    if (!confirmation) return;
    const blob = new Blob([buildAcknowledgementHtml(confirmation)], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `avinya-donation-acknowledgement-${confirmation.submissionId || 'reference'}.html`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const printAcknowledgement = () => {
    if (!confirmation) return;
    const popup = window.open('', '_blank', 'width=760,height=820');
    if (!popup) return;
    popup.document.write(buildAcknowledgementHtml(confirmation));
    popup.document.close();
    popup.focus();
    popup.print();
  };

  const shareMessage = confirmation
    ? `I supported ${BRAND.name} (${formatCurrency(confirmation.amount, { maximumFractionDigits: 0 })}) towards ${confirmation.cause}. ${BRAND.slogan}`
    : '';
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(`${shareMessage} https://avinyacarefoundation.org/donate`)}`;

  if (step === 4 && confirmation) {
    return (
      <div ref={topRef} className="rounded-card border border-line bg-white p-6 shadow-soft md:p-9">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#eef8ec] text-[#2f8f28]">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-center text-[clamp(1.75rem,1.3rem+1.8vw,2.5rem)] font-extrabold text-navy-900">
          Thank you for standing with us
        </h2>
        <p className="mx-auto mt-2 max-w-[54ch] text-center text-[0.95rem] leading-relaxed text-muted">
          {confirmation.claim === 'paid'
            ? 'We received your UPI reference. The team verifies it against the bank transaction before marking your donation as paid.'
            : 'Your donation interest has been recorded. No payment has been received yet — you can pay now using the UPI details below.'}
        </p>

        <dl className="mx-auto mt-6 max-w-lg divide-y divide-line rounded-xl border border-line bg-paper-50 px-5 text-sm">
          {[
            ['Reference', confirmation.submissionId],
            ['Donor', confirmation.anonymous ? 'Anonymous supporter' : confirmation.name],
            ['Amount', formatCurrency(confirmation.amount, { maximumFractionDigits: 2 })],
            ['Purpose', confirmation.cause],
            ['Payment', confirmation.confirmed ? 'Verified' : confirmation.claim === 'paid' ? `UPI reference ${confirmation.reference} · pending verification` : 'Interest only · not paid yet'],
            ['Status', confirmation.confirmed ? 'Confirmed' : 'Pending verification'],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 py-2.5">
              <dt className="font-semibold text-muted">{label}</dt>
              <dd className="text-right font-semibold text-navy-900">{value}</dd>
            </div>
          ))}
        </dl>

        {confirmation.claim === 'interest' || !confirmation.confirmed ? (
          <div className="mt-4 rounded-xl border border-orange-100 bg-orange-50 px-4 py-3 text-[0.84rem] leading-relaxed text-orange-800">
            UPI ID: <strong className="break-all font-mono">{BRAND.upiId}</strong> · Payee: {BRAND.name}. This acknowledgement is not a payment receipt.
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <Button type="button" variant="primary" onClick={downloadAcknowledgement}>
            <Download className="h-4 w-4" aria-hidden="true" /> Download acknowledgement
          </Button>
          <Button type="button" variant="outline" onClick={printAcknowledgement}>
            <Printer className="h-4 w-4" aria-hidden="true" /> Print
          </Button>
          <Button asChild variant="ghost">
            <a href={shareUrl} target="_blank" rel="noopener noreferrer">
              <Share2 className="h-4 w-4" aria-hidden="true" /> Share on WhatsApp
            </a>
          </Button>
        </div>

        <div className="mt-6 rounded-xl border border-line bg-paper-50 p-5 text-center text-sm text-muted">
          <p className="font-semibold text-navy-900">Every contribution helps us build awareness, early-screening support and care navigation.</p>
          <p className="mt-1">
            Want to do more?{' '}
            <a href={waLink('volunteer')} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 underline underline-offset-4">
              Volunteer with us
            </a>{' '}
            or{' '}
            <Link href="/crowdfunding" className="font-semibold text-blue-700 underline underline-offset-4">
              explore community projects
            </Link>
            .
          </p>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild variant="outline">
            <Link href="/">Back to home</Link>
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setConfirmation(null);
              setReference('');
              setErrors({});
              goTo(1);
            }}
          >
            Make another contribution
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div ref={topRef} className="rounded-card border border-line bg-white p-5 shadow-soft md:p-8">
      <ol className="mb-6 grid grid-cols-3 gap-1.5 text-[0.72rem] font-semibold sm:gap-2 sm:text-[0.78rem]" aria-label="Donation steps">
        {[
          [1, 'Cause & amount'],
          [2, 'Your details'],
          [3, 'Review & submit'],
        ].map(([value, label]) => {
          const active = step === value;
          const done = step > (value as number);
          return (
            <li key={value} aria-current={active ? 'step' : undefined} className="min-w-0">
              <span
                className={`flex min-h-11 items-center gap-1.5 rounded-[10px] border px-2 py-2 sm:gap-2 sm:px-3 ${
                  active
                    ? 'border-orange-500 bg-orange-50 text-navy-900'
                    : done
                      ? 'border-[#abefc6] bg-[#eef8ec] text-[#2f8f28]'
                      : 'border-line bg-paper-50 text-muted'
                }`}
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[0.7rem] font-extrabold shadow-sm">{value}</span>
                <span className="min-w-0 whitespace-normal leading-tight">{label}</span>
              </span>
            </li>
          );
        })}
      </ol>

      {serverError ? (
        <p role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
          {serverError}
        </p>
      ) : null}

      {step === 1 ? (
        <div className="space-y-6">
          <div>
            <span className="field-label" id="donate-amount-label">Donation amount *</span>
            <div className="mt-1 grid grid-cols-3 gap-2 sm:grid-cols-6" role="group" aria-labelledby="donate-amount-label">
              {PRESETS.map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={!customMode && preset === value}
                  onClick={() => { setCustomMode(false); setPreset(value); setErrors((e) => ({ ...e, amount: '' })); }}
                  className={`h-11 rounded-[10px] border text-sm font-bold transition-colors ${
                    !customMode && preset === value
                      ? 'border-orange-500 bg-orange-500 text-white'
                      : 'border-line bg-white text-navy-900 hover:border-orange-200 hover:bg-orange-50'
                  }`}
                >
                  ₹{value.toLocaleString('en-IN')}
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-pressed={customMode}
              onClick={() => { setCustomMode(true); if (!customAmount) setCustomAmount(String(preset ?? 1500)); }}
              className={`mt-2 h-10 w-full rounded-[10px] border text-sm font-bold transition-colors ${
                customMode ? 'border-orange-500 bg-orange-50 text-navy-900' : 'border-line bg-white text-navy-900 hover:border-orange-200'
              }`}
            >
              Custom amount
            </button>
            {customMode ? (
              <div className="mt-3">
                <Label htmlFor="donate-custom-amount">Custom amount (₹)</Label>
                <Input
                  id="donate-custom-amount"
                  type="number"
                  min={100}
                  max={10000000}
                  step={1}
                  inputMode="numeric"
                  value={customAmount}
                  onChange={(event) => setCustomAmount(event.target.value)}
                  aria-invalid={errors.amount ? 'true' : undefined}
                  aria-describedby={errors.amount ? 'donate-custom-amount-error' : undefined}
                />
                <FieldError id="donate-custom-amount-error" message={errors.amount} />
              </div>
            ) : errors.amount ? (
              <FieldError id="donate-amount-error" message={errors.amount} />
            ) : null}
          </div>

          <div>
            <Label htmlFor="donate-cause">Choose a cause *</Label>
            <Select
              id="donate-cause"
              value={cause}
              onChange={(event) => setCause(event.target.value)}
              aria-invalid={errors.category ? 'true' : undefined}
              aria-describedby={errors.category ? 'donate-cause-error' : undefined}
            >
              <option value={GENERAL_FUND}>General Fund — where needed most</option>
              {campaigns.filter((c) => c.category !== GENERAL_FUND).map((campaign) => (
                <option key={campaign.id} value={campaign.category}>
                  {campaign.title}
                </option>
              ))}
              {initialTitle && !campaigns.some((c) => c.category === initialTitle) && initialTitle !== GENERAL_FUND ? (
                <option value={initialTitle}>{initialTitle}</option>
              ) : null}
            </Select>
            <FieldError id="donate-cause-error" message={errors.category} />
            <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">
              One-time contribution. Project proposals require confirmation of budget, scope and payment arrangements with
              the team before funds are used.
            </p>
          </div>

          <div className="flex justify-end">
            <Button type="button" variant="primary" size="lg" onClick={() => nextFrom(1)}>
              Continue <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="donate-name">Full name *</Label>
              <Input
                id="donate-name"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-invalid={errors.name ? 'true' : undefined}
                aria-describedby={errors.name ? 'donate-name-error' : undefined}
              />
              <FieldError id="donate-name-error" message={errors.name} />
            </div>
            <div>
              <Label htmlFor="donate-email">Email address *</Label>
              <Input
                id="donate-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={errors.email ? 'true' : undefined}
                aria-describedby={errors.email ? 'donate-email-error' : undefined}
              />
              <FieldError id="donate-email-error" message={errors.email} />
            </div>
          </div>
          <div>
            <Label htmlFor="donate-phone">Phone number *</Label>
            <Input
              id="donate-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              aria-invalid={errors.phone ? 'true' : undefined}
              aria-describedby={errors.phone ? 'donate-phone-error' : undefined}
            />
            <FieldError id="donate-phone-error" message={errors.phone} />
          </div>

          <label className="flex items-start gap-3 rounded-xl border border-line bg-white p-4">
            <input
              type="checkbox"
              className="mt-0.5 h-5 w-5 accent-[var(--color-blue-600)]"
              checked={anonymous}
              onChange={(event) => setAnonymous(event.target.checked)}
            />
            <span className="text-sm">
              <strong className="block text-navy-900">Donate anonymously</strong>
              <span className="text-muted">We use your name only for communication and do not publish donor identities on this website.</span>
            </span>
          </label>

          <UpiPanel
            withReference
            amount={amountValid ? amount : undefined}
            category={cause}
            claim={claim}
            onClaimChange={setClaim}
            reference={reference}
            onReferenceChange={setReference}
            referenceError={errors.transaction_id}
          />

          <div className="flex flex-wrap justify-between gap-3">
            <Button type="button" variant="ghost" onClick={() => goTo(1)}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
            </Button>
            <Button type="button" variant="primary" size="lg" onClick={() => nextFrom(2)}>
              Review donation <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      ) : null}

      {step === 3 ? (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <h2 className="text-[1.05rem] font-extrabold text-navy-900">Review your donation</h2>
            <dl className="mt-3 divide-y divide-line rounded-xl border border-line bg-paper-50 px-5 text-sm">
              {[
                ['Amount', formatCurrency(amount, { maximumFractionDigits: 2 })],
                ['Cause', cause],
                ['Donor', anonymous ? 'Anonymous supporter' : name],
                ['Email', email.trim().toLowerCase()],
                ['Phone', phone.trim()],
                ['Payment', claim === 'paid' ? `Paid by UPI · UTR ${reference}` : 'Interest only — pay later via UPI'],
              ].map(([label, value]) => (
                <div key={label} className="flex flex-wrap justify-between gap-2 py-2.5">
                  <dt className="font-semibold text-muted">{label}</dt>
                  <dd className="break-all text-right font-semibold text-navy-900">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-[0.84rem] leading-relaxed text-blue-900">
            <p className="flex items-start gap-2">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                This form submits your details to the foundation securely. We never ask for card numbers, UPI PIN or OTP.
                {claim === 'paid'
                  ? ' UPI references are verified against the bank transaction by the team before the donation is marked paid.'
                  : ' No payment is collected on this page; it only records your interest to donate.'}{' '}
                This is not a payment receipt or an 80G tax certificate. Ask the foundation for current tax-exemption
                status and receipt eligibility.
              </span>
            </p>
          </div>

          <div className="flex flex-wrap justify-between gap-3">
            <Button type="button" variant="ghost" onClick={() => goTo(2)} disabled={submitting}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Edit details
            </Button>
            <Button type="submit" variant="primary" size="lg" disabled={submitting} aria-busy={submitting}>
              {submitting
                ? 'Submitting…'
                : claim === 'paid'
                  ? 'Submit UPI payment reference'
                  : 'Record donation interest'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </form>
      ) : null}
    </div>
  );
}
