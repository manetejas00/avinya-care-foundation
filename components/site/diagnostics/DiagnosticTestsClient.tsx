'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, FlaskConical, Search } from 'lucide-react';
import type { DiagnosticTest } from '@/content/diagnostics';
import { DIAGNOSTIC_CATALOG, TEST_CATEGORIES } from '@/content/diagnostics';
import { loadDiagnosticTestsClient } from '@/lib/api';
import { searchTests } from '@/lib/diagnostics';
import { formatCurrency } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TestBookingModal } from '@/components/site/diagnostics/TestBookingModal';

const PAGE_SIZE = 9;

export function TestCard({ test, onRequest }: { test: DiagnosticTest; onRequest: (test: DiagnosticTest) => void }) {
  return (
    <article className="flex h-full flex-col rounded-card border border-line bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift">
      <div className="flex items-center justify-between gap-3">
        <Badge tone="green">{test.category}</Badge>
        <span className="text-[1.4rem]" aria-hidden="true">
          {test.icon}
        </span>
      </div>
      <h3 className="mt-4 font-display text-[1.4rem] leading-snug text-navy-900">
        <Link href={`/test/${test.id}`} className="hover:text-green-700">
          {test.name}
        </Link>
      </h3>
      {test.tagline ? <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">{test.tagline}</p> : null}

      <dl className="mt-4 space-y-1.5 text-[0.82rem] text-muted">
        <div className="flex gap-2">
          <dt className="font-semibold text-navy-800">Sample:</dt>
          <dd>{test.sampleType}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="font-semibold text-navy-800">Turnaround:</dt>
          <dd>{test.reportTurnaround}</dd>
        </div>
      </dl>

      <ul className="mt-4 space-y-1.5 text-[0.86rem] leading-snug text-ink">
        {test.testsIncluded.slice(0, 3).map((item) => (
          <li key={item} className="flex gap-2">
            <span className="font-bold text-green-600" aria-hidden="true">
              +
            </span>
            <span>{item}</span>
          </li>
        ))}
        {test.testsIncluded.length > 3 ? (
          <li className="text-[0.8rem] font-semibold text-muted">+{test.testsIncluded.length - 3} more included</li>
        ) : null}
      </ul>

      <div className="mt-auto pt-5">
        <div className="flex items-end justify-between gap-3 border-t border-line pt-4">
          <div>
            <p className="font-display text-[1.75rem] leading-none text-navy-900">{formatCurrency(test.price)}</p>
            <p className="mt-1 text-[0.75rem] font-semibold text-muted">{test.avinyaSubsidy}</p>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <Button asChild variant="outline" size="sm" className="flex-1">
            <Link href={`/test/${test.id}`}>Details</Link>
          </Button>
          <Button type="button" variant="accent" size="sm" className="flex-1" onClick={() => onRequest(test)}>
            Request booking
          </Button>
        </div>
      </div>
    </article>
  );
}

export function DiagnosticTestsClient({ initialTests }: { initialTests: DiagnosticTest[] }) {
  const [tests, setTests] = React.useState<DiagnosticTest[]>(initialTests);
  const [query, setQuery] = React.useState('');
  const [category, setCategory] = React.useState('all');
  const [visible, setVisible] = React.useState(PAGE_SIZE);
  const [bookingTest, setBookingTest] = React.useState<DiagnosticTest | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    loadDiagnosticTestsClient()
      .then((live) => {
        if (!cancelled && live.length) setTests(live);
      })
      .catch(() => {
        /* Snapshot data remains displayed when live endpoints are unavailable. */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('test');
    if (!requested) return;
    const found = tests.find((test) => test.id === requested);
    if (found) setBookingTest(found);
  }, [tests]);

  const categories = React.useMemo(() => {
    const known = TEST_CATEGORIES.map((item) => item.id);
    const extra = Array.from(new Set(tests.map((test) => test.category))).filter((name) => !known.includes(name));
    return [...TEST_CATEGORIES, ...extra.map((name) => ({ id: name, label: name, icon: 'flask' }))];
  }, [tests]);

  const filtered = React.useMemo(() => searchTests(tests, query, category), [tests, query, category]);
  const shown = filtered.slice(0, visible);

  return (
    <section id="hc-tests-anchor" className="section-space scroll-mt-20 bg-sand-50">
      <div className="container-site">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">
            <FlaskConical className="h-4 w-4" aria-hidden="true" /> {DIAGNOSTIC_CATALOG.eyebrow}
          </p>
          <h2 className="display-title mt-3 text-[clamp(2rem,3.6vw,3rem)]">{DIAGNOSTIC_CATALOG.title}</h2>
          <p className="mx-auto mt-5 max-w-[62ch] text-[1.02rem] leading-relaxed text-muted">
            {DIAGNOSTIC_CATALOG.subtitle}
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center gap-5">
          <div className="relative w-full max-w-xl">
            <label htmlFor="hc-test-search" className="sr-only">
              Search diagnostic tests
            </label>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              id="hc-test-search"
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setVisible(PAGE_SIZE);
              }}
              placeholder={DIAGNOSTIC_CATALOG.searchPlaceholder}
              className="field-input h-12 rounded-full pl-11"
            />
          </div>
          <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by category">
            {categories.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={category === item.id}
                onClick={() => {
                  setCategory(item.id);
                  setVisible(PAGE_SIZE);
                }}
                className={`h-10 rounded-full border px-4 text-[0.83rem] font-semibold transition ${
                  category === item.id
                    ? 'border-navy-900 bg-navy-900 text-white'
                    : 'border-line bg-white text-navy-800 hover:border-navy-900/35'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-8 text-center text-[0.85rem] font-semibold text-muted" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? 'panel' : 'panels'} available
          {query.trim() ? ` for “${query.trim()}”` : ''}
        </p>

        {shown.length === 0 ? (
          <div className="mx-auto mt-6 max-w-lg rounded-card border border-line bg-white p-10 text-center">
            <h3 className="font-display text-2xl text-navy-900">{DIAGNOSTIC_CATALOG.emptyTitle}</h3>
            <p className="mt-2 text-[0.95rem] text-muted">{DIAGNOSTIC_CATALOG.emptyBody}</p>
            <Button
              type="button"
              variant="outline"
              className="mt-5"
              onClick={() => {
                setQuery('');
                setCategory('all');
              }}
            >
              Clear filters
            </Button>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((test) => (
              <TestCard key={test.id} test={test} onRequest={setBookingTest} />
            ))}
          </div>
        )}

        {visible < filtered.length ? (
          <div className="mt-10 text-center">
            <Button type="button" variant="outline" size="lg" onClick={() => setVisible((count) => count + PAGE_SIZE)}>
              View all diagnostic tests ↓
              <ArrowRight className="h-4 w-4 rotate-90" aria-hidden="true" />
            </Button>
          </div>
        ) : null}
      </div>

      {bookingTest ? <TestBookingModal test={bookingTest} onClose={() => setBookingTest(null)} /> : null}
    </section>
  );
}
