import Link from 'next/link';
import { ArrowRight, ExternalLink, Microscope } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { diagnosticsUrl } from '@/content/integration';

export function DiagnosticsBridge() {
  return (
    <section className="border-y border-line bg-white py-[clamp(2.4rem,5vw,3.6rem)]" aria-labelledby="diagnostics-bridge-title">
      <div className="container-site">
        <div className="relative overflow-hidden rounded-[18px] border border-line bg-paper-50 p-6 md:p-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="eyebrow">Diagnostic services · Avinya Diagnostics</p>
              <h2 id="diagnostics-bridge-title" className="display-title mt-1.5 text-[clamp(1.4rem,2.5vw,1.9rem)]">
                Affordable diagnostic tests and health checkup packages
              </h2>
              <p className="mt-3 text-[0.94rem] leading-relaxed text-muted">
                Explore selected diagnostic tests, cancer screening panels and health checkup packages from Avinya
                Diagnostics, a separate diagnostic healthcare service. WhatsApp enquiries, prices and reports are
                managed by Avinya Diagnostics. The foundation team can help you understand care options and request
                assistance.
              </p>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-2.5 sm:w-auto sm:flex-row lg:flex-col">
              <Button asChild variant="primary" size="lg">
                <Link href="/diagnostic-services">
                  <Microscope className="h-[18px] w-[18px]" aria-hidden="true" />
                  Explore diagnostic services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={diagnosticsUrl('/tests')} target="_blank" rel="noopener noreferrer">
                  Explore diagnostic tests <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
