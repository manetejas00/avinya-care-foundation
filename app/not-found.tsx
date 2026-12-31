import Link from 'next/link';
import { ArrowRight, Home } from 'lucide-react';
import { Navbar } from '@/components/site/Navbar';
import { Footer } from '@/components/site/Footer';
import { SocialDock } from '@/components/site/SocialDock';

export default function NotFound() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy-900 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <section className="bg-paper-50 py-20 md:py-28">
          <div className="container-narrow text-center">
            <p className="font-extrabold text-[clamp(4rem,12vw,7rem)] leading-none text-navy-900/10">404</p>
            <p className="eyebrow justify-center">Page not found</p>
            <h1 className="display-title mt-3 text-[clamp(2.2rem,4.4vw,3.2rem)]">We couldn’t find that page.</h1>
            <p className="mx-auto mt-4 max-w-md text-[1rem] leading-relaxed text-muted">
              The page you are looking for may have moved, been retired, or the link may be incorrect. Explore the
              foundation or reach out to our team for help.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-[10px] bg-orange-500 px-6 text-[0.95rem] font-bold text-white shadow-[0_6px_16px_rgba(242,107,15,.28)] transition-colors hover:bg-orange-600"
              >
                <Home className="h-4 w-4" aria-hidden="true" /> Back to home
              </Link>
              <Link
                href="/services"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-[10px] border border-blue-700/40 bg-white px-6 text-[0.95rem] font-bold text-blue-700 transition-colors hover:border-blue-700 hover:bg-blue-50"
              >
                Our services <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/assistance"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-[10px] border border-blue-700/40 bg-white px-6 text-[0.95rem] font-bold text-blue-700 transition-colors hover:border-blue-700 hover:bg-blue-50"
              >
                Request support
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <SocialDock />
    </>
  );
}
