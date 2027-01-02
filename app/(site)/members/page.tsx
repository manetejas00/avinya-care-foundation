import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { MEMBERSHIP_FORM_URL } from '@/content/brand';
import { HOME_MEMBERSHIP, HOME_MEMBERS } from '@/content/home';
import { MEMBERS_SEO } from '@/content/members';
import approvedMembers from '@/data/approved-members.json';
import { breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { MembersDirectory } from '@/components/site/members/MembersDirectory';
import { WhatsAppButton } from '@/components/site/WhatsAppButton';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = pageMeta(MEMBERS_SEO);

export default function MembersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Members', path: '/members' }])),
        }}
      />
      <section className="border-b border-line bg-paper-50" aria-labelledby="members-title">
        <div className="container-site py-12 md:py-16">
          <p className="eyebrow">{HOME_MEMBERS.eyebrow}</p>
          <h1 id="members-title" className="display-title mt-3 max-w-3xl text-[clamp(1.9rem,3.8vw,2.8rem)]">
            Foundation members
          </h1>
          <p className="mt-4 max-w-[64ch] text-[1.02rem] leading-relaxed text-muted">
            Approved member names of Avinya Care Foundation, listed alphabetically. Only names are published — with consent.
            No contact details or photographs are shown.
          </p>
          <div id="become-member" className="mt-7 scroll-mt-24 rounded-[14px] border border-line bg-white p-6 md:p-7">
            <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <p className="eyebrow">{HOME_MEMBERSHIP.eyebrow}</p>
                <h2 className="display-title mt-2 text-[clamp(1.25rem,1.1rem+.7vw,1.5rem)]">{HOME_MEMBERSHIP.title}</h2>
                <p className="mt-2 text-[0.94rem] leading-relaxed text-muted">{HOME_MEMBERSHIP.intro}</p>
                {MEMBERSHIP_FORM_URL ? null : <p className="mt-2 text-[0.84rem] text-muted">{HOME_MEMBERSHIP.fallbackNote}</p>}
              </div>
              {MEMBERSHIP_FORM_URL ? (
                <Button asChild variant="primary" size="lg">
                  <a href={MEMBERSHIP_FORM_URL} target="_blank" rel="noopener noreferrer">
                    {HOME_MEMBERSHIP.buttonLabel} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              ) : (
                <WhatsAppButton topic="membership" label={HOME_MEMBERSHIP.buttonLabel} size="lg" />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-site">
          <MembersDirectory members={approvedMembers} />
        </div>
      </section>

      <section className="bg-paper-50 py-12" aria-label="Related pages">
        <div className="container-site flex flex-wrap items-center gap-3">
          <Button asChild variant="outline">
            <Link href="/mission">Our mission</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/get-involved">
              Get involved <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/camps">Our Health Camps</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
