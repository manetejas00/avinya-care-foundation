import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (rel) => readFile(new URL(`../${rel}`, import.meta.url), 'utf8');

const PRIMARY_NAV = [
  '/',
  '/mission',
  '/rac-project',
  '/camps',
  '/about',
  '/members',
  '/gallery',
  '/diagnostic-services',
  '/donate',
];

test('every primary navigation item points to a dedicated page that exists', async () => {
  const brand = await read('content/brand.ts');
  const hrefs = [...brand.matchAll(/href: '(\/[^']*)'/g)].map((match) => match[1]);
  const internalPages = new Set(hrefs.map((href) => href.split('#')[0]));
  for (const page of PRIMARY_NAV) {
    assert.ok(internalPages.has(page), `navigation should link to ${page}`);
  }
  assert.doesNotMatch(brand, /href: '\/(services|contact)'/);
  for (const page of ['/', 'mission', 'rac-project', 'camps', 'about', 'members', 'gallery', 'diagnostic-services', 'donate']) {
    const rel = page === '/' ? 'app/(site)/page.tsx' : `app/(site)/${page}/page.tsx`;
    const source = await read(rel);
    if (page !== '/') assert.match(source, /export const metadata/, `${rel} should export metadata`);
  }
  const faqs = await read('app/(site)/faqs/page.tsx');
  assert.match(faqs, /PageHero/, '/faqs should use the shared PageHero');
});

test('primary navigation follows the brief and contact remains accessible in the footer', async () => {
  const brand = await read('content/brand.ts');
  assert.match(brand, /export const MOBILE_NAV_LINKS = NAV_LINKS/);
  assert.match(brand, /label: 'Diagnostics', href: '\/diagnostic-services'/);
  const navbar = await read('components/site/Navbar.tsx');
  assert.match(navbar, /NAV_LINKS\.map/);
  assert.match(navbar, /MOBILE_NAV_LINKS\.map/);
  assert.match(navbar, /WhatsAppButton/);
  assert.doesNotMatch(navbar, /href="\/contact"|href="\/services"|href="\/#contact"/);
  const footer = await read('components/site/Footer.tsx');
  assert.match(footer, /href: '\/contact'/);
  const sitemap = await read('app/sitemap.ts');
  for (const page of ['/services', '/news', '/contact', '/stories']) {
    assert.match(sitemap, new RegExp(`canonical\\('${page}'\\)`));
  }
});
