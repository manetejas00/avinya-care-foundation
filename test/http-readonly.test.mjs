import test from 'node:test';
import assert from 'node:assert/strict';

// This suite is intentionally opt-in and restricted to a local test server.
const base = new URL(process.env.TEST_BASE_URL || 'http://127.0.0.1:31879');
if (!['127.0.0.1', 'localhost', '[::1]'].includes(base.hostname)) {
  throw new Error('The read-only HTTP suite only permits a local server.');
}

test('public pages and gallery service are served', async () => {
  for (const path of ['/', '/', '/', '/api/gallery', '/api/crowdfunding']) {
    const response = await fetch(new URL(path, base));
    assert.equal(response.status, 200, path);
  }
});

test('internal source and configuration are not served', async () => {
  for (const path of ['/server.mjs', '/config/environment.mjs', '/services/donations/donationStats.mjs', '/.env']) {
    const response = await fetch(new URL(path, base));
    assert.equal(response.status, 403, path);
  }
});

test('public gallery and donation statistics endpoints have their expected response shape', async () => {
  const galleryResponse = await fetch(new URL('/api/gallery', base));
  assert.equal(galleryResponse.status, 200);
  const gallery = await galleryResponse.json();
  assert.equal(gallery.status, 'ok');
  assert.ok(Array.isArray(gallery.data));

  const statsResponse = await fetch(new URL('/api/donations/stats', base));
  assert.equal(statsResponse.status, 200);
  const stats = await statsResponse.json();
  assert.equal(stats.status, 'ok');
  assert.equal(stats.published, false);
  assert.equal(stats.stats.total, null);
});

test('information pages stay public while test files remain private', async () => {
  for (const path of ['/about', '/services', '/news', '/contact', '/stories', '/donate', '/get-involved', '/assistance', '/transparency', '/privacy', '/terms', '/events']) {
    const response = await fetch(new URL(path, base));
    assert.equal(response.status, 200, path);
  }
  assert.equal((await fetch(new URL('/test/config.test.mjs', base))).status, 403);
});
