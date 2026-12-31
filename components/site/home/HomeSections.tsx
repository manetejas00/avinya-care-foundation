'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Droplet,
  Eye,
  Handshake,
  HeartPulse,
  Mail,
  MapPin,
  Microscope,
  Phone,
  Search,
  Stethoscope,
  Sun,
  Users,
} from 'lucide-react';
import { BRAND } from '@/content/brand';
import {
  CONTACT,
  CONTACT_PURPOSES,
  GET_INVOLVED,
  HEALTH_CONNECT,
  HERO,
  HOME_STAGES,
  WHY_IT_MATTERS,
} from '@/content/home';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label, Input, Textarea, Select, FieldError } from '@/components/ui/field';
import { useModal, type ModalName } from '@/components/site/modal-context';
import { HeroVideo } from '@/components/site/HeroVideo';
import { HeroReveal, Reveal } from '@/components/site/Reveal';
import { SectionHeading } from '@/components/site/SectionHeading';
import { submitForm } from '@/lib/api';
import { isValidEmail, isValidIndianMobile } from '@/lib/validation';
import type { ValidationErrors } from '@/lib/validation';

const STAGE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  droplet: Droplet,
  activity: Activity,
  eye: Eye,
  search: Search,
  heart: HeartPulse,
  sun: Sun,
  users: Users,
};

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  stethoscope: Stethoscope,
  microscope: Microscope,
  handshake: Handshake,
};

export function HomeHero() {
  const { open } = useModal();

  return (
    <section className="on-dark relative overflow-hidden bg-navy-950 text-white">
      <HeroVideo />
      <div className="container-site relative z-10 pb-16 pt-14 md:pt-20 lg:pb-24 lg:pt-24">
        <div className="grid items-end gap-12 lg:grid-cols-[1.18fr_0.82fr]">
          <HeroReveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-white/90">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/logo-emblem.png" alt="" width={22} height={22} className="h-[1.35rem] w-[1.35rem] rounded-full" />
              {HERO.eyebrow}
            </p>
            <h1 className="display-title mt-6 text-[clamp(2.7rem,5.6vw,5rem)] leading-[1.02] text-white">
              {HERO.title}
            </h1>
            <p className="mt-6 max-w-[46ch] text-[1.06rem] leading-relaxed text-white/80">{HERO.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="accent" size="lg" onClick={() => open('support')}>
                Get medical help
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button asChild variant="onDark" size="lg">
                <Link href="/diagnostic-tests">Diagnostic tests</Link>
              </Button>
              <Button variant="onDark" size="lg" onClick={() => open('donate', { amount: 1000 })}>
                Support us
              </Button>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.85rem] text-white/65">
              <a href={BRAND.phoneTel} className="inline-flex items-center gap-2 font-semibold text-white hover:text-orange-500">
                <Phone className="h-4 w-4 text-orange-500" aria-hidden="true" />
                {BRAND.phoneDisplay}
              </a>
              <span>{BRAND.region}</span>
            </div>
          </HeroReveal>

          <div className="grid gap-2.5">
            <p className="eyebrow">Along the care journey</p>
            {HERO.frames.map((frame, index) => (
              <HeroReveal key={frame.step} delay={0.14 + index * 0.06}>
                <button
                  type="button"
                  onClick={() =>
                    open(frame.modal as ModalName, {
                      topic: 'topic' in frame ? frame.topic : undefined,
                      amount: 'amount' in frame ? frame.amount : undefined,
                    })
                  }
                  className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3.5 text-left backdrop-blur-sm transition hover:border-orange-500/70 hover:bg-white/10"
                >
                  <span className="min-w-0">
                    <span className="block text-[0.64rem] font-bold uppercase tracking-[0.18em] text-orange-500">
                      {frame.step}
                    </span>
                    <span className="mt-1 block font-display text-[1.06rem] leading-snug text-white">{frame.title}</span>
                    <span className="mt-0.5 block text-[0.78rem] text-white/60">{frame.action}</span>
                  </span>
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/80 transition group-hover:border-orange-500 group-hover:text-orange-500"
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
              </HeroReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeStages() {
  const { open } = useModal();

  return (
    <section id="what-we-do" className="section-space scroll-mt-20 bg-sand-50">
      <div className="container-site">
        <SectionHeading
          eyebrow="AvinyaCareFoundation initiatives"
          title={
            <>
              Support at <em className="not-italic text-green-700">every step</em> of the journey.
            </>
          }
          intro="AvinyaCareFoundation helps people in Vasaiâ€“Virar and Mumbai explore healthcare information and support options. Contact the team to confirm the services, eligibility, funding and providers currently available."
        />

        <div className="mt-12 grid gap-x-12 md:grid-cols-2">
          {HOME_STAGES.map((stage, index) => {
            const Icon = STAGE_ICONS[stage.icon] ?? Droplet;
            return (
              <Reveal key={stage.id} delay={index * 0.04} className="border-t border-line py-7 first:border-t-0 md:first:border-t md:[&:nth-child(2)]:border-t-0">
                <article className="flex gap-5">
                  <span className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-green-100 bg-green-50 text-green-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-muted">{stage.stage}</p>
                    <h3 className="mt-1 font-display text-[1.5rem] leading-tight text-navy-900">{stage.title}</h3>
                    <p className="mt-2 max-w-prose text-[0.95rem] leading-relaxed text-muted">{stage.description}</p>
                    <button
                      type="button"
                      onClick={() => open(stage.modal as ModalName, { topic: stage.guideTopic })}
                      className="mt-4 inline-flex items-center gap-1.5 text-[0.9rem] font-bold text-green-700 transition hover:text-navy-900"
                    >
                      {stage.action}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function HomeWhy() {
  const { open } = useModal();

  return (
    <section className="on-dark section-space bg-navy-950">
      <div className="container-site">
        <SectionHeading
          eyebrow={WHY_IT_MATTERS.eyebrow}
          title={WHY_IT_MATTERS.title}
          intro={WHY_IT_MATTERS.intro}
          align="center"
          dark
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {WHY_IT_MATTERS.cards.map((card, index) => (
            <Reveal key={card.tag} delay={index * 0.07}>
              <article className="h-full rounded-2xl border border-white/12 bg-white/[0.04] p-7">
                <Badge tone="onDark">{card.tag}</Badge>
                <h3 className="mt-4 font-display text-[2.3rem] leading-none text-white">{card.title}</h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-white/70">{card.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button variant="accent" size="lg" onClick={() => open('donate', { amount: 1000 })}>
            Support an early screening
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}

export function HomeHealthConnect() {
  const { open } = useModal();

  return (
    <section id="health-connect" className="section-space scroll-mt-20 bg-sand-100">
      <div className="container-site">
        <SectionHeading
          eyebrow="Core healthcare services"
          title="Comprehensive care, direct access"
          intro="Connecting families in Vasaiâ€“Virar and Mumbai with subsidized specialist doctor consultations, clinician-directed diagnostic testing, and medical fundraising enquiries."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {HEALTH_CONNECT.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon] ?? Stethoscope;
            return (
              <Reveal key={service.key} delay={index * 0.07}>
                <article
                  className={`relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-white p-7 shadow-soft ${
                    service.featured ? 'border-orange-500/50' : 'border-line'
                  }`}
                >
                  {service.featured ? (
                    <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-orange-500 to-orange-700" aria-hidden="true" />
                  ) : null}
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <Badge tone={service.badgeTone === 'plain' ? 'neutral' : service.badgeTone}>{service.badge}</Badge>
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-50 text-navy-800">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-[1.6rem] leading-tight text-navy-900">{service.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{service.description}</p>
                    <ul className="mt-5 space-y-2.5">
                      {service.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-[0.88rem] leading-snug text-ink">
                          <span className="mt-0.5 font-bold text-green-600" aria-hidden="true">
                            âœ“
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-7 flex flex-col gap-2.5">
                    {service.primary.href ? (
                      <Button asChild variant="primary" className="w-full">
                        <Link href={service.primary.href}>
                          {service.primary.label}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </Button>
                    ) : (
                      <Button
                        type="button"
                        variant="primary"
                        className="w-full"
                        onClick={() =>
                          open((service.primary.modal as ModalName) ?? 'support', { amount: service.primary.amount })
                        }
                      >
                        {service.primary.label}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    )}
                    {service.secondary.href ? (
                      <Button asChild variant="outline" className="w-full">
                        <Link href={service.secondary.href}>{service.secondary.label}</Link>
                      </Button>
                    ) : (
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full"
                        onClick={() =>
                          open((service.secondary.modal as ModalName) ?? 'donate', {
                            topic: service.secondary.topic,
                            amount: service.secondary.amount,
                          })
                        }
                      >
                        {service.secondary.label}
                      </Button>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function HomeGetInvolved() {
  const { open } = useModal();

  return (
    <section id="get-involved" className="section-space scroll-mt-20 bg-sand-50">
      <div className="container-site">
        <SectionHeading
          eyebrow={GET_INVOLVED.eyebrow}
          title={GET_INVOLVED.title}
          intro={GET_INVOLVED.intro}
          align="center"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {GET_INVOLVED.cards.map((card, index) => (
            <Reveal key={card.title} delay={index * 0.07}>
              <article
                className={`flex h-full flex-col justify-between rounded-2xl border p-7 ${
                  index === 0
                    ? 'border-navy-800 bg-navy-900 text-white'
                    : 'border-line bg-white text-navy-900 shadow-soft'
                }`}
              >
                <div>
                  <Badge tone={index === 0 ? 'onDark' : 'green'}>{card.tag}</Badge>
                  <h3 className={`mt-4 font-display text-[1.6rem] leading-tight ${index === 0 ? 'text-white' : 'text-navy-900'}`}>
                    {card.title}
                  </h3>
                  <p className={`mt-3 text-[0.95rem] leading-relaxed ${index === 0 ? 'text-white/75' : 'text-muted'}`}>
                    {card.description}
                  </p>
                  {'payPills' in card && card.payPills ? (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {card.payPills.map((pill) => (
                        <span
                          key={pill}
                          className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[0.72rem] font-bold text-white/85"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
                <div className="mt-7">
                  <Button
                    type="button"
                    variant={index === 0 ? 'accent' : 'outline'}
                    className="w-full"
                    onClick={() =>
                      open(card.action.modal as ModalName, {
                        amount: 'amount' in card.action ? card.action.amount : undefined,
                      })
                    }
                  >
                    {card.action.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeContact() {
  const [name, setName] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [purpose, setPurpose] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [errors, setErrors] = React.useState<ValidationErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [result, setResult] = React.useState<
    | { stage: 'form' }
    | { stage: 'success'; submissionId?: string; greeting?: string }
    | { stage: 'error'; message: string }
  >({ stage: 'form' });
  const formRef = React.useRef<HTMLFormElement | null>(null);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    const validation: ValidationErrors = {};
    if (!name.trim()) validation.name = 'Please enter your name.';
    if (!isValidIndianMobile(phone)) validation.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (!isValidEmail(email)) validation.email = 'Please enter a valid email address.';
    if (!purpose) validation.interest = 'Select how we can help.';
    if (!message.trim()) validation.message = 'Please enter a message.';
    setErrors(validation);
    if (Object.keys(validation).length) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    setSubmitting(true);
    try {
      const response = await submitForm('contact', {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim().toLowerCase(),
        interest: purpose,
        message: message.trim(),
      });
      if (response.status !== 'ok') throw new Error(response.message || 'Server response error');
      setResult({ stage: 'success', submissionId: response.submissionId, greeting: response.userEmail?.greeting });
    } catch (error) {
      setResult({ stage: 'error', message: error instanceof Error ? error.message : 'Could not send your message.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="on-dark section-space scroll-mt-20 bg-navy-950">
      <div className="container-site">
        <SectionHeading eyebrow={CONTACT.eyebrow} title={CONTACT.title} intro={CONTACT.intro} dark />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-4">
            <a
              href={BRAND.phoneTel}
              className="flex items-start gap-4 rounded-2xl border border-white/12 bg-white/[0.04] p-6 transition hover:border-orange-500/60"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-500">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[0.72rem] font-bold uppercase tracking-[0.16em] text-orange-500">
                  Confidential helpline
                </span>
                <span className="mt-1 block text-[1.35rem] font-extrabold text-white">{BRAND.phoneDisplay}</span>
                <span className="mt-1 block text-[0.85rem] text-white/65">{BRAND.hours}</span>
                <span className="mt-2 inline-flex items-center gap-1 text-[0.85rem] font-bold text-green-500">
                  Chat on WhatsApp <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </span>
            </a>

            <a
              href={`mailto:${BRAND.email}`}
              className="flex items-start gap-4 rounded-2xl border border-white/12 bg-white/[0.04] p-6 transition hover:border-orange-500/60"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/[0.06] text-white">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[0.72rem] font-bold uppercase tracking-[0.16em] text-white/60">Official email</span>
                <span className="mt-1 block break-all text-[1.05rem] font-bold text-white">{BRAND.email}</span>
                <span className="mt-1 block text-[0.85rem] text-white/65">Response times depend on team availability.</span>
              </span>
            </a>

            <div className="flex items-start gap-4 rounded-2xl border border-white/12 bg-white/[0.04] p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/[0.06] text-white">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[0.72rem] font-bold uppercase tracking-[0.16em] text-white/60">
                  Registered office &amp; clinic
                </span>
                <span className="mt-1 block text-[0.98rem] font-semibold leading-relaxed text-white">
                  {BRAND.addressLine1}, {BRAND.addressLine2}
                </span>
                <span className="mt-2 inline-block rounded-md bg-orange-500/15 px-2.5 py-1 text-[0.74rem] font-bold text-orange-500">
                  Ask for current registration and tax documents
                </span>
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-6 md:p-8">
            {result.stage === 'success' ? (
              <div role="status" className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-green-500/40 bg-green-500/10 text-3xl text-green-500">
                  âœ“
                </div>
                <h3 className="font-display text-2xl text-white">Message received</h3>
                {result.greeting ? <p className="mt-2 text-white/75">{result.greeting}</p> : null}
                <p className="mt-3 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 text-sm text-white/85">
                  Reference: <strong className="font-mono">{result.submissionId}</strong>
                </p>
                <Button type="button" variant="onDark" className="mt-5" onClick={() => setResult({ stage: 'form' })}>
                  Send another message
                </Button>
              </div>
            ) : result.stage === 'error' ? (
              <div role="alert" className="text-center">
                <h3 className="font-display text-2xl text-white">Message not sent</h3>
                <p className="mt-3 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                  {result.message}
                </p>
                <Button type="button" variant="onDark" className="mt-5" onClick={() => setResult({ stage: 'form' })}>
                  Try again
                </Button>
              </div>
            ) : (
              <>
                <h3 className="font-display text-[1.6rem] text-white">Send a message</h3>
                <p className="mt-1 text-[0.9rem] text-white/65">
                  Fill out this form and our support team will reach out promptly.
                </p>
                <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-6 space-y-4">
                  <div>
                    <Label htmlFor="home-contact-name">Full name *</Label>
                    <Input
                      id="home-contact-name"
                      autoComplete="name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      aria-invalid={errors.name ? 'true' : undefined}
                      aria-describedby={errors.name ? 'home-contact-name-error' : undefined}
                    />
                    <FieldError id="home-contact-name-error" message={errors.name} />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="home-contact-phone">Phone number *</Label>
                      <Input
                        id="home-contact-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        aria-invalid={errors.phone ? 'true' : undefined}
                        aria-describedby={errors.phone ? 'home-contact-phone-error' : undefined}
                      />
                      <FieldError id="home-contact-phone-error" message={errors.phone} />
                    </div>
                    <div>
                      <Label htmlFor="home-contact-email">Email address *</Label>
                      <Input
                        id="home-contact-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        aria-invalid={errors.email ? 'true' : undefined}
                        aria-describedby={errors.email ? 'home-contact-email-error' : undefined}
                      />
                      <FieldError id="home-contact-email-error" message={errors.email} />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="home-contact-purpose">How can we help? *</Label>
                    <Select
                      id="home-contact-purpose"
                      value={purpose}
                      onChange={(event) => setPurpose(event.target.value)}
                      aria-invalid={errors.interest ? 'true' : undefined}
                      aria-describedby={errors.interest ? 'home-contact-purpose-error' : undefined}
                    >
                      <option value="">Select an option</option>
                      {CONTACT_PURPOSES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </Select>
                    <FieldError id="home-contact-purpose-error" message={errors.interest} />
                  </div>
                  <div>
                    <Label htmlFor="home-contact-message">Your message *</Label>
                    <Textarea
                      id="home-contact-message"
                      rows={3}
                      placeholder="Please describe how we can assist youâ€¦"
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      aria-invalid={errors.message ? 'true' : undefined}
                      aria-describedby={errors.message ? 'home-contact-message-error' : undefined}
                    />
                    <FieldError id="home-contact-message-error" message={errors.message} />
                  </div>
                  <Button type="submit" variant="accent" size="lg" className="w-full" disabled={submitting} aria-busy={submitting}>
                    {submitting ? 'Sending messageâ€¦' : 'Send message â†’'}
                  </Button>
                  <p className="text-[0.78rem] text-white/55">
                    We use these details to respond to your request. Share only necessary information. Read the{' '}
                    <Link href="/privacy" className="underline underline-offset-2 hover:text-white">
                      privacy notice
                    </Link>
                    .
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeFinalCta() {
  const { open } = useModal();

  return (
    <section className="on-dark relative overflow-hidden bg-navy-900">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(244,117,40,.16),transparent_55%)]" aria-hidden="true" />
      <div className="container-site relative py-16 text-center md:py-20">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-white/90">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/logo-emblem.png" alt="" width={22} height={22} className="h-[1.35rem] w-[1.35rem] rounded-full" />
          {BRAND.nameCompact}
        </p>
        <h2 className="display-title mx-auto mt-5 max-w-3xl text-[clamp(2.2rem,4.6vw,3.8rem)] text-white">
          {BRAND.slogan}
        </h2>
        <p className="mt-3 font-display text-[1.3rem] italic text-orange-500">Together, we create hope.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button variant="accent" size="lg" onClick={() => open('support')}>
            Get patient support
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button variant="onDark" size="lg" onClick={() => open('donate', { amount: 2500 })}>
            Make a difference
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
