import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';

const exists = async (rel) => {
  try { await access(new URL(`../${rel}`, import.meta.url)); return true; } catch { return false; }
};
const read = (rel) => readFile(new URL(`../${rel}`, import.meta.url), 'utf8');

test('diagnostic routes, components, services and APIs are removed', async () => {
  for (const rel of [
    'app/(site)/test/[id]/page.tsx',
    'app/(site)/test/view/page.tsx',
    'components/site/diagnostics/TestBookingModal.tsx',
    'components/site/diagnostics/TestDetail.tsx',
    'app/admin/tests/page.tsx',
    'api/diagnostic-booking.php',
    'api/diagnostic-validation.php',
    'api/test-detail.php',
    'api/healthcare/tests.php',
    'services/healthcare/diagnosticDetail.mjs',
    'services/healthcare/diagnosticValidation.mjs',
    'content/diagnostics.ts',
    'lib/diagnostics.ts',
    'data/seed_diagnostic_tests.json',
  ]) {
    assert.equal(await exists(rel), false, `${rel} should be deleted`);
  }
});

test('admin, home and content no longer reference diagnostic bookings, tests or biomarker booking', async () => {
  const shell = await read('components/admin/AdminShell.tsx');
  const dashboard = await read('app/admin/page.tsx');
  const home = await read('content/home.ts');
  const footer = await read('components/site/Footer.tsx');
  const pages = await read('content/pages.ts');
  for (const source of [shell, dashboard]) {
    // Centralized admin links to the separate Diagnostics domain are permitted;
    // local NGO diagnostic bookings, tests and admin routes remain removed.
    const withoutExternalAdminLinks = source
      .replace(/const DIAGNOSTICS_ADMIN = [^\r\n]+\r?\n/g, '')
      .replace(/  \{\r?\n    title: 'Diagnostics \(separate domain\)',[\s\S]*?\r?\n  \},\r?\n/g, '');
    assert.doesNotMatch(withoutExternalAdminLinks, /diagnostic|\/admin\/tests|\/admin\/bookings/i);
  }
  for (const source of [home, footer, pages]) {
    assert.doesNotMatch(source, /\/test\/test-|biomarker|Diagnostic booking|diagnostic booking/i);
  }
  const llms = await read('public/llms.txt');
  assert.doesNotMatch(llms, /diagnostic test|biomarker/i);
});

test('snapshot no longer carries diagnostic tests and sitemap has no test routes', async () => {
  const snapshot = JSON.parse(await read('content/catalogue.snapshot.json'));
  assert.equal('tests' in snapshot, false);
  const sitemap = await read('app/sitemap.ts');
  assert.doesNotMatch(sitemap, /getAllTests|\/test\//);
  const server = await read('server.mjs');
  assert.doesNotMatch(server, /\/api\/healthcare\/tests|diagnostic-booking\.php|createTestBooking/);
});
