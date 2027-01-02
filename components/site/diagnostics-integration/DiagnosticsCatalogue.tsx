'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, FlaskConical, RefreshCw, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/format';
import {
  loadDiagnosticPackagesCatalogue,
  loadDiagnosticTestsCatalogue,
  type CatalogueResult,
  type DiagnosticCataloguePackage,
  type DiagnosticCatalogueTest,
} from '@/lib/integration';
import { DIAGNOSTICS_SITE_URL, diagnosticsUrl } from '@/content/integration';
import { waLink } from '@/lib/whatsapp';

function sourceLabel(result: CatalogueResult<unknown>): string {
  if (!result.available) return '';
  const when = result.updatedAt ? new Date(result.updatedAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) : null;
  return `Source: Avinya Diagnostics${when ? ` · synced ${when}` : ''}${result.stale ? ' · cached copy, may be out of date' : ''}`;
}

export function DiagnosticsCatalogue() {
  const [tests, setTests] = React.useState<CatalogueResult<DiagnosticCatalogueTest> | null>(null);
  const [packages, setPackages] = React.useState<CatalogueResult<DiagnosticCataloguePackage> | null>(null);
  const [loading, setLoading] = React.useState(true);

  const load = React.useCallback(async () => {
    setLoading(true);
    const [testResult, packageResult] = await Promise.all([
      loadDiagnosticTestsCatalogue(),
      loadDiagnosticPackagesCatalogue(),
    ]);
    setTests(testResult);
    setPackages(packageResult);
    setLoading(false);
  }, []);

  React.useEffect(() => {
    load();
  }, [load]);

  const unavailable = !loading && tests && packages && !tests.available && !packages.available;
  const stale = Boolean(tests?.stale || packages?.stale);

  return (
    <section className="section-space bg-paper-50" aria-labelledby="diagnostics-catalogue-title">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="eyebrow">Live catalogue from Avinya Diagnostics</p>
            <h2 id="diagnostics-catalogue-title" className="display-title mt-1.5 text-[clamp(1.75rem,1.3rem+1.8vw,2.5rem)]">
              Tests &amp; health packages
            </h2>
            <p className="mt-3 text-[0.94rem] leading-relaxed text-muted">
              Selected public test and package information is shown from Avinya Diagnostics. Prices, availability and
              sample collection are confirmed through Avinya Diagnostics&apos; WhatsApp enquiry service. If you need
              financial help, talk to the foundation team on WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline" size="sm">
              <a href={diagnosticsUrl('/tests')} target="_blank" rel="noopener noreferrer">
                All tests <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outline" size="sm">
              <a href={diagnosticsUrl('/health-packages')} target="_blank" rel="noopener noreferrer">
                All packages <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="primary" size="sm">
              <a href={waLink('healthcareAssistance')} target="_blank" rel="noopener noreferrer">
                Enquire on WhatsApp <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3" role="status" aria-live="polite" aria-label="Loading diagnostic catalogue">
            {[0, 1, 2, 3, 4, 5].map((item) => (
              <div key={item} className="h-48 animate-pulse rounded-card bg-paper-200" />
            ))}
          </div>
        ) : unavailable ? (
          <div className="mt-8 rounded-card border border-line bg-white p-8 text-center shadow-soft">
            <ShieldCheck className="mx-auto h-8 w-8 text-orange-500" aria-hidden="true" />
            <h3 className="mt-3 text-[1.15rem] font-extrabold text-navy-900">Diagnostic catalogue is temporarily unavailable</h3>
            <p className="mx-auto mt-2 max-w-xl text-[0.92rem] leading-relaxed text-muted">
              We could not reach Avinya Diagnostics right now. Live prices are not shown to avoid displaying outdated
              information. You can open the diagnostics website directly to check current tests and availability.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              <Button asChild variant="primary">
                <a href={DIAGNOSTICS_SITE_URL} target="_blank" rel="noopener noreferrer">
                  Open Avinya Diagnostics <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              <Button type="button" variant="outline" onClick={load}>
                <RefreshCw className="h-4 w-4" aria-hidden="true" /> Try again
              </Button>
              <Button asChild variant="ghost">
                <Link href="/assistance">Request support from the foundation</Link>
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-8 space-y-10">
            {stale ? (
              <p className="rounded-xl border border-orange-100 bg-orange-50 px-4 py-3 text-[0.84rem] font-semibold text-orange-800">
                Showing a cached copy from Avinya Diagnostics while the live connection is unavailable. Confirm current
                prices on the diagnostics website before enquiring.
              </p>
            ) : null}

            {tests?.available && tests.items.length > 0 ? (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 text-[1.1rem] font-extrabold text-navy-900">
                    <FlaskConical className="h-[18px] w-[18px] text-orange-500" aria-hidden="true" /> Diagnostic tests
                  </h3>
                  <p className="text-[0.78rem] text-muted">{sourceLabel(tests)}</p>
                </div>
                <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {tests.items.slice(0, 12).map((test) => (
                    <article key={test.id} className="flex h-full flex-col rounded-card border border-line bg-white p-5 shadow-soft transition-[transform,box-shadow,border-color] duration-150 hover:-translate-y-0.5 hover:border-orange-100 hover:shadow-lift">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge tone="navy">{test.category || 'Diagnostic test'}</Badge>
                        {test.homeCollectionAvailable ? <Badge tone="green">Home collection</Badge> : null}
                      </div>
                      <h4 className="mt-3 text-[1.02rem] font-extrabold leading-snug text-navy-900">{test.name}</h4>
                      <p className="mt-2 line-clamp-3 flex-1 text-[0.86rem] leading-relaxed text-muted">{test.description}</p>
                      <dl className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-3 text-[0.78rem]">
                        <div>
                          <dt className="text-muted">Listed price</dt>
                          <dd className="font-extrabold text-navy-900">
                            {typeof test.price === 'number' ? formatCurrency(test.price, { maximumFractionDigits: 0 }) : 'Confirm with lab'}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-muted">Sample type</dt>
                          <dd className="font-semibold text-navy-800">{test.sampleType || '—'}</dd>
                        </div>
                      </dl>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <Button asChild variant="primary" size="sm" className="flex-1">
                          <a href={diagnosticsUrl(`/tests/${test.id}`)} target="_blank" rel="noopener noreferrer">
                            Enquire on Diagnostics <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </Button>
                        <Button asChild variant="outline" size="sm">
                          <a href={diagnosticsUrl(`/tests/${test.id}`)} target="_blank" rel="noopener noreferrer">
                            Details
                          </a>
                        </Button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ) : null}

            {packages?.available && packages.items.length > 0 ? (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[1.1rem] font-extrabold text-navy-900">Health checkup packages</h3>
                  <p className="text-[0.78rem] text-muted">{sourceLabel(packages)}</p>
                </div>
                <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {packages.items.slice(0, 6).map((pkg) => (
                    <article key={pkg.id} className="flex h-full flex-col rounded-card border border-line bg-white p-5 shadow-soft">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone="orange">{pkg.testCount} tests included</Badge>
                        {pkg.homeCollectionAvailable ? <Badge tone="green">Home collection</Badge> : null}
                      </div>
                      <h4 className="mt-3 text-[1.02rem] font-extrabold leading-snug text-navy-900">{pkg.name}</h4>
                      <p className="mt-2 line-clamp-3 flex-1 text-[0.86rem] leading-relaxed text-muted">{pkg.description}</p>
                      <p className="mt-4 text-[1.05rem] font-extrabold text-navy-900">
                        {typeof pkg.price === 'number' ? formatCurrency(pkg.price, { maximumFractionDigits: 0 }) : 'Price on confirmation'}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Button asChild variant="primary" size="sm" className="flex-1">
                          <a href={diagnosticsUrl(`/health-packages/${pkg.slug || pkg.id}`)} target="_blank" rel="noopener noreferrer">
                            Enquire about package <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </Button>
                        <Button asChild variant="outline" size="sm">
                          <a href={diagnosticsUrl(`/health-packages/${pkg.slug || pkg.id}`)} target="_blank" rel="noopener noreferrer">
                            Details
                          </a>
                        </Button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        )}

        <div className="mt-8 rounded-card border border-line bg-white p-5 text-[0.84rem] leading-relaxed text-muted">
          <strong className="text-navy-900">Need help affording a test?</strong> Avinya Care Foundation reviews support
          requests case by case; eligibility, funding and any approved arrangement are confirmed by the foundation team.
          Diagnostic prices and service enquiries are managed only by Avinya Diagnostics.{' '}
          <Link href="/assistance" className="font-semibold text-blue-700 underline underline-offset-4">
            Request support
          </Link>
          .
        </div>
      </div>
    </section>
  );
}
