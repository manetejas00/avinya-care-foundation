import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

const sourceUrl = new URL('../lib/whatsapp.ts', import.meta.url);
const source = readFileSync(sourceUrl, 'utf8');
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: 'CommonJS', target: 'ES2022' },
});

const mod = { exports: {} };
const requireStub = (id) => {
  if (id === '@/content/brand') {
    return {
      BRAND: {
        whatsapp: 'https://wa.me/917447441116',
        siteUrl: 'https://avinyacarefoundation.org',
      },
    };
  }
  throw new Error(`Unexpected import: ${id}`);
};
new Function('exports', 'require', 'module', outputText)(mod.exports, requireStub, mod);
const { buildFoundationEnquiryMessage, waLink } = mod.exports;

test('Foundation WhatsApp template includes context, page link and editable patient fields', () => {
  const message = buildFoundationEnquiryMessage({
    serviceName: 'Cancer screening enquiry',
    category: 'Cancer screening',
    includedItems: ['Awareness session', 'Screening guidance'],
    pageUrl: 'https://avinyacarefoundation.org/services',
  });

  assert.match(message, /Hello, I would like to enquire about the following:/);
  assert.match(message, /\* Test\/Package\/Service Name: Cancer screening enquiry/);
  assert.match(message, /\* Included Tests\/Services: Awareness session; Screening guidance/);
  assert.match(message, /\* Service Category: Cancer screening/);
  assert.match(message, /\* Website Page Link: https:\/\/avinyacarefoundation\.org\/services/);
  assert.match(message, /\* Name:/);
  assert.match(message, /\* Additional Requirements:/);
  assert.match(message, /Please share availability and further details\./);
  assert.doesNotMatch(message, /₹|UPI|payment amount/i);
});

test('topic links use the official WhatsApp number and encoded template', () => {
  const link = waLink('membership', 'https://avinyacarefoundation.org/members');
  assert.match(link, /^https:\/\/wa\.me\/917447441116\?text=/);
  const decoded = decodeURIComponent(new URL(link).searchParams.get('text'));
  assert.match(decoded, /Free Foundation membership/);
  assert.match(decoded, /https:\/\/avinyacarefoundation\.org\/members/);
});
