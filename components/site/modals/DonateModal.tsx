'use client';

import * as React from 'react';
import { Dialog } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label, Input, Select, FieldError } from '@/components/ui/field';
import { submitForm, ApiError } from '@/lib/api';
import { formatCurrency } from '@/lib/format';
import { validateDonation, type ValidationErrors } from '@/lib/validation';
import { trackEvent } from '@/lib/analytics';
import { ModalShell, SuccessPanel, ErrorPanel, PrivacyNote, focusFirstError } from '@/components/site/modals/modal-shell';
import { UpiPanel } from '@/components/site/modals/UpiPanel';
import { BRAND } from '@/content/brand';

const PRESETS = [500, 1000, 2500, 5000, 10000];

const PROJECTS = [
  { value: 'Mobile Medical Ambulance', label: 'Mobile Medical Ambulance (proposed)' },
  { value: 'Multi-Speciality Hospital', label: 'Virar Multi-Speciality Hospital (proposed)' },
  { value: 'Children Care Hospital', label: 'Children Care Hospital & NICU (proposed)' },
  { value: 'Free Dialysis Center', label: 'Dialysis Centre (proposed; charges unconfirmed)' },
  { value: 'Mega Health Camp', label: 'Our Health Camps (Mega Health & Screening Camp)' },
  { value: 'General Fund', label: 'General NGO fund (where needed most)' },
];

interface DonateModalProps {
  onClose: () => void;
  initialAmount?: number;
  initialCategory?: string;
}

type State =
  | { stage: 'form' }
  | {
      stage: 'success';
      submissionId: string;
      paymentStatus: string;
      greeting?: string;
      confirmed: boolean;
      claim: 'interest' | 'paid';
      amount: number;
      reference: string;
    }
  | { stage: 'error'; message: string };

export function DonateModal({ onClose, initialAmount = 1000, initialCategory }: DonateModalProps) {
  const [amount, setAmount] = React.useState<number>(initialAmount || 1000);
  const [customMode, setCustomMode] = React.useState(false);
  const [customAmount, setCustomAmount] = React.useState('');
  const [category, setCategory] = React.useState(initialCategory || '');
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [anonymous, setAnonymous] = React.useState(false);
  const [claim, setClaim] = React.useState<'interest' | 'paid'>('interest');
  const [reference, setReference] = React.useState('');
  const [errors, setErrors] = React.useState<ValidationErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [state, setState] = React.useState<State>({ stage: 'form' });
  const formRef = React.useRef<HTMLFormElement | null>(null);

  const effectiveAmount = customMode ? Number(customAmount) : amount;

  const payload = React.useMemo(
    () => ({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      pan: '',
      amount: effectiveAmount,
      category,
      interest: category,
      frequency: 'one-time' as const,
      payment_status: 'PENDING' as const,
      payment_claim: claim,
      transaction_id: claim === 'paid' ? reference.trim() : '',
      is_anonymous: anonymous,
    }),
    [name, email, phone, effectiveAmount, category, claim, reference, anonymous],
  );

  const amountValid =
    Number.isFinite(effectiveAmount) && effectiveAmount >= 100 && effectiveAmount <= 10000000;
  const statement = !amountValid
    ? 'Enter an amount between ₹100 and ₹1,00,00,000.'
    : claim === 'paid'
      ? `You have paid ${formatCurrency(effectiveAmount)} by UPI. Enter the 12-digit UPI reference from your successful transaction — the team verifies it before marking your donation as paid.`
      : `Your interest in donating ${formatCurrency(effectiveAmount)} will be recorded. No payment is received yet; use the UPI details below if you wish to pay now, or the team will follow up.`;

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    const validation = validateDonation(payload);
    setErrors(validation);
    if (Object.keys(validation).length) {
      setSubmitting(false);
      requestAnimationFrame(() => focusFirstError(validation, formRef.current));
      return;
    }
    setSubmitting(true);
    try {
      const response = await submitForm('donation', payload);
      if (response.status !== 'ok') throw new ApiError(response.message || 'Server response error');
      const paymentStatus = String(response.paymentStatus || 'PENDING').toUpperCase();
      const confirmed = ['SUCCESS', 'CONFIRMED', 'PAID'].includes(paymentStatus);
      if (confirmed) {
        trackEvent('donation_completed');
        try {
          window.dispatchEvent(
            new CustomEvent('avinya:donation_success', {
              detail: {
                id: response.submissionId,
                name: anonymous ? 'Anonymous Donor' : name || 'Anonymous Supporter',
                amount: Number(effectiveAmount) || 1000,
                cause: category || 'General Fund',
              },
            }),
          );
        } catch {
          /* ignore */
        }
      }
      window.dispatchEvent(new CustomEvent('avinya:donation_submitted'));
      setState({
        stage: 'success',
        submissionId: String(response.submissionId || ''),
        paymentStatus,
        greeting: response.userEmail?.greeting,
        confirmed,
        claim,
        amount: Number(effectiveAmount) || initialAmount || 0,
        reference: reference.trim(),
      });
    } catch (error) {
      setState({ stage: 'error', message: error instanceof Error ? error.message : 'Could not submit your request.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open onOpenChange={(open) => (!open ? onClose() : undefined)}>
      <ModalShell
        title="Sponsor care & early detection"
        description="Choose an amount to support health awareness, screening drives, and patient care across the region."
        kicker="Make a difference"
        wide
      >
        {state.stage === 'success' ? (
          <SuccessPanel
            title="Dhanyawad for your compassion!"
            reference={state.submissionId}
            message={state.greeting}
            note={
              state.confirmed
                ? 'Contact the foundation with your reference to request a verified payment receipt or applicable tax certificate.'
                : state.claim === 'paid'
                  ? `We received your UPI reference${state.reference ? ` (UTR ${state.reference})` : ''} for ${formatCurrency(state.amount)}. Your donation is not confirmed yet — the team verifies the reference against the bank transaction. This is an acknowledgement, not a receipt.`
                  : `Your donation interest of ${formatCurrency(state.amount)} has been recorded, but no payment has been received yet. To pay now, use UPI ID ${BRAND.upiId} or call ${BRAND.phoneDisplay}. This is an acknowledgement, not a donation receipt.`
            }
            onClose={onClose}
          />
        ) : state.stage === 'error' ? (
          <ErrorPanel
            message={state.message}
            onClose={onClose}
            onRetry={() => setState({ stage: 'form' })}
          />
        ) : (
          <form ref={formRef} noValidate onSubmit={handleSubmit} className="space-y-5">
            <PrivacyNote />

            <div>
              <span className="field-label" id="amount-label">
                Donation interest amount
              </span>
              <div className="mt-1 grid grid-cols-3 gap-2 sm:grid-cols-6" role="group" aria-labelledby="amount-label">
                {PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    aria-pressed={!customMode && amount === preset}
                    onClick={() => {
                      setCustomMode(false);
                      setAmount(preset);
                    }}
                    className={`h-11 rounded-xl border text-sm font-bold transition ${
                      !customMode && amount === preset
                        ? 'border-orange-500 bg-orange-500 text-white'
                        : 'border-line bg-white text-navy-900 hover:border-orange-200'
                    }`}
                  >
                    {preset === 10000 ? '₹10k' : formatCurrency(preset, { maximumFractionDigits: 0 })}
                  </button>
                ))}
                <button
                  type="button"
                  aria-pressed={customMode}
                  onClick={() => {
                    setCustomMode(true);
                    if (!customAmount) setCustomAmount(String(amount || 1500));
                  }}
                  className={`h-11 rounded-xl border text-sm font-bold transition ${
                    customMode
                      ? 'border-orange-500 bg-orange-500 text-white'
                      : 'border-line bg-white text-navy-900 hover:border-orange-200'
                  }`}
                >
                  Custom
                </button>
              </div>
              {customMode ? (
                <div className="mt-3">
                  <Label htmlFor="custom-amount-input">Custom amount (₹)</Label>
                  <Input
                    id="custom-amount-input"
                    type="number"
                    min={100}
                    step={1}
                    inputMode="numeric"
                    value={customAmount}
                    onChange={(event) => setCustomAmount(event.target.value)}
                    aria-invalid={errors.amount ? 'true' : undefined}
                    aria-describedby={errors.amount ? 'custom-amount-error' : undefined}
                  />
                  <FieldError id="custom-amount-error" message={errors.amount} />
                </div>
              ) : null}
              <p className="mt-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-[0.85rem] leading-relaxed text-blue-800">
                {statement}
              </p>
            </div>

            <div>
              <Label htmlFor="donor-category">Selected project *</Label>
              <Select
                id="donor-category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                aria-invalid={errors.category ? 'true' : undefined}
                aria-describedby={errors.category ? 'donor-category-error' : undefined}
              >
                <option value="">Select project to fund</option>
                {PROJECTS.map((project) => (
                  <option key={project.value} value={project.value}>
                    {project.label}
                  </option>
                ))}
              </Select>
              <FieldError id="donor-category-error" message={errors.category} />
            </div>

            <UpiPanel
              withReference
              amount={amountValid ? effectiveAmount : undefined}
              category={category}
              claim={claim}
              onClaimChange={setClaim}
              reference={reference}
              onReferenceChange={setReference}
              referenceError={errors.transaction_id}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="donor-name">Full name *</Label>
                <Input
                  id="donor-name"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  aria-invalid={errors.name ? 'true' : undefined}
                  aria-describedby={errors.name ? 'donor-name-error' : undefined}
                />
                <FieldError id="donor-name-error" message={errors.name} />
              </div>
              <div>
                <Label htmlFor="donor-email">Email address *</Label>
                <Input
                  id="donor-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  aria-invalid={errors.email ? 'true' : undefined}
                  aria-describedby={errors.email ? 'donor-email-error' : undefined}
                />
                <FieldError id="donor-email-error" message={errors.email} />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="donor-phone">Phone number *</Label>
                <Input
                  id="donor-phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  aria-invalid={errors.phone ? 'true' : undefined}
                  aria-describedby={errors.phone ? 'donor-phone-error' : undefined}
                />
                <FieldError id="donor-phone-error" message={errors.phone} />
              </div>
              <p className="self-end text-[0.82rem] leading-relaxed text-muted">
                Need a tax certificate? Ask the foundation which details are required and how to provide them securely.
              </p>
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
                <span className="text-muted">We do not publish donor identities on this website.</span>
              </span>
            </label>

            <div className="flex items-start gap-3 rounded-xl border border-line bg-paper-50 p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/optimized/docs/whatsapp-image-2026-09-12-at-8-42-58-pm-160.webp"
                alt="Foundation document image; request current validity"
                width={40}
                height={40}
                className="h-10 w-10 rounded-md object-cover"
                loading="lazy"
              />
              <p className="text-[0.82rem] leading-relaxed text-muted">
                <strong className="text-navy-900">Confirm payment and receipt details</strong>
                <br />
                Confirm current approval and your eligibility with the foundation and your tax advisor.
              </p>
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full" disabled={submitting} aria-busy={submitting}>
              {submitting
                ? 'Submitting…'
                : claim === 'paid'
                  ? 'Submit UPI payment reference →'
                  : 'Record donation interest →'}
            </Button>
            <p className="text-center text-[0.78rem] text-muted">
              This form does not process payments or collect card/bank credentials. UPI payments are verified manually
              against the bank transaction before confirmation. Reach the helpline at{' '}
              <a href={BRAND.phoneTel} className="font-semibold text-navy-900 underline underline-offset-2">
                {BRAND.phoneDisplay}
              </a>
              .
            </p>
          </form>
        )}
      </ModalShell>
    </Dialog>
  );
}
