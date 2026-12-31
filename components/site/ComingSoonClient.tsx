'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowLeft, BellRing } from 'lucide-react';
import { submitForm } from '@/lib/api';
import { isValidEmail } from '@/lib/validation';
import { Button } from '@/components/ui/button';

interface CountdownValue {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const ZERO: CountdownValue = { days: 0, hours: 0, minutes: 0, seconds: 0 };

function computeCountdown(target: number): CountdownValue {
  const distance = target - Date.now();
  if (distance <= 0) return ZERO;
  return {
    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
    hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((distance % (1000 * 60)) / 1000),
  };
}

export function ComingSoonClient() {
  const [countdown, setCountdown] = React.useState<CountdownValue>(ZERO);
  const [ready, setReady] = React.useState(false);
  const [launched, setLaunched] = React.useState(false);
  const [email, setEmail] = React.useState('');
  const [error, setError] = React.useState('');
  const [submitting, setSubmitting] = React.useState(false);
  const [message, setMessage] = React.useState<{ type: 'success' | 'error'; text: string } | null>(null);

  React.useEffect(() => {
    let targetIso = window.localStorage.getItem('avinya_launch_date');
    if (!targetIso) {
      const target = new Date();
      target.setDate(target.getDate() + 14);
      targetIso = target.toISOString();
      window.localStorage.setItem('avinya_launch_date', targetIso);
    }
    const target = new Date(targetIso).getTime();
    if (Number.isNaN(target)) return;

    setReady(true);
    const tick = () => {
      const next = computeCountdown(target);
      setCountdown(next);
      if (target - Date.now() <= 0) setLaunched(true);
    };
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setMessage(null);
    const trimmed = email.trim();
    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }
    if (!isValidEmail(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setSubmitting(true);
    try {
      const response = await submitForm('coming_soon_feedback', {
        email: trimmed,
        name: 'Subscriber',
        phone: '9999999999',
        message: 'Subscribed via Coming Soon page notification form.',
      });
      if (response.status !== 'ok') throw new Error(response.message || 'Server rejected the submission.');
      setMessage({ type: 'success', text: "Thank you! We'll notify you when we launch." });
      setEmail('');
    } catch {
      setMessage({ type: 'error', text: 'Oops! Something went wrong. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-sand-50 py-16 md:py-24">
      <div className="container-narrow text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/logo-emblem.png"
          alt="AvinyaCareFoundation logo"
          width={96}
          height={96}
          className="mx-auto h-24 w-24 rounded-full object-contain"
        />
        <h1 className="display-title mt-6 bg-gradient-to-r from-navy-900 via-green-700 to-orange-700 bg-clip-text text-[clamp(2.8rem,7vw,4.8rem)] text-transparent">
          Coming soon
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-[1.05rem] leading-relaxed text-muted">
          From raising health awareness to creating a supportive and compassionate community.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-3" aria-live="polite" aria-label="Countdown to launch">
          {launched ? (
            <p className="font-display text-2xl text-navy-900">We are live!</p>
          ) : (
            (
              [
                ['Days', countdown.days],
                ['Hours', countdown.hours],
                ['Minutes', countdown.minutes],
                ['Seconds', countdown.seconds],
              ] as const
            ).map(([label, value]) => (
              <div key={label} className="min-w-[4.8rem] rounded-card border border-line bg-white px-4 py-4 shadow-soft">
                <span className="font-display text-[2.2rem] font-medium leading-none text-navy-900">
                  {ready ? String(value).padStart(2, '0') : '--'}
                </span>
                <span className="mt-1 block text-[0.72rem] font-bold uppercase tracking-[0.14em] text-muted">{label}</span>
              </div>
            ))
          )}
        </div>

        <form onSubmit={onSubmit} noValidate className="mx-auto mt-10 flex max-w-md flex-col gap-2 sm:flex-row" aria-label="Subscribe for launch notifications">
          <label htmlFor="notify-email" className="sr-only">
            Email address
          </label>
          <input
            id="notify-email"
            type="email"
            autoComplete="email"
            placeholder="Please enter your email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={error ? 'notify-email-error' : undefined}
            disabled={submitting}
            className="field-input h-13 flex-1 rounded-full px-5"
          />
          <Button type="submit" variant="primary" size="lg" disabled={submitting} aria-busy={submitting}>
            <BellRing className="h-4 w-4" aria-hidden="true" />
            {submitting ? 'Submitting…' : 'Notify me'}
          </Button>
        </form>
        {error ? (
          <p id="notify-email-error" role="alert" className="mt-2 text-[0.85rem] font-semibold text-red-700">
            {error}
          </p>
        ) : null}
        {message ? (
          <p
            role="alert"
            aria-live="assertive"
            className={`mt-3 text-[0.9rem] font-semibold ${message.type === 'success' ? 'text-green-700' : 'text-red-700'}`}
          >
            {message.text}
          </p>
        ) : null}
        <p className="mt-3 text-[0.85rem] text-muted">- Notify me when it is launched -</p>

        <Link
          href="/"
          className="mt-10 inline-flex h-11 items-center justify-center gap-2 rounded-full border border-navy-900/15 bg-white px-5 text-[0.88rem] font-semibold text-navy-900 transition hover:border-navy-900/35"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Return to website
        </Link>
      </div>
    </section>
  );
}
