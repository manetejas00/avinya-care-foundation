import Link from 'next/link';
import { Home, CalendarDays, UserPlus, MessageCircle } from 'lucide-react';
import { waLink } from '@/lib/whatsapp';

const ITEM =
  'flex min-h-[48px] flex-1 flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[0.7rem] font-bold leading-none text-navy-800';

/**
 * Mobile-first sticky action bar for the Foundation:
 * Home · Camps · Membership · WhatsApp. Content is padded at the bottom of
 * `main` so the bar never covers page content.
 */
export function MobileActionBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/97 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden print:hidden"
    >
      <ul className="flex items-stretch divide-x divide-line/70">
        <li className="flex flex-1">
          <Link href="/" className={ITEM}>
            <Home className="h-5 w-5 text-orange-600" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </li>
        <li className="flex flex-1">
          <Link href="/camps" className={ITEM}>
            <CalendarDays className="h-5 w-5 text-orange-600" aria-hidden="true" />
            <span>Camps</span>
          </Link>
        </li>
        <li className="flex flex-1">
          <Link href="/members#become-member" className={ITEM}>
            <UserPlus className="h-5 w-5 text-orange-600" aria-hidden="true" />
            <span>Membership</span>
          </Link>
        </li>
        <li className="flex flex-1">
          <a
            href={waLink('general')}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp (opens in a new tab)"
            className={`${ITEM} bg-blue-700 text-white`}
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </li>
      </ul>
    </nav>
  );
}
