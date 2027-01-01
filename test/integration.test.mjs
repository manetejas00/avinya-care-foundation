import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';

const read = (rel) => readFile(new URL(`../${rel}`, import.meta.url), 'utf8');
const exists = async (rel) => {
  try { await access(new URL(`../${rel}`, import.meta.url)); return true; } catch { return false; }
};

test('NGO exposes read-only diagnostics integration proxy with sanitisation and fallback', async () => {
  const server = await read('server.mjs');
  assert.match(server, /\/api\/v1\/integration\/tests/);
  assert.match(server, /\/api\/v1\/integration\/packages/);
  assert.match(server, /X-Integration-Key/);
  assert.match(server, /DIAGNOSTICS_INTEGRATION_KEY/);
  assert.match(server, /AbortController/);
  assert.match(server, /stale: true/);
  assert.match(server, /DIAGNOSTIC_FILTERS/);
  const filtersBlock = server.slice(server.indexOf('const DIAGNOSTIC_FILTERS'), server.indexOf('async function fetchDiagnosticCatalogue'));
  assert.doesNotMatch(filtersBlock, /b2bPrice|margin\s*:/);
  assert.equal(await exists('api/integration/index.php'), true);
  const php = await read('api/integration/index.php');
  assert.match(php, /DIAGNOSTICS_INTEGRATION_KEY/);
  assert.match(php, /in_array\(\$resource, \['health', 'tests', 'packages'\]/);
  const ht = await read('.htaccess');
  assert.match(ht, /api\/v1\/integration/);
});

test('diagnostics services page integrates cross-site links and fallback UI', async () => {
  const page = await read('app/(site)/diagnostic-services/page.tsx');
  const catalogue = await read('components/site/diagnostics-integration/DiagnosticsCatalogue.tsx');
  const footer = await read('components/site/Footer.tsx');
  assert.match(page, /Avinya Diagnostics/);
  assert.match(page, /Explore diagnostic tests/);
  assert.match(page, /diagnosticsUrl\('\/tests'\)/);
  assert.match(page, /diagnosticsUrl\('\/health-packages'\)/);
  assert.match(catalogue, /loadDiagnosticTestsCatalogue/);
  assert.match(catalogue, /temporarily unavailable/);
  assert.match(catalogue, /diagnosticsUrl\(`\/tests\/\$\{test\.id\}`\)/);
  assert.match(catalogue, /diagnosticsUrl\('\/health-packages'\)/);
  const bridge = await read('components/site/home/DiagnosticsBridge.tsx');
  assert.match(bridge, /\/diagnostic-services/);
  assert.match(footer, /diagnosticsUrl/);
  const integration = await read('content/integration.ts');
  assert.match(integration, /diagnostics\.avinyacarefoundation\.org/);
  const home = await read('app/(site)/page.tsx');
  assert.match(home, /DiagnosticsBridge/);
  for (const source of [page, catalogue]) {
    assert.doesNotMatch(source, /DIAGNOSTICS_INTEGRATION_KEY/);
  }
});

test('diagnostics repository integration API and foundation links exist', async (t) => {
  const diagRoot = new URL('../../avinya-diagnostics/', import.meta.url);
  let hasRepo = true;
  try { await access(new URL('backend/controllers/IntegrationController.php', diagRoot)); } catch { hasRepo = false; }
  if (!hasRepo) { t.skip('Sibling diagnostics repository not present'); return; }
  const controller = await readFile(new URL('backend/controllers/IntegrationController.php', diagRoot), 'utf8');
  assert.match(controller, /INTEGRATION_API_KEY/);
  assert.match(controller, /HTTP_X_INTEGRATION_KEY/);
  assert.match(controller, /hash_equals/);
  assert.match(controller, /RateLimiter::guard/);
  const routes = await readFile(new URL('backend/routes/api.php', diagRoot), 'utf8');
  assert.match(routes, /\/v1\/integration\/tests/);
  assert.match(routes, /\/v1\/integration\/packages/);
  assert.match(routes, /\/v1\/integration\/health/);
  const header = await readFile(new URL('components/site/SiteHeader.tsx', diagRoot), 'utf8');
  const footer = await readFile(new URL('components/site/SiteFooter.tsx', diagRoot), 'utf8');
  assert.match(header, /Avinya Diagnostics/);
  assert.match(footer, /\/ngo-support/);
  assert.match(footer, /FOUNDATION/);
  const brand = await readFile(new URL('content/site.ts', diagRoot), 'utf8');
  assert.match(brand, /avinyacarefoundation\.org/);
});
