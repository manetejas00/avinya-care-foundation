import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { loadDonationData } from '../lib/donations.ts';

test('donation data loads both API responses', async () => {
  const calls = [];
  const result = await loadDonationData(async (url, options) => {
    calls.push([url, options.cache]);
    return {
      ok: true,
      json: async () =>
        url.endsWith('/stats')
          ? { status: 'ok', stats: { total: 42 } }
          : { status: 'ok', donations: [{ name: 'Donor' }] },
    };
  });
  assert.deepEqual(calls, [
    ['/api/donations/stats', 'no-store'],
    ['/api/donations/recent', 'no-store'],
  ]);
  assert.equal(result.stats.total, 42);
  assert.equal(result.donations[0].name, 'Donor');
});

test('donation data rejects failed or invalid responses and hides unpublished totals', async () => {
  await assert.rejects(
    loadDonationData(async () => ({ ok: false })),
    /temporarily unavailable/,
  );
  await assert.rejects(
    loadDonationData(async () => ({ ok: true, json: async () => ({ status: 'error' }) })),
    /response is invalid/,
  );
  const unpublished = await loadDonationData(async () => ({
    ok: true,
    json: async () =>
      ({ status: 'ok', stats: { published: false, total: null }, donations: [] }),
  }));
  assert.equal(unpublished.stats, null);
  assert.deepEqual(unpublished.donations, []);
});

test('donation totals are never calculated client-side', async () => {
  const crowdfunding = await readFile(new URL('../components/site/crowdfunding/CrowdfundingClient.tsx', import.meta.url), 'utf8');
  assert.match(crowdfunding, /loadDonationStats/);
  assert.doesNotMatch(crowdfunding, /stats\.total\s*\+|reduce\(\s*\([^)]*\)\s*=>[^)]*amount/);
  const api = await readFile(new URL('../lib/api.ts', import.meta.url), 'utf8');
  assert.match(api, /loadDonationStats/);
  const donations = await readFile(new URL('../lib/donations.ts', import.meta.url), 'utf8');
  assert.match(donations, /\/api\/donations\/stats/);
  assert.match(donations, /\/api\/donations\/recent/);
});
