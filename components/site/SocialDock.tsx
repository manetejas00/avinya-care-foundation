'use client';

import * as React from 'react';
import { ArrowUp, Phone } from 'lucide-react';
import { BRAND } from '@/content/brand';
import { SocialIcon } from '@/components/site/SocialIcon';

export function SocialDock() {
  const [showTop, setShowTop] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 640);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2 print:hidden">
      {showTop ? (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest-900/15 bg-white/95 text-forest-900 shadow-soft transition-colors hover:border-forest-900/40"
          aria-label="Back to top"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      ) : null}
      <a
        href={BRAND.phoneTel}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest-900/15 bg-white/95 text-forest-900 shadow-soft transition-colors hover:border-sage-600 hover:text-sage-700 sm:hidden"
        aria-label={`Call ${BRAND.phoneDisplay}`}
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
      </a>
      <a
        href={BRAND.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-13 w-13 items-center justify-center rounded-full bg-sage-700 text-white shadow-lift transition-colors hover:bg-sage-800"
        aria-label={`Chat with ${BRAND.name} on WhatsApp`}
        title="WhatsApp"
      >
        <SocialIcon name="whatsapp" className="h-6 w-6" />
      </a>
    </div>
  );
}
