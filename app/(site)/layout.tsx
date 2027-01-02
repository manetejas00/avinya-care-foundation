import { Navbar } from '@/components/site/Navbar';
import { Footer } from '@/components/site/Footer';
import { SocialDock } from '@/components/site/SocialDock';
import { MobileActionBar } from '@/components/site/MobileActionBar';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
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
        {children}
      </main>
      <Footer />
      <div className="h-0 md:h-0" aria-hidden="true" />
      <SocialDock />
      {/* End-of-document clearance so the fixed mobile bottom nav never covers
          the final footer/data rows (height matches MobileActionBar + margin). */}
      <div aria-hidden="true" className="h-[calc(5.75rem+env(safe-area-inset-bottom))] md:hidden" />
      <MobileActionBar />
    </>
  );
}
