'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Clock, FlaskConical, Home, Stethoscope } from 'lucide-react';
import type { DiagnosticTest } from '@/content/diagnostics';
import { DIAGNOSTIC_DISCLAIMER, TEST_DETAIL_COPY } from '@/content/diagnostics';
import { loadDiagnosticTestsClient } from '@/lib/api';
import { formatCurrency } from '@/lib/format';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { TestBookingModal } from '@/components/site/diagnostics/TestBookingModal';

export function TestDetail({ test: initialTest }: { test: DiagnosticTest }) {
  const [test, setTest] = React.useState<DiagnosticTest>(initialTest);
  const [booking, setBooking] = React.useState(false);

  React.useEffect(() => {
    let cancelled = false;
    loadDiagnosticTestsClient()
      .then((live) => {
        if (cancelled || !live.length) return;
        const found = live.find((item) => item.id === initialTest.id);
        if (found) setTest(found);
      })
      .catch(() => {
        /* Snapshot detail stays in place when live data is unavailable. */
      });
    return () => {
      cancelled = true;
    };
  }, [initialTest.id]);

  return (
    <div className="bg-sand-50">
      <div className="container-site py-10 md:py-14">
        <Link
          href="/diagnostic-tests"
          className="inline-flex items-center gap-2 text-[0.85rem] font-semibold text-green-700 transition hover:text-navy-900"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {TEST_DETAIL_COPY.backLabel}
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <Badge tone="green">{test.category}</Badge>
              <Badge tone="neutral">{test.reportTurnaround}</Badge>
            </div>
            <h1 className="display-title mt-4 text-[clamp(2.2rem,4.4vw,3.4rem)]">{test.name}</h1>
            {test.tagline ? <p className="mt-3 max-w-[60ch] text-[1.08rem] leading-relaxed text-navy-800">{test.tagline}</p> : null}

            <div className="prose-editorial mt-8 rounded-card border border-line bg-white p-6 md:p-8">
              <h2 className="font-display text-[1.5rem] text-navy-900">About this test</h2>
              <p className="mt-3">{test.description || 'Laboratory panel listed for clinician-directed diagnostic testing.'}</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-line bg-sand-50 p-4">
                  <span className="flex items-center gap-2 text-[0.76rem] font-bold uppercase tracking-[0.12em] text-muted">
                    <FlaskConical className="h-4 w-4" aria-hidden="true" /> {TEST_DETAIL_COPY.sampleTypeTitle}
                  </span>
                  <p className="mt-1.5 text-[0.92rem] font-semibold text-navy-900">{test.sampleType}</p>
                </div>
                <div className="rounded-xl border border-line bg-sand-50 p-4">
                  <span className="flex items-center gap-2 text-[0.76rem] font-bold uppercase tracking-[0.12em] text-muted">
                    <Clock className="h-4 w-4" aria-hidden="true" /> {TEST_DETAIL_COPY.turnaroundTitle}
                  </span>
                  <p className="mt-1.5 text-[0.92rem] font-semibold text-navy-900">{test.reportTurnaround}</p>
                </div>
                <div className="rounded-xl border border-line bg-sand-50 p-4">
                  <span className="flex items-center gap-2 text-[0.76rem] font-bold uppercase tracking-[0.12em] text-muted">
                    <Stethoscope className="h-4 w-4" aria-hidden="true" /> {TEST_DETAIL_COPY.collectionTitle}
                  </span>
                  <p className="mt-1.5 text-[0.92rem] font-semibold text-navy-900">
                    {test.homeCollection ? TEST_DETAIL_COPY.homeCollection : TEST_DETAIL_COPY.centreVisit}
                  </p>
                </div>
              </div>
            </div>

            {test.testsIncluded.length ? (
              <section className="mt-6 rounded-card border border-line bg-white p-6 md:p-8">
                <h2 className="font-display text-[1.5rem] text-navy-900">{TEST_DETAIL_COPY.includedTitle}</h2>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {test.testsIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[0.93rem] leading-snug text-ink">
                      <span className="mt-0.5 font-bold text-green-600" aria-hidden="true">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section className="mt-6 rounded-card border border-line bg-white p-6 md:p-8">
              <h2 className="font-display text-[1.5rem] text-navy-900">{TEST_DETAIL_COPY.preparationTitle}</h2>
              <p className="mt-3 text-[0.96rem] leading-relaxed text-ink">
                {test.preparation || TEST_DETAIL_COPY.preparationFallback}
              </p>
              <p className="mt-3 text-[0.82rem] leading-relaxed text-muted">{TEST_DETAIL_COPY.preparationNote}</p>
            </section>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-card border border-line bg-white p-6 shadow-soft">
              <p className="text-[0.74rem] font-bold uppercase tracking-[0.14em] text-muted">Listed package price</p>
              <p className="mt-1 font-display text-[2.4rem] leading-none text-navy-900">{formatCurrency(test.price)}</p>
              <p className="mt-2 text-[0.82rem] font-semibold text-muted">{test.avinyaSubsidy}</p>
              <p className="mt-1 text-[0.78rem] text-muted">{TEST_DETAIL_COPY.priceNote}</p>

              <div className="mt-5 space-y-2 text-[0.86rem] text-ink">
                <p className="flex items-center gap-2">
                  <Home className="h-4 w-4 text-green-700" aria-hidden="true" />
                  {test.homeCollection ? TEST_DETAIL_COPY.homeCollection : 'Home collection not listed'}
                </p>
                <p className="flex items-center gap-2">
                  <Stethoscope className="h-4 w-4 text-green-700" aria-hidden="true" />
                  {test.centreVisit ? TEST_DETAIL_COPY.centreVisit : 'Confirm centre visit availability'}
                </p>
              </div>
              <p className="mt-3 text-[0.78rem] leading-relaxed text-muted">{TEST_DETAIL_COPY.confirmNote}</p>

              <Button type="button" variant="accent" size="lg" className="mt-5 w-full" onClick={() => setBooking(true)}>
                {TEST_DETAIL_COPY.requestTitle}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <p className="mt-3 text-[0.78rem] leading-relaxed text-muted">{TEST_DETAIL_COPY.requestNote}</p>
              <Link
                href="/diagnostic-tests"
                className="mt-4 inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-green-700 underline underline-offset-4 hover:text-navy-900"
              >
                Browse all diagnostic tests
              </Link>
            </div>
            <p className="mt-4 px-1 text-[0.76rem] leading-relaxed text-muted">{DIAGNOSTIC_DISCLAIMER}</p>
          </aside>
        </div>
      </div>

      {booking ? <TestBookingModal test={test} onClose={() => setBooking(false)} /> : null}
    </div>
  );
}
