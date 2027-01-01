import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (rel) => readFile(new URL(`../${rel}`, import.meta.url), 'utf8');

test('foundation FAQ page exists with searchable accessible accordion', async () => {
  const page = await read('app/(site)/faqs/page.tsx');
  assert.match(page, /FaqExplorer/);
  assert.match(page, /faqJsonLd/);
  const explorer = await read('components/site/faqs/FaqExplorer.tsx');
  assert.match(explorer, /Search FAQs/);
  assert.match(explorer, /Filter FAQs by category/);
  assert.match(explorer, /<details/);
  assert.match(explorer, /aria-live/);
});

test('FAQ content covers required topics without fabricated claims', async () => {
  const faqs = await read('content/faqs.ts');
  for (const topic of [
    'What is Avinya Care Foundation?',
    'register for an upcoming health camp',
    'tumour marker',
    'donate anonymously',
    '80G',
    'free member',
    'volunteer',
    'personal information protected',
  ]) {
    assert.ok(faqs.toLowerCase().includes(topic.toLowerCase()), `missing FAQ topic: ${topic}`);
  }
  assert.match(faqs, /cannot diagnose or rule out cancer|cannot diagnose cancer/);
  assert.doesNotMatch(faqs, /guarantees (?:a )?(?:100%|full|tax deduction)/i);
  assert.doesNotMatch(faqs, /100% tax(?: deduction| benefit)/i);
});

test('FAQ route is linked from sitemap and footer while primary navigation stays focused', async () => {
  const sitemap = await read('app/sitemap.ts');
  assert.match(sitemap, /canonical\('\/faqs'\)/);
  const footer = await read('components/site/Footer.tsx');
  assert.match(footer, /label: 'FAQs', href: '\/faqs'/);
  const brand = await read('content/brand.ts');
  assert.match(brand, /export const MOBILE_NAV_LINKS = NAV_LINKS/);
  assert.doesNotMatch(brand, /href: '\/faqs'/);
});

test('homepage includes an FAQ preview linking to the FAQ page', async () => {
  const home = await read('app/(site)/page.tsx');
  assert.match(home, /FAQ_ITEMS/);
  const sections = await read('components/site/home/HomeSections.tsx');
  assert.match(sections, /href="\/faqs"/);
});
