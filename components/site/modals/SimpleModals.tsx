'use client';

import * as React from 'react';
import { Dialog } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label, Input, Textarea, Select, FieldError } from '@/components/ui/field';
import { submitForm, ApiError } from '@/lib/api';
import { validateGenericForm, type FormType, type ValidationErrors } from '@/lib/validation';
import { trackEvent } from '@/lib/analytics';
import { ModalShell, SuccessPanel, ErrorPanel, PrivacyNote, focusFirstError } from '@/components/site/modals/modal-shell';
import { GUIDE_INTRO, GUIDE_SECTIONS, GUIDE_DISCLAIMER, printGuide } from '@/lib/guide';
import { BRAND } from '@/content/brand';

interface BaseModalProps {
  onClose: () => void;
}

type Result =
  | { stage: 'form' }
  | { stage: 'success'; submissionId?: string; greeting?: string }
  | { stage: 'error'; message: string };

function useGenericSubmit(
  formType: FormType,
  title: string,
  buildPayload: () => Record<string, string>,
  validate: (payload: Record<string, string>) => ValidationErrors,
) {
  const [result, setResult] = React.useState<Result>({ stage: 'form' });
  const [errors, setErrors] = React.useState<ValidationErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const formRef = React.useRef<HTMLFormElement | null>(null);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    const payload = buildPayload();
    const validation = validate(payload);
    setErrors(validation);
    if (Object.keys(validation).length) {
      requestAnimationFrame(() => focusFirstError(validation, formRef.current));
      return;
    }
    setSubmitting(true);
    try {
      const response = await submitForm(formType, payload);
      if (response.status !== 'ok') throw new ApiError(response.message || 'Server response error');
      if (formType === 'contact') trackEvent('contact_form_submitted');
      setResult({
        stage: 'success',
        submissionId: response.submissionId,
        greeting: response.userEmail?.greeting,
      });
    } catch (error) {
      setResult({ stage: 'error', message: error instanceof Error ? error.message : 'Could not submit your request.' });
    } finally {
      setSubmitting(false);
    }
  };

  return { result, setResult, errors, setErrors, submitting, submit, formRef, title };
}

function successNote(formType: FormType, payloadEmail?: string, deliverySent?: boolean): string {
  switch (formType) {
    case 'support':
      return 'Your callback request has been received. Share only what is necessary; avoid sending medical records in an initial enquiry.';
    case 'partnership':
      return 'Your partnership enquiry has been recorded. Project scope, budget and approvals must be confirmed before any commitment.';
    case 'newsletter':
      return 'You are subscribed to occasional health insights and updates.';
    case 'feedback':
      return 'Thank you for sharing your feedback.';
    default:
      return payloadEmail && deliverySent === false
        ? 'Your request was received. Please save this reference and contact us if you need help.'
        : 'Your request has been received.';
  }
}

export function SupportModal({ onClose }: BaseModalProps) {
  const [name, setName] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [message, setMessage] = React.useState('');
  const state = useGenericSubmit(
    'support',
    'Support request',
    () => ({ name: name.trim(), phone: phone.trim(), message: message.trim() }),
    (payload) => validateGenericForm('support', payload),
  );

  return (
    <Dialog open onOpenChange={(open) => (!open ? onClose() : undefined)}>
      <ModalShell
        title="Request patient navigation support"
        description="Ask our team about support for patients, caregivers and families. Share only what is necessary; avoid sending medical records in an initial enquiry."
        kicker="Confidential helpline"
      >
        {state.result.stage === 'success' ? (
          <SuccessPanel
            title="Support request received"
            reference={state.result.submissionId}
            message={state.result.greeting}
            note={successNote('support')}
            onClose={onClose}
          />
        ) : state.result.stage === 'error' ? (
          <ErrorPanel message={state.result.message} onClose={onClose} onRetry={() => state.setResult({ stage: 'form' })} />
        ) : (
          <form ref={state.formRef} noValidate onSubmit={state.submit} className="space-y-4">
            <PrivacyNote />
            <div>
              <Label htmlFor="support-name">Patient or caregiver name *</Label>
              <Input
                id="support-name"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-invalid={state.errors.name ? 'true' : undefined}
                aria-describedby={state.errors.name ? 'support-name-error' : undefined}
              />
              <FieldError id="support-name-error" message={state.errors.name} />
            </div>
            <div>
              <Label htmlFor="support-phone">Phone number (for call / WhatsApp) *</Label>
              <Input
                id="support-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                aria-invalid={state.errors.phone ? 'true' : undefined}
                aria-describedby={state.errors.phone ? 'support-phone-error' : undefined}
              />
              <FieldError id="support-phone-error" message={state.errors.phone} />
            </div>
            <div>
              <Label htmlFor="support-message">How can our care navigators support you? *</Label>
              <Textarea
                id="support-message"
                rows={3}
                placeholder="e.g. screening guidance, hospital navigation, second opinion"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                aria-invalid={state.errors.message ? 'true' : undefined}
                aria-describedby={state.errors.message ? 'support-message-error' : undefined}
              />
              <FieldError id="support-message-error" message={state.errors.message} />
            </div>
            <Button type="submit" variant="accent" size="lg" className="w-full" disabled={state.submitting} aria-busy={state.submitting}>
              {state.submitting ? 'Sending request…' : 'Request a callback →'}
            </Button>
          </form>
        )}
      </ModalShell>
    </Dialog>
  );
}

export function ContactModal({ onClose }: BaseModalProps) {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [message, setMessage] = React.useState('');
  const state = useGenericSubmit(
    'contact',
    'Contact message',
    () => ({ name: name.trim(), email: email.trim(), message: message.trim() }),
    (payload) => validateGenericForm('contact', payload),
  );

  return (
    <Dialog open onOpenChange={(open) => (!open ? onClose() : undefined)}>
      <ModalShell
        title="Contact AvinyaCareFoundation"
        description="Send us a message and our team will get back to you. Response times depend on team availability."
        kicker="Get in touch"
      >
        {state.result.stage === 'success' ? (
          <SuccessPanel title="Message sent" reference={state.result.submissionId} message={state.result.greeting} note={successNote('contact')} onClose={onClose} />
        ) : state.result.stage === 'error' ? (
          <ErrorPanel message={state.result.message} onClose={onClose} onRetry={() => state.setResult({ stage: 'form' })} />
        ) : (
          <form ref={state.formRef} noValidate onSubmit={state.submit} className="space-y-4">
            <PrivacyNote />
            <div>
              <Label htmlFor="contact-modal-name">Your name *</Label>
              <Input
                id="contact-modal-name"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-invalid={state.errors.name ? 'true' : undefined}
                aria-describedby={state.errors.name ? 'contact-modal-name-error' : undefined}
              />
              <FieldError id="contact-modal-name-error" message={state.errors.name} />
            </div>
            <div>
              <Label htmlFor="contact-modal-email">Your email *</Label>
              <Input
                id="contact-modal-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={state.errors.email ? 'true' : undefined}
                aria-describedby={state.errors.email ? 'contact-modal-email-error' : undefined}
              />
              <FieldError id="contact-modal-email-error" message={state.errors.email} />
            </div>
            <div>
              <Label htmlFor="contact-modal-message">Your message *</Label>
              <Textarea
                id="contact-modal-message"
                rows={3}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                aria-invalid={state.errors.message ? 'true' : undefined}
                aria-describedby={state.errors.message ? 'contact-modal-message-error' : undefined}
              />
              <FieldError id="contact-modal-message-error" message={state.errors.message} />
            </div>
            <Button type="submit" variant="accent" size="lg" className="w-full" disabled={state.submitting} aria-busy={state.submitting}>
              {state.submitting ? 'Sending message…' : 'Send message →'}
            </Button>
          </form>
        )}
      </ModalShell>
    </Dialog>
  );
}

export function CsrModal({ onClose }: BaseModalProps) {
  const [organization, setOrganization] = React.useState('');
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [message, setMessage] = React.useState('');
  const state = useGenericSubmit(
    'partnership',
    'CSR inquiry',
    () => ({ organization: organization.trim(), name: name.trim(), email: email.trim(), message: message.trim() }),
    (payload) => validateGenericForm('partnership', payload),
  );

  return (
    <Dialog open onOpenChange={(open) => (!open ? onClose() : undefined)}>
      <ModalShell
        title="CSR & corporate collaboration"
        description="Partner with AvinyaCareFoundation for employee wellness drives, mobile screening vans, and community health initiatives."
        kicker="Corporate partnership"
      >
        {state.result.stage === 'success' ? (
          <SuccessPanel title="CSR inquiry received" reference={state.result.submissionId} message={state.result.greeting} note={successNote('partnership')} onClose={onClose} />
        ) : state.result.stage === 'error' ? (
          <ErrorPanel message={state.result.message} onClose={onClose} onRetry={() => state.setResult({ stage: 'form' })} />
        ) : (
          <form ref={state.formRef} noValidate onSubmit={state.submit} className="space-y-4">
            <PrivacyNote />
            <div>
              <Label htmlFor="csr-organization">Organization / company name *</Label>
              <Input
                id="csr-organization"
                autoComplete="organization"
                value={organization}
                onChange={(event) => setOrganization(event.target.value)}
                aria-invalid={state.errors.organization ? 'true' : undefined}
                aria-describedby={state.errors.organization ? 'csr-organization-error' : undefined}
              />
              <FieldError id="csr-organization-error" message={state.errors.organization} />
            </div>
            <div>
              <Label htmlFor="csr-name">Contact person name *</Label>
              <Input
                id="csr-name"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-invalid={state.errors.name ? 'true' : undefined}
                aria-describedby={state.errors.name ? 'csr-name-error' : undefined}
              />
              <FieldError id="csr-name-error" message={state.errors.name} />
            </div>
            <div>
              <Label htmlFor="csr-email">Work email address *</Label>
              <Input
                id="csr-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={state.errors.email ? 'true' : undefined}
                aria-describedby={state.errors.email ? 'csr-email-error' : undefined}
              />
              <FieldError id="csr-email-error" message={state.errors.email} />
            </div>
            <div>
              <Label htmlFor="csr-message">Message (optional)</Label>
              <Textarea
                id="csr-message"
                rows={2}
                placeholder="Area of interest, proposed contribution, location, timeline"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
              />
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-line bg-paper-50 p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/optimized/docs/whatsapp-image-2026-09-12-at-8-42-20-pm-160.webp"
                alt="CSR registration document image"
                width={40}
                height={40}
                className="h-10 w-10 rounded-md object-cover"
                loading="lazy"
              />
              <p className="text-[0.82rem] leading-relaxed text-muted">
                <strong className="text-forest-900">Approved CSR entity</strong>
                <br />
                Officially registered for CSR implementation (CSR00100988).
              </p>
            </div>
            <Button type="submit" variant="accent" size="lg" className="w-full" disabled={state.submitting} aria-busy={state.submitting}>
              {state.submitting ? 'Sending inquiry…' : 'Request CSR proposal →'}
            </Button>
          </form>
        )}
      </ModalShell>
    </Dialog>
  );
}

export function VolunteerModal({ onClose }: BaseModalProps) {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [role, setRole] = React.useState('');
  const state = useGenericSubmit(
    'volunteer',
    'Volunteer application',
    () => ({ name: name.trim(), email: email.trim(), phone: phone.trim(), interest: role }),
    (payload) => {
      const errors = validateGenericForm('volunteer', payload);
      if (!(payload.interest || '').trim()) errors.interest = 'Select a volunteer role.';
      return errors;
    },
  );

  return (
    <Dialog open onOpenChange={(open) => (!open ? onClose() : undefined)}>
      <ModalShell
        title="Volunteer application"
        description="Join our care navigation team or assist in community screening drives."
        kicker="Join our community"
      >
        {state.result.stage === 'success' ? (
          <SuccessPanel
            title="Volunteer profile submitted"
            reference={state.result.submissionId}
            message={state.result.greeting}
            note="The team will confirm whether a suitable opportunity is available, its responsibilities and any checks or training needed."
            onClose={onClose}
          />
        ) : state.result.stage === 'error' ? (
          <ErrorPanel message={state.result.message} onClose={onClose} onRetry={() => state.setResult({ stage: 'form' })} />
        ) : (
          <form ref={state.formRef} noValidate onSubmit={state.submit} className="space-y-4">
            <PrivacyNote />
            <div>
              <Label htmlFor="volunteer-name">Full name *</Label>
              <Input
                id="volunteer-name"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-invalid={state.errors.name ? 'true' : undefined}
                aria-describedby={state.errors.name ? 'volunteer-name-error' : undefined}
              />
              <FieldError id="volunteer-name-error" message={state.errors.name} />
            </div>
            <div>
              <Label htmlFor="volunteer-email">Email address *</Label>
              <Input
                id="volunteer-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={state.errors.email ? 'true' : undefined}
                aria-describedby={state.errors.email ? 'volunteer-email-error' : undefined}
              />
              <FieldError id="volunteer-email-error" message={state.errors.email} />
            </div>
            <div>
              <Label htmlFor="volunteer-phone">Phone number *</Label>
              <Input
                id="volunteer-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                aria-invalid={state.errors.phone ? 'true' : undefined}
                aria-describedby={state.errors.phone ? 'volunteer-phone-error' : undefined}
              />
              <FieldError id="volunteer-phone-error" message={state.errors.phone} />
            </div>
            <div>
              <Label htmlFor="volunteer-role">Select volunteer role *</Label>
              <Select
                id="volunteer-role"
                value={role}
                onChange={(event) => setRole(event.target.value)}
                aria-invalid={state.errors.interest ? 'true' : undefined}
                aria-describedby={state.errors.interest ? 'volunteer-role-error' : undefined}
              >
                <option value="">Select volunteer role</option>
                <option value="Care Companion">Care companion / patient helper</option>
                <option value="Medical Specialist">Medical specialist / doctor</option>
                <option value="Community Organizer">Community screening organizer</option>
                <option value="Event Helper">Event & logistics helper</option>
              </Select>
              <FieldError id="volunteer-role-error" message={state.errors.interest} />
            </div>
            <p className="text-[0.82rem] leading-relaxed text-muted">
              For ages 18 and above. One-time lifetime registration: ₹99, payable during registration. No annual renewal
              fee. A confidential fee waiver is available. Clinical work requires appropriate qualifications and
              authorization. An enquiry does not confirm a placement.
            </p>
            <Button type="submit" variant="accent" size="lg" className="w-full" disabled={state.submitting} aria-busy={state.submitting}>
              {state.submitting ? 'Submitting profile…' : 'Submit volunteer profile →'}
            </Button>
          </form>
        )}
      </ModalShell>
    </Dialog>
  );
}

export function NewsletterModal({ onClose }: BaseModalProps) {
  const [email, setEmail] = React.useState('');
  const state = useGenericSubmit(
    'newsletter',
    'Newsletter subscription',
    () => ({ email: email.trim() }),
    (payload) => validateGenericForm('newsletter', payload),
  );

  return (
    <Dialog open onOpenChange={(open) => (!open ? onClose() : undefined)}>
      <ModalShell
        title="Subscribe to health insights"
        description="Receive monthly healthcare updates, screening tips, and patient stories delivered to your inbox."
        kicker="Health journal"
      >
        {state.result.stage === 'success' ? (
          <SuccessPanel title="Subscribed" reference={state.result.submissionId} message={state.result.greeting} note={successNote('newsletter')} onClose={onClose} />
        ) : state.result.stage === 'error' ? (
          <ErrorPanel message={state.result.message} onClose={onClose} onRetry={() => state.setResult({ stage: 'form' })} />
        ) : (
          <form ref={state.formRef} noValidate onSubmit={state.submit} className="space-y-4">
            <PrivacyNote />
            <div>
              <Label htmlFor="newsletter-email">Email address *</Label>
              <Input
                id="newsletter-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={state.errors.email ? 'true' : undefined}
                aria-describedby={state.errors.email ? 'newsletter-email-error' : undefined}
              />
              <FieldError id="newsletter-email-error" message={state.errors.email} />
            </div>
            <Button type="submit" variant="accent" size="lg" className="w-full" disabled={state.submitting} aria-busy={state.submitting}>
              {state.submitting ? 'Subscribing…' : 'Subscribe now →'}
            </Button>
          </form>
        )}
      </ModalShell>
    </Dialog>
  );
}

export function FeedbackModal({ onClose }: BaseModalProps) {
  const [message, setMessage] = React.useState('');
  const state = useGenericSubmit(
    'feedback',
    'Feedback submission',
    () => ({ message: message.trim() }),
    (payload) => validateGenericForm('feedback', payload),
  );

  return (
    <Dialog open onOpenChange={(open) => (!open ? onClose() : undefined)}>
      <ModalShell
        title="Share your experience"
        description="Help us improve our community programs and patient support services."
        kicker="Your feedback"
      >
        {state.result.stage === 'success' ? (
          <SuccessPanel title="Feedback received" reference={state.result.submissionId} message={state.result.greeting} note={successNote('feedback')} onClose={onClose} />
        ) : state.result.stage === 'error' ? (
          <ErrorPanel message={state.result.message} onClose={onClose} onRetry={() => state.setResult({ stage: 'form' })} />
        ) : (
          <form ref={state.formRef} noValidate onSubmit={state.submit} className="space-y-4">
            <PrivacyNote />
            <div>
              <Label htmlFor="feedback-message">Your thoughts or suggestions *</Label>
              <Textarea
                id="feedback-message"
                rows={3}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                aria-invalid={state.errors.message ? 'true' : undefined}
                aria-describedby={state.errors.message ? 'feedback-message-error' : undefined}
              />
              <FieldError id="feedback-message-error" message={state.errors.message} />
            </div>
            <Button type="submit" variant="accent" size="lg" className="w-full" disabled={state.submitting} aria-busy={state.submitting}>
              {state.submitting ? 'Submitting feedback…' : 'Submit feedback →'}
            </Button>
          </form>
        )}
      </ModalShell>
    </Dialog>
  );
}

export function GuideModal({ onClose, topic = 'Health Awareness Toolkit' }: BaseModalProps & { topic?: string }) {
  const [email, setEmail] = React.useState('');
  const state = useGenericSubmit(
    'guide',
    'Guide download',
    () => ({ email: email.trim() }),
    (payload) => validateGenericForm('guide', payload),
  );

  const guideTitle = `${topic} guide & screening checklist`;

  return (
    <Dialog open onOpenChange={(open) => (!open ? onClose() : undefined)}>
      <ModalShell
        title={guideTitle}
        description="Review the awareness checklist below or download a printable copy."
        kicker="Knowledge resource"
        wide
      >
        <div id="guide-print-area" className="prose-editorial text-[0.95rem]">
          <div className="brand flex items-center gap-3 border-b-2 border-forest-900 pb-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo-emblem.png" alt="" width={40} height={40} className="h-10 w-10" />
            <div>
              <strong className="block text-base text-forest-900">Avinya Care Foundation</strong>
              <span className="text-[0.8rem] font-semibold text-muted">{topic} checklist</span>
            </div>
          </div>
          <p className="mt-4">{GUIDE_INTRO}</p>
          <h3 className="mt-5 text-[0.95rem] font-bold text-forest-900">Recommended screening checklist</h3>
          <ul className="mt-2 list-disc space-y-2 pl-5">
            {GUIDE_SECTIONS.map((section) => (
              <li key={section.heading}>
                <strong className="text-forest-900">{section.heading}:</strong> {section.item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[0.82rem] leading-relaxed text-muted">{GUIDE_DISCLAIMER}</p>
        </div>

        {state.result.stage === 'success' ? (
          <div className="mt-6 space-y-3" role="status">
            <p className="rounded-xl border border-sage-100 bg-sage-50 px-4 py-3 text-sm text-sage-800">
              Your checklist is ready to download. Reference:{' '}
              <strong className="font-mono">{state.result.submissionId}</strong>
            </p>
            <Button type="button" variant="primary" className="w-full" onClick={() => printGuide(guideTitle)}>
              Download printable PDF guide
            </Button>
            <Button type="button" variant="outline" className="w-full" onClick={onClose}>
              Close
            </Button>
          </div>
        ) : state.result.stage === 'error' ? (
          <div className="mt-6">
            <ErrorPanel message={state.result.message} onClose={onClose} onRetry={() => state.setResult({ stage: 'form' })} />
          </div>
        ) : (
          <form ref={state.formRef} noValidate onSubmit={state.submit} className="mt-6 space-y-4 border-t border-line pt-5">
            <PrivacyNote />
            <div>
              <Label htmlFor="guide-email">Your email address *</Label>
              <Input
                id="guide-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={state.errors.email ? 'true' : undefined}
                aria-describedby={state.errors.email ? 'guide-email-error' : undefined}
              />
              <FieldError id="guide-email-error" message={state.errors.email} />
            </div>
            <Button type="submit" variant="accent" size="lg" className="w-full" disabled={state.submitting} aria-busy={state.submitting}>
              {state.submitting ? 'Preparing your guide…' : 'Get the free toolkit PDF →'}
            </Button>
            <p className="text-center text-[0.78rem] text-muted">
              Need help now? Call{' '}
              <a href={BRAND.phoneTel} className="font-semibold text-forest-900 underline underline-offset-2">
                {BRAND.phoneDisplay}
              </a>
            </p>
          </form>
        )}
      </ModalShell>
    </Dialog>
  );
}
