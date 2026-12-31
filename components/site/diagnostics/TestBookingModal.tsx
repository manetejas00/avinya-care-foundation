'use client';

import * as React from 'react';
import Link from 'next/link';
import { Dialog } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label, Input, Select, FieldError } from '@/components/ui/field';
import { ModalShell, SuccessPanel, ErrorPanel, focusFirstError } from '@/components/site/modals/modal-shell';
import type { DiagnosticTest } from '@/content/diagnostics';
import { BOOKING_NOTICE, BOOKING_SLOTS } from '@/content/diagnostics';
import { submitDiagnosticBooking } from '@/lib/api';
import { formatCurrency, todayISO } from '@/lib/format';
import { validateDiagnosticBooking, type DiagnosticBookingPayload, type ValidationErrors } from '@/lib/validation';

interface TestBookingModalProps {
  test: DiagnosticTest;
  onClose: () => void;
}

type Result =
  | { stage: 'form' }
  | { stage: 'success'; bookingId: string; emailSent?: boolean; date: string; timeSlot: string }
  | { stage: 'error'; message: string };

export function TestBookingModal({ test, onClose }: TestBookingModalProps) {
  const [collectionMethod, setCollectionMethod] = React.useState<'home_collection' | 'centre_visit'>(
    test.homeCollection ? 'home_collection' : 'centre_visit',
  );
  const [homeAddress, setHomeAddress] = React.useState('');
  const [pincode, setPincode] = React.useState('');
  const [date, setDate] = React.useState('');
  const [timeSlot, setTimeSlot] = React.useState(BOOKING_SLOTS[1].value as string);
  const [patientName, setPatientName] = React.useState('');
  const [patientPhone, setPatientPhone] = React.useState('');
  const [patientEmail, setPatientEmail] = React.useState('');
  const [patientAge, setPatientAge] = React.useState('');
  const [patientGender, setPatientGender] = React.useState('');
  const [errors, setErrors] = React.useState<ValidationErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [result, setResult] = React.useState<Result>({ stage: 'form' });
  const formRef = React.useRef<HTMLFormElement | null>(null);
  const today = todayISO();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    const payload: DiagnosticBookingPayload = {
      testId: test.id,
      collectionMethod,
      homeAddress: collectionMethod === 'home_collection' ? homeAddress.trim() : '',
      pincode: collectionMethod === 'home_collection' ? pincode.trim() : '',
      city: '',
      date,
      timeSlot,
      patientName: patientName.trim(),
      patientPhone: patientPhone.trim(),
      patientEmail: patientEmail.trim(),
      patientAge: patientAge.trim(),
      patientGender,
    };
    const validation = validateDiagnosticBooking(payload, today);
    setErrors(validation);
    if (Object.keys(validation).length) {
      requestAnimationFrame(() => focusFirstError(validation, formRef.current));
      return;
    }
    setSubmitting(true);
    try {
      const response = await submitDiagnosticBooking({ ...payload, city: '' });
      if (response.status !== 'ok' || !response.booking) {
        throw new Error(response.message || 'Your request could not be saved.');
      }
      setResult({
        stage: 'success',
        bookingId: response.booking.id,
        emailSent: typeof response.emailSent === 'boolean' ? response.emailSent : undefined,
        date: response.booking.date || date,
        timeSlot: response.booking.timeSlot || timeSlot,
      });
    } catch (error) {
      setResult({ stage: 'error', message: error instanceof Error ? error.message : 'The request could not be completed.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open onOpenChange={(open) => (!open ? onClose() : undefined)}>
      <ModalShell
        title="Schedule diagnostic test"
        description={test.name}
        kicker="Diagnostic booking enquiry"
        wide
      >
        <div className="mb-5 rounded-xl border border-green-100 bg-green-50 px-4 py-3">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-green-700">Selected diagnostic package</p>
          <p className="mt-1 font-display text-lg text-navy-900">{test.name}</p>
          <p className="text-[0.88rem] font-semibold text-navy-800">
            Package price: {formatCurrency(test.price)} — listed price; confirm charges
          </p>
        </div>

        {result.stage === 'success' ? (
          <SuccessPanel
            title="Test request received"
            reference={result.bookingId}
            message="The team must confirm the provider, slot and final charges before you attend."
            note={`${test.name} · ${result.date} · ${result.timeSlot}. ${
              result.emailSent === true
                ? 'Your confirmation email has been sent.'
                : result.emailSent === false
                  ? 'Your request is saved, but the email could not be sent. Please save this reference.'
                  : 'Your request is saved. The team must confirm the provider, slot and final charges before you attend.'
            }`}
            onClose={onClose}
          />
        ) : result.stage === 'error' ? (
          <ErrorPanel
            message={`${result.message} Your entries have been kept — check your connection and try again, or call the helpline.`}
            onClose={onClose}
            onRetry={() => setResult({ stage: 'form' })}
          />
        ) : (
          <form ref={formRef} noValidate onSubmit={handleSubmit} className="space-y-5">
            <div className="rounded-xl border border-line bg-sand-50 p-4 text-[0.86rem] leading-relaxed text-muted">
              <p>{BOOKING_NOTICE}</p>
              <p className="mt-2">
                Contact and booking details are used to arrange the service and may be shared with the assigned
                laboratory or clinician.{' '}
                <Link href="/privacy" className="font-semibold text-green-700 underline underline-offset-2 hover:text-navy-900">
                  Privacy notice
                </Link>
                .
              </p>
            </div>

            <fieldset>
              <legend className="field-label">Collection method *</legend>
              <div className="mt-1 grid gap-3 sm:grid-cols-2">
                {(
                  [
                    { value: 'home_collection', title: '🏠 Home sample', note: 'Collection subject to confirmation' },
                    { value: 'centre_visit', title: '🔬 Visit centre', note: 'Confirm laboratory details' },
                  ] as const
                ).map((option) => (
                  <label
                    key={option.value}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border-1.5 p-3.5 transition ${
                      collectionMethod === option.value
                        ? 'border-green-600 bg-green-50'
                        : 'border-line bg-white hover:border-navy-900/30'
                    }`}
                    style={{ borderWidth: '1.5px' }}
                  >
                    <input
                      type="radio"
                      name="collection-method"
                      value={option.value}
                      checked={collectionMethod === option.value}
                      onChange={() => setCollectionMethod(option.value)}
                      className="mt-0.5 h-4 w-4 accent-[var(--color-green-600)]"
                    />
                    <span>
                      <strong className="block text-sm text-navy-900">{option.title}</strong>
                      <span className="block text-[0.76rem] text-muted">{option.note}</span>
                    </span>
                  </label>
                ))}
              </div>
              <FieldError message={errors.collectionMethod} />
            </fieldset>

            {collectionMethod === 'home_collection' ? (
              <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
                <div>
                  <Label htmlFor="booking-address">Complete home address *</Label>
                  <Input
                    id="booking-address"
                    placeholder="Flat no, building, area, city"
                    value={homeAddress}
                    onChange={(event) => setHomeAddress(event.target.value)}
                    aria-invalid={errors.homeAddress ? 'true' : undefined}
                    aria-describedby={errors.homeAddress ? 'booking-address-error' : undefined}
                  />
                  <FieldError id="booking-address-error" message={errors.homeAddress} />
                </div>
                <div>
                  <Label htmlFor="booking-pincode">Pincode *</Label>
                  <Input
                    id="booking-pincode"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="400050"
                    value={pincode}
                    onChange={(event) => setPincode(event.target.value.replace(/\D/g, '').slice(0, 6))}
                    aria-invalid={errors.pincode ? 'true' : undefined}
                    aria-describedby={errors.pincode ? 'booking-pincode-error' : undefined}
                  />
                  <FieldError id="booking-pincode-error" message={errors.pincode} />
                </div>
              </div>
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="booking-date">Preferred date *</Label>
                <Input
                  id="booking-date"
                  type="date"
                  min={today}
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  aria-invalid={errors.date ? 'true' : undefined}
                  aria-describedby={errors.date ? 'booking-date-error' : undefined}
                />
                <FieldError id="booking-date-error" message={errors.date} />
              </div>
              <div>
                <Label htmlFor="booking-slot">Time slot *</Label>
                <Select
                  id="booking-slot"
                  value={timeSlot}
                  onChange={(event) => setTimeSlot(event.target.value)}
                  aria-invalid={errors.timeSlot ? 'true' : undefined}
                >
                  {BOOKING_SLOTS.map((slot) => (
                    <option key={slot.value} value={slot.value}>
                      {slot.label}
                    </option>
                  ))}
                </Select>
                <FieldError message={errors.timeSlot} />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="booking-patient-name">Patient name *</Label>
                <Input
                  id="booking-patient-name"
                  autoComplete="name"
                  placeholder="Full name"
                  value={patientName}
                  onChange={(event) => setPatientName(event.target.value)}
                  aria-invalid={errors.patientName ? 'true' : undefined}
                  aria-describedby={errors.patientName ? 'booking-patient-name-error' : undefined}
                />
                <FieldError id="booking-patient-name-error" message={errors.patientName} />
              </div>
              <div>
                <Label htmlFor="booking-patient-phone">Phone number *</Label>
                <Input
                  id="booking-patient-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  value={patientPhone}
                  onChange={(event) => setPatientPhone(event.target.value)}
                  aria-invalid={errors.patientPhone ? 'true' : undefined}
                  aria-describedby={errors.patientPhone ? 'booking-patient-phone-error' : undefined}
                />
                <FieldError id="booking-patient-phone-error" message={errors.patientPhone} />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-[2fr_1fr_1fr]">
              <div>
                <Label htmlFor="booking-patient-email">Email address *</Label>
                <Input
                  id="booking-patient-email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  value={patientEmail}
                  onChange={(event) => setPatientEmail(event.target.value)}
                  aria-invalid={errors.patientEmail ? 'true' : undefined}
                  aria-describedby={errors.patientEmail ? 'booking-patient-email-error' : undefined}
                />
                <FieldError id="booking-patient-email-error" message={errors.patientEmail} />
              </div>
              <div>
                <Label htmlFor="booking-patient-age">Age *</Label>
                <Input
                  id="booking-patient-age"
                  type="number"
                  min={1}
                  max={120}
                  value={patientAge}
                  onChange={(event) => setPatientAge(event.target.value)}
                  aria-invalid={errors.patientAge ? 'true' : undefined}
                  aria-describedby={errors.patientAge ? 'booking-patient-age-error' : undefined}
                />
                <FieldError id="booking-patient-age-error" message={errors.patientAge} />
              </div>
              <div>
                <Label htmlFor="booking-patient-gender">Gender *</Label>
                <Select
                  id="booking-patient-gender"
                  value={patientGender}
                  onChange={(event) => setPatientGender(event.target.value)}
                  aria-invalid={errors.patientGender ? 'true' : undefined}
                  aria-describedby={errors.patientGender ? 'booking-patient-gender-error' : undefined}
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </Select>
                <FieldError id="booking-patient-gender-error" message={errors.patientGender} />
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" variant="accent" disabled={submitting} aria-busy={submitting}>
                {submitting ? 'Saving request…' : 'Request test booking →'}
              </Button>
            </div>
          </form>
        )}
      </ModalShell>
    </Dialog>
  );
}
