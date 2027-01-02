'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, CalendarDays, MapPin, ShieldCheck, Users } from 'lucide-react';
import type { HealthCamp } from '@/content/camps';
import { BRAND } from '@/content/brand';
import { campDateTimeLabel, campStatus, type CampComputedStatus } from '@/lib/camps';
import { WhatsAppButton } from '@/components/site/WhatsAppButton';
import { Button } from '@/components/ui/button';

const BADGE_LABELS: Record<CampComputedStatus, string> = {
  'registration-open': 'Registration Open',
  upcoming: 'Upcoming',
  ongoing: 'Ongoing',
  completed: 'Completed',
  'registration-closed': 'Registration Closed',
  cancelled: 'Cancelled',
};

const BADGE_CLASSES: Record<CampComputedStatus, string> = {
  'registration-open': 'border-[#a9dfc0] bg-[#e8f5ee] text-[#1f6b42]',
  upcoming: 'border-blue-200 bg-blue-50 text-blue-800',
  ongoing: 'border-orange-200 bg-orange-50 text-orange-800',
  completed: 'border-line bg-paper-100 text-navy-900',
  'registration-closed': 'border-line bg-paper-100 text-muted',
  cancelled: 'border-red-200 bg-red-50 text-red-800',
};

type Tab = 'upcoming' | 'completed';

export function CampsClient({ camps: initialCamps }: { camps: HealthCamp[] }) {
  const [camps, setCamps] = React.useState<HealthCamp[]>(initialCamps);
  const [tab, setTab] = React.useState<Tab>('upcoming');

  React.useEffect(() => {
    let active = true;
    fetch('/api/camps', { cache: 'no-store' })
      .then((r) => r.json())
      .then((json) => {
        if (active && json?.status === 'ok' && Array.isArray(json.camps) && json.camps.length) setCamps(json.camps);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const now = React.useMemo(() => new Date(), []);

  const upcoming = React.useMemo(
    () =>
      camps
        .filter((camp) => ['upcoming', 'registration-open', 'ongoing'].includes(campStatus(camp, now).status))
        .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()),
    [camps, now],
  );
  const completed = React.useMemo(
    () =>
      camps
        .filter((camp) => ['completed', 'cancelled'].includes(campStatus(camp, now).status))
        .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()),
    [camps, now],
  );

  const visible = tab === 'upcoming' ? upcoming : completed;

  const renderCamp = (camp: HealthCamp) => {
    const info = campStatus(camp, now);
    return (
      <article key={camp.id} className="grid overflow-hidden rounded-[14px] border border-line bg-white shadow-soft md:grid-cols-[0.85fr_1.15fr]">
        <div className="relative min-h-[210px] bg-paper-100">
          {camp.images[0] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={camp.images[0]} alt={`${camp.title} camp photograph`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          ) : null}
          <span className={`absolute left-4 top-4 inline-flex rounded-full border px-3 py-1 text-[0.72rem] font-bold ${BADGE_CLASSES[info.status]}`}>
            {BADGE_LABELS[info.status]}
          </span>
        </div>
        <div className="flex flex-col justify-between gap-5 p-6 md:p-7">
          <div>
            <span className="text-[0.72rem] font-extrabold uppercase tracking-[0.09em] text-orange-700">{camp.category}</span>
            <h3 className="mt-1.5 text-[clamp(1.2rem,2vw,1.45rem)] font-extrabold leading-tight text-navy-900">{camp.title}</h3>
            <div className="mt-3 space-y-1.5 text-[0.88rem] text-muted">
              <p className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 shrink-0 text-orange-600" aria-hidden="true" />
                {campDateTimeLabel(camp)}
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" aria-hidden="true" />
                {camp.venue}, {camp.address}
              </p>
            </div>
            <p className="mt-3 text-[0.92rem] leading-relaxed text-muted">{camp.description}</p>

            <div className="mt-4">
              <h4 className="text-[0.8rem] font-extrabold uppercase tracking-[0.08em] text-navy-900">Healthcare services</h4>
              <ul className="mt-2 flex flex-wrap gap-2">
                {camp.services.map((service) => (
                  <li key={service} className="rounded-md border border-line bg-paper-50 px-2.5 py-1 text-[0.78rem] text-navy-900">
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4">
              <h4 className="text-[0.8rem] font-extrabold uppercase tracking-[0.08em] text-navy-900">Eligibility &amp; notes</h4>
              <ul className="mt-2 space-y-1.5 text-[0.86rem] leading-relaxed text-muted">
                {camp.eligibility.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <div className="flex flex-wrap gap-2.5">
              <Button asChild variant="outline">
                <Link href={`/camps/${camp.slug}`}>
                  View camp details <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <WhatsAppButton topic="camp" label="Enquire about this camp" size="md" />
              <a
                href={BRAND.phoneTel}
                className="inline-flex h-11 items-center gap-2 rounded-[10px] border border-line bg-white px-4 text-[0.86rem] font-semibold text-navy-900 hover:border-orange-300"
              >
                {BRAND.phoneDisplay}
              </a>
            </div>
            <p className="mt-3 text-[0.8rem] text-muted">{camp.registrationNotes}</p>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section className="section-space bg-white" aria-labelledby="camps-list-title">
      <div className="container-site">
        <p className="eyebrow">Our health camps</p>
        <h2 id="camps-list-title" className="display-title mt-2 text-[clamp(1.75rem,1.3rem+1.8vw,2.5rem)]">
          Upcoming &amp; completed camps
        </h2>

        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Camp categories">
          <button
            type="button"
            role="tab"
            id="tab-upcoming"
            aria-selected={tab === 'upcoming'}
            aria-controls="camps-panel"
            onClick={() => setTab('upcoming')}
            className={`inline-flex h-11 items-center gap-2 rounded-[10px] border px-4 text-[0.86rem] font-bold transition-colors ${
              tab === 'upcoming' ? 'border-orange-500 bg-orange-500 text-white' : 'border-line bg-white text-navy-900 hover:border-orange-300'
            }`}
          >
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            Upcoming Camps ({upcoming.length})
          </button>
          <button
            type="button"
            role="tab"
            id="tab-completed"
            aria-selected={tab === 'completed'}
            aria-controls="camps-panel"
            onClick={() => setTab('completed')}
            className={`inline-flex h-11 items-center gap-2 rounded-[10px] border px-4 text-[0.86rem] font-bold transition-colors ${
              tab === 'completed' ? 'border-orange-500 bg-orange-500 text-white' : 'border-line bg-white text-navy-900 hover:border-orange-300'
            }`}
          >
            <Users className="h-4 w-4" aria-hidden="true" />
            Completed Camps ({completed.length})
          </button>
        </div>

        <div id="camps-panel" role="tabpanel" aria-labelledby={tab === 'upcoming' ? 'tab-upcoming' : 'tab-completed'} className="mt-6">
          {visible.length === 0 ? (
            <div className="rounded-[14px] border border-dashed border-line bg-paper-50 p-10 text-center">
              <h3 className="text-[1.1rem] font-extrabold text-navy-900">
                {tab === 'upcoming' ? 'No upcoming camps announced yet' : 'No completed camps listed yet'}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-[0.92rem] text-muted">
                {tab === 'upcoming'
                  ? 'Upcoming camps appear here once announced by the foundation. Ask the team on WhatsApp for the next camp.'
                  : 'Completed camps are published here with photographs and details.'}
              </p>
              <div className="mt-4 flex justify-center">
                <WhatsAppButton topic="camp" label="Ask about upcoming camps" variant="outline" />
              </div>
            </div>
          ) : (
            <div className="space-y-5">{visible.map(renderCamp)}</div>
          )}
        </div>
      </div>
    </section>
  );
}
