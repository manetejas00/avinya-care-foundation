import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (rel) => readFile(new URL(`../${rel}`, import.meta.url), 'utf8');

test('every internal menu item points to a dedicated page that exists', async () => {
  const brand = await read('content/brand.ts');
  const hrefs = [...brand.matchAll(/href: '(\/[^']*)'/g)].map((match) => match[1]);
  const internalPages = new Set(hrefs.filter((href) => !href.startsWith('/test/')).map((href) => href.split('#')[0]));
  for (const page of ['/about', '/mission', '/camps', '/services', '/rac-project', '/members', '/gallery', '/contact']) {
    assert.ok(internalPages.has(page), `navigation should link to ${page}`);
  }
  for (const page of ['/services', '/news', '/contact', '/stories']) {
    const rel = page === '/services' ? 'app/(site)/services/page.tsx' : `app/(site)/${page.slice(1)}/page.tsx`;
    const source = await read(rel);
    assert.match(source, /export const metadata/, `${page} should export metadata`);
  }
  for (const page of ['mission', 'members', 'rac-project']) {
    const source = await read(`app/(site)/${page}/page.tsx`);
    assert.match(source, /export const metadata/, `/${page} should export metadata`);
  }
  const faqs = await read('app/(site)/faqs/page.tsx');
  assert.match(faqs, /PageHero/, '/faqs should use the shared PageHero');
});

test('menu anchors were replaced with dedicated routes in navbar and mobile menu', async () => {
  const brand = await read('content/brand.ts');
  assert.doesNotMatch(brand, /href: '\/#(what-we-do|news|contact|stories|impact|health-connect)'/);
  const navbar = await read('components/site/Navbar.tsx');
  assert.match(navbar, /href="\/contact"/);
  assert.doesNotMatch(navbar, /#contact/);
  const sitemap = await read('app/sitemap.ts');
  for (const page of ['/services', '/news', '/contact', '/stories']) {
    assert.match(sitemap, new RegExp(`canonical\\('${page}'\\)`));
  }
});
