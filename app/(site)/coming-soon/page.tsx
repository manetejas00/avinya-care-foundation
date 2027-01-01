import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { COMING_SOON_SEO } from '@/content/pages';
import { pageMeta } from '@/lib/seo';
import { WhatsAppButton } from '@/components/site/WhatsAppButton';

export const metadata: Metadata = pageMeta(COMING_SOON_SEO);

export default function ComingSoonPage() {
  return (
    <section className="bg-paper-50 py-16 md:py-24">
      <div className="container-narrow text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/logo-emblem.png"
          alt="AvinyaCareFoundation logo"
          width={96}
          height={96}
          className="mx-auto h-24 w-24 rounded-full object-contain"
        />
        <h1 className="display-title mt-5 text-[clamp(2rem,4.2vw,2.9rem)] text-navy-900">Coming soon</h1>
        <p className="mx-auto mt-4 max-w-lg text-[1.05rem] leading-relaxed text-muted">
          From raising health awareness to creating a supportive and compassionate community.
        </p>
        <p className="mx-auto mt-3 max-w-lg text-[0.95rem] leading-relaxed text-muted">
          This page is being prepared. To ask a question or request support now, message the team on WhatsApp.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <WhatsAppButton topic="general" label="Message on WhatsApp" size="lg" />
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border border-navy-900/15 bg-white px-5 text-[0.88rem] font-semibold text-navy-900 transition-colors hover:border-navy-900/35"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Return to website
          </Link>
        </div>
      </div>
    </section>
  );
}
