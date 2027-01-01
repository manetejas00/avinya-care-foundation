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
  sun: Sun,
  handshake: Handshake,
};

export function HomeHero() {
  const { open } = useModal();
  const [titleFirst, titleRest] = HERO.title.split(' a health crisis');

  const pathways = [
    { label: 'Our Health Camps', note: 'Awareness, early screening and community camps', href: '/camps', icon: MapPin },
    { label: 'Awareness & screening', note: 'Know the signs and plan the next step', href: '/services', icon: Microscope },
    { label: 'Care navigation', note: 'Talk to the team about support and assistance', href: '/assistance', icon: Handshake },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white" aria-labelledby="hero-title">
      <div className="absolute inset-0" aria-hidden="true">
        <HeroVideo />
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(7,18,39,.96)_0%,rgba(7,18,39,.84)_46%,rgba(7,18,39,.52)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.045)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-navy-950 to-transparent" />
      </div>
      <div className="pointer-events-none absolute -left-48 top-[-160px] h-[520px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(242,107,15,.22),transparent_62%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-48 bottom-[-200px] h-[540px] w-[660px] rounded-full bg-[radial-gradient(circle,rgba(47,116,208,.28),transparent_62%)]" aria-hidden="true" />

      <div className="container-site relative z-10 flex min-h-[min(86vh,780px)] flex-col justify-center py-[clamp(3.4rem,7vw,5.5rem)] text-center">
        <HeroReveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.08] px-3.5 py-1.5 text-[0.76rem] font-bold uppercase tracking-[0.065em] text-white backdrop-blur-sm">
            <span className="h-[7px] w-[7px] rounded-full bg-[#67d65a] shadow-[0_0_0_4px_rgba(103,214,90,.18)]" aria-hidden="true" />
            {HERO.eyebrow} · Cancer-focused NGO · {BRAND.region}
          </span>
        </HeroReveal>

        <HeroReveal delay={0.08}>
          <h1 id="hero-title" className="mx-auto mt-6 max-w-[15ch] text-[clamp(2.6rem,5.7vw,4.6rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-white">
            {titleRest !== undefined ? (
              <>
                <span className="block">{titleFirst}</span>
                <span className="mt-1 block">
                  a health crisis <span className="relative inline-block text-orange-400">{titleRest.trim().replace('.', '')}<svg className="absolute -bottom-1 left-0 h-[0.2em] w-full text-orange-400/45" viewBox="0 0 240 16" preserveAspectRatio="none" aria-hidden="true"><path d="M3 11C58 4 134 4 237 9" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" /></svg></span>.
                </span>
              </>
            ) : HERO.title}
          </h1>
        </HeroReveal>

        <HeroReveal delay={0.15}>
          <p className="mx-auto mt-6 max-w-[46rem] text-[clamp(1rem,1.25vw,1.15rem)] leading-relaxed text-white/78">
            {HERO.intro}
          </p>
        </HeroReveal>

        <HeroReveal delay={0.22}>
          <ul className="mx-auto mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[0.82rem] font-semibold text-white/80" aria-label="Our focus areas">
            {['Awareness', 'Early screening', 'Care navigation', 'Community camps'].map((item) => (
              <li key={item} className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-orange-400" aria-hidden="true" />{item}</li>
            ))}
          </ul>
        </HeroReveal>

        <HeroReveal delay={0.28}>
          <div className="mx-auto mt-8 flex flex-wrap justify-center gap-3">
            <Button variant="primary" size="lg" onClick={() => open('support')}>
              Talk to our care team <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </Button>
            <Button asChild variant="onDark" size="lg">
              <Link href="/camps">Explore our health camps <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
            </Button>
          </div>
        </HeroReveal>

        <HeroReveal delay={0.33}>
          <div className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[0.84rem] text-white/70">
            <a href={BRAND.phoneTel} className="inline-flex items-center gap-2 font-semibold text-white underline decoration-white/30 underline-offset-4 hover:text-orange-300"><Phone className="h-4 w-4 text-orange-300" aria-hidden="true" />{BRAND.phoneDisplay}</a>
            <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-orange-300" aria-hidden="true" />{BRAND.region}</span>
            <Link href="/donate?amount=1000" className="font-semibold text-orange-300 underline decoration-orange-300/40 underline-offset-4 hover:text-orange-200">Support our work</Link>
          </div>
        </HeroReveal>

        <HeroReveal delay={0.4}>
          <div className="mx-auto mt-12 grid max-w-5xl gap-3 rounded-card border border-white/12 bg-white/[0.06] p-2.5 text-left backdrop-blur-md sm:grid-cols-3">
            {pathways.map((pathway, index) => {
              const Icon = pathway.icon;
              return (
                <Link key={pathway.label} href={pathway.href} className="group flex items-center gap-3 rounded-[12px] border border-transparent px-3.5 py-3.5 transition-colors duration-150 hover:border-white/15 hover:bg-white/[0.08]">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${index === 0 ? 'bg-orange-500/20 text-orange-300' : index === 1 ? 'bg-blue-500/20 text-blue-200' : 'bg-[#3a9d32]/20 text-[#8fe286]'}`}>
                    <Icon className="h-[19px] w-[19px]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.92rem] font-bold leading-snug text-white">{pathway.label}</span>
                    <span className="mt-0.5 block text-[0.77rem] leading-snug text-white/60">{pathway.note}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-white/40 transition duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-300" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </HeroReveal>
        <p className="mt-4 text-[0.7rem] text-white/40">Illustrative visual · {BRAND.nameCompact}</p>
      </div>
    </section>
  );
}

export function HomeJourney() {
  const { open } = useModal();
  return (
    <section className="border-b border-line bg-white py-[clamp(3rem,5vw,4.4rem)]" aria-label="Along the care journey">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <SectionHeading
            eyebrow="Along the cancer care journey"
            title={<>Five ways we stay <span className="text-orange-500">beside you.</span></>}
            intro="From the first question to long-term support, choose the step that fits where you are today."
          />
          <p className="text-[0.86rem] font-semibold text-blue-700 lg:justify-self-end">Awareness → Early action → Navigation → Caregiver support → Hope</p>
        </div>
        <div className="mt-10 grid gap-0 overflow-hidden rounded-card border border-line bg-paper-50 sm:grid-cols-2 lg:grid-cols-5">
          {HERO.frames.map((frame, index) => (
            <Reveal key={frame.step} delay={index * 0.05} className="h-full">
              <button
                type="button"
                onClick={() => open(frame.modal as ModalName, { topic: 'topic' in frame ? frame.topic : undefined, amount: 'amount' in frame ? frame.amount : undefined })}
                className="group relative flex h-full w-full flex-col border-b border-line bg-white p-6 text-left transition-colors duration-150 hover:bg-paper-50 sm:border-r last:border-b-0 last:border-r-0"
              >
                <span className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-orange-500/30 bg-orange-50 text-[0.78rem] font-extrabold text-orange-700">{String(index + 1).padStart(2, '0')}</span>
                  <ArrowRight className="h-4 w-4 text-navy-900/25 transition duration-150 group-hover:translate-x-0.5 group-hover:text-orange-600" aria-hidden="true" />
                </span>
                <span className="mt-5 text-[0.72rem] font-extrabold uppercase tracking-[0.09em] text-orange-700">{frame.step}</span>
                <span className="mt-2 text-[1.02rem] font-extrabold leading-snug text-navy-900">{frame.title}</span>
                <span className="mt-auto flex items-center gap-1.5 pt-6 text-[0.84rem] font-bold text-blue-700 transition-colors group-hover:text-orange-700">{frame.action}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeStages() {
  const { open } = useModal();
  return (
    <section id="what-we-do" className="section-space scroll-mt-20 bg-paper-50">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <SectionHeading
            eyebrow="AvinyaCareFoundation initiatives"
            title={<>Support at <span className="text-orange-500">every step</span> of the journey.</>}
            intro="AvinyaCareFoundation is a cancer-focused NGO helping people in Vasai–Virar and Mumbai with awareness, early-screening support, care navigation and community health programmes. Contact the team to confirm services, eligibility and availability."
          />
          <div className="grid grid-cols-3 gap-3 lg:justify-self-end">
            {[['Awareness', 'Understand'], ['Screening', 'Act early'], ['Support', 'Navigate care']].map(([title, sub]) => (
              <div key={title} className="rounded-[12px] border border-line bg-white px-4 py-3">
                <p className="text-[0.86rem] font-extrabold text-navy-900">{title}</p>
                <p className="mt-0.5 text-[0.72rem] text-muted">{sub}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {HOME_STAGES.map((stage, index) => {
            const Icon = STAGE_ICONS[stage.icon] ?? Droplet;
            const featured = index === 0;
            return (
              <Reveal key={stage.id} delay={index * 0.04} className={featured ? 'md:col-span-2' : ''}>
                <article className={`relative flex h-full flex-col overflow-hidden rounded-[20px] border p-6 shadow-soft transition duration-200 hover:-translate-y-0.5 hover:shadow-lift ${featured ? 'border-navy-800 bg-[radial-gradient(520px_260px_at_92%_0%,rgba(242,107,15,.28),transparent_65%),linear-gradient(125deg,#0b1c3f,#16366e)] text-white' : 'border-line bg-white text-navy-900'}`}>
                  <span className={`absolute right-5 top-2 text-[4rem] font-extrabold leading-none tracking-tight ${featured ? 'text-white/[0.07]' : 'text-navy-900/[0.045]'}`} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <div className="relative flex items-center justify-between gap-3">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-[12px] ${featured ? 'bg-orange-500 text-white' : 'bg-orange-50 text-orange-600'}`}><Icon className="h-5 w-5" aria-hidden="true" /></span>
                    <span className={`text-[0.7rem] font-extrabold uppercase tracking-[0.09em] ${featured ? 'text-orange-300' : 'text-muted'}`}>{stage.stage}</span>
                  </div>
                  <h3 className={`relative mt-5 text-[1.15rem] font-extrabold leading-snug ${featured ? 'text-white' : 'text-navy-900'}`}>{stage.title}</h3>
                  <p className={`relative mt-2.5 max-w-[56ch] text-[0.9rem] leading-relaxed ${featured ? 'text-white/72' : 'text-muted'}`}>{stage.description}</p>
                  <button type="button" onClick={() => open(stage.modal as ModalName, { topic: stage.guideTopic })} className={`relative mt-5 inline-flex items-center gap-1.5 self-start text-[0.86rem] font-bold transition-colors ${featured ? 'text-orange-300 hover:text-white' : 'text-blue-700 hover:text-orange-700'}`}>
                    {stage.action}<ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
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
  return (
    <section className="section-space border-y border-line bg-white">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <SectionHeading eyebrow={WHY_IT_MATTERS.eyebrow} title={WHY_IT_MATTERS.title} intro={WHY_IT_MATTERS.intro} />
          <div className="hidden lg:flex lg:justify-end"><span className="rounded-full border border-orange-500/25 bg-orange-50 px-4 py-2 text-[0.8rem] font-bold text-orange-700">Clarity before commitment · People before process</span></div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {WHY_IT_MATTERS.cards.map((card, index) => (
            <Reveal key={card.tag} delay={index * 0.07}>
              <article className="flex h-full flex-col border-t-2 border-orange-500 bg-paper-50 p-6">
                <div className="flex items-center justify-between gap-3">
                  <Badge tone="orange">{card.tag}</Badge>
                  <span className="text-[2rem] font-extrabold leading-none text-navy-900/10" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="mt-5 text-[1.3rem] font-extrabold leading-tight text-navy-900">{card.title}</h3>
                <p className="mt-3 text-[0.94rem] leading-relaxed text-muted">{card.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Button asChild variant="primary" size="lg"><Link href="/donate?amount=1000">Support an early screening <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></Button>
        </div>
      </div>
    </section>
  );
}

export function HomeHealthConnect() {
  const { open } = useModal();
  return (
    <section id="healthcare-services" className="section-space scroll-mt-20 bg-paper-50">
      <div className="container-site">
        <SectionHeading eyebrow="Core healthcare services" title="Cancer-focused care and support" intro="Connecting families in Vasai–Virar and Mumbai with subsidized specialist doctor consultations, cancer-awareness and early-screening camps, and medical fundraising enquiries." />
        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-3">
          {HEALTH_CONNECT.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon] ?? Stethoscope;
            return (
              <Reveal key={service.key} delay={index * 0.07}>
                <article className={`flex h-full min-w-0 flex-col justify-between rounded-[20px] border p-6 ${service.featured ? 'border-orange-500/50 bg-white shadow-lift' : 'border-line bg-white shadow-soft'}`}>
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <Badge tone={service.badgeTone === 'plain' ? 'neutral' : service.badgeTone}>{service.badge}</Badge>
                      <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-orange-50 text-orange-600"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                    </div>
                    <h3 className="mt-5 text-[1.15rem] font-extrabold leading-tight text-navy-900">{service.title}</h3>
                    <p className="mt-3 text-[0.93rem] leading-relaxed text-muted">{service.description}</p>
                    <ul className="mt-5 space-y-2.5">
                      {service.points.map((point) => <li key={point} className="flex items-start gap-2.5 text-[0.88rem] leading-snug text-ink"><span className="mt-0.5 font-bold text-blue-600" aria-hidden="true">✓</span><span>{point}</span></li>)}
                    </ul>
                  </div>
                  <div className="mt-6 flex flex-col gap-2.5">
                    {service.primary.href ? (
                      <Button asChild variant="primary" className="w-full"><Link href={service.primary.href}>{service.primary.label}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></Button>
                    ) : (
                      <Button type="button" variant="primary" className="w-full" onClick={() => open((service.primary.modal as ModalName) ?? 'support', { amount: service.primary.amount })}>{service.primary.label}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Button>
                    )}
                    {service.secondary.href ? (
                      <Button asChild variant="outline" className="w-full"><Link href={service.secondary.href}>{service.secondary.label}</Link></Button>
                    ) : (
                      <Button type="button" variant="outline" className="w-full" onClick={() => open((service.secondary.modal as ModalName) ?? 'donate', { topic: service.secondary.topic, amount: service.secondary.amount })}>{service.secondary.label}</Button>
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
    <section id="get-involved" className="section-space scroll-mt-20 bg-paper-50">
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
                  <h3 className={`mt-4 font-extrabold text-[1.15rem] leading-tight ${index === 0 ? 'text-white' : 'text-navy-900'}`}>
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
                          className="rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-[0.72rem] font-semibold text-white/85"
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
              className="flex items-start gap-4 rounded-2xl border border-white/12 bg-white/[0.04] p-6 transition-colors hover:border-orange-500/60"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-500">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[0.82rem] font-semibold text-orange-500">
                  Confidential helpline
                </span>
                <span className="mt-1 block text-[1.35rem] font-extrabold text-white">{BRAND.phoneDisplay}</span>
                <span className="mt-1 block text-[0.85rem] text-white/65">{BRAND.hours}</span>
                <span className="mt-2 inline-flex items-center gap-1 text-[0.85rem] font-bold text-blue-500">
                  Chat on WhatsApp <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </span>
            </a>

            <a
              href={`mailto:${BRAND.email}`}
              className="flex items-start gap-4 rounded-2xl border border-white/12 bg-white/[0.04] p-6 transition-colors hover:border-orange-500/60"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/[0.06] text-white">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[0.82rem] font-semibold text-white/60">Official email</span>
                <span className="mt-1 block break-all text-[1.05rem] font-bold text-white">{BRAND.email}</span>
                <span className="mt-1 block text-[0.85rem] text-white/65">Response times depend on team availability.</span>
              </span>
            </a>

            <div className="flex items-start gap-4 rounded-2xl border border-white/12 bg-white/[0.04] p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/[0.06] text-white">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[0.82rem] font-semibold text-white/60">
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
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-blue-500/40 bg-blue-500/10 text-3xl text-blue-500">
                  ✓
                </div>
                <h3 className="font-extrabold text-[1.2rem] text-white">Message received</h3>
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
                <h3 className="font-extrabold text-[1.2rem] text-white">Message not sent</h3>
                <p className="mt-3 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                  {result.message}
                </p>
                <Button type="button" variant="onDark" className="mt-5" onClick={() => setResult({ stage: 'form' })}>
                  Try again
                </Button>
              </div>
            ) : (
              <>
                <h3 className="font-extrabold text-[1.15rem] text-white">Send a message</h3>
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
                      placeholder="Please describe how we can assist you…"
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      aria-invalid={errors.message ? 'true' : undefined}
                      aria-describedby={errors.message ? 'home-contact-mesblue-error' : undefined}
                    />
                    <FieldError id="home-contact-mesblue-error" message={errors.message} />
                  </div>
                  <Button type="submit" variant="accent" size="lg" className="w-full" disabled={submitting} aria-busy={submitting}>
                    {submitting ? 'Sending message…' : 'Send message →'}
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
    <section className="bg-white py-[clamp(2.4rem,5vw,4rem)]">
      <div className="container-site">
        <div className="relative overflow-hidden rounded-[18px] bg-[radial-gradient(560px_280px_at_92%_8%,rgba(242,107,15,.4),transparent_62%),linear-gradient(120deg,#0b1c3f,#122a58_58%,#0b4ea2)] px-7 py-9 text-white shadow-lift md:px-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="eyebrow">{BRAND.nameCompact}</p>
              <h2 className="display-title mt-2 text-[clamp(1.5rem,2.8vw,2.05rem)] text-white">{BRAND.slogan}</h2>
              <p className="mt-2 text-[1.02rem] font-semibold text-[#ffb56f]">Together, we create hope.</p>
              <p className="mt-1 max-w-[560px] text-[0.93rem] text-[#f4e2d6]">
                Reach out for patient support or record a donation interest — the team will follow up with next steps.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Button variant="primary" size="lg" onClick={() => open('support')}>
                Get patient support
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button asChild variant="onDark" size="lg">
                <Link href="/donate?amount=2500">
                  Make a difference
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
