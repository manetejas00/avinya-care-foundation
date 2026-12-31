import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { ApiError, fetchJson, fetchWithFallback } from '../lib/http.ts';

function stubFetch(handler) {
  const original = globalThis.fetch;
  globalThis.fetch = handler;
  return () => {
    globalThis.fetch = original;
  };
}

test('API client requests and parses JSON', async () => {
  let capturedUrl;
  let capturedAccept;
  const restore = stubFetch(async (url, init) => {
    capturedUrl = url;
    capturedAccept = init.headers.Accept;
    return { ok: true, text: async () => ' {"status":"ok"} ' };
  });
  try {
    const data = await fetchJson('/api/test');
    assert.equal(capturedUrl, '/api/test');
    assert.equal(capturedAccept, 'application/json');
    assert.equal(data.status, 'ok');
  } finally {
    restore();
  }
});

test('API client distinguishes failed, empty, HTML and malformed responses', async () => {
  const restore = stubFetch(async () => ({ ok: false, status: 503, text: async () => '{}' }));
  try {
    await assert.rejects(fetchJson('/test'), ApiError);
  } finally {
    restore();
  }
  for (const [body, message] of [
    [' ', /Empty response/],
    ['<html>', /unexpected page/],
    ['{', /invalid response/],
  ]) {
    const restoreCase = stubFetch(async () => ({ ok: true, text: async () => body }));
    try {
      await assert.rejects(fetchJson('/test'), message);
    } finally {
      restoreCase();
    }
  }
});

test('API client preserves primary and fallback behavior', async () => {
  const calls = [];
  const restore = stubFetch(async (url) => {
    calls.push(url);
    if (url === '/api/primary') return { ok: false, status: 503, text: async () => '{"status":"error"}' };
    return { ok: true, text: async () => '{"status":"ok","value":7}' };
  });
  try {
    const healed = await fetchWithFallback('/api/primary', '/api/fallback');
    assert.deepEqual(calls, ['/api/primary', '/api/fallback']);
    assert.equal(healed.value, 7);
    await assert.rejects(fetchWithFallback('/api/primary'), ApiError);
  } finally {
    restore();
  }
});

test('diagnostic catalogue client loads endpoints through the shared API client', async () => {
  const source = await readFile(new URL('../components/site/diagnostics/DiagnosticTestsClient.tsx', import.meta.url), 'utf8');
  assert.match(source, /loadDiagnosticTestsClient/);
  assert.match(source, /from '@\/lib\/api'/);
  const detail = await readFile(new URL('../components/site/diagnostics/TestDetail.tsx', import.meta.url), 'utf8');
  assert.match(detail, /loadDiagnosticTestsClient/);
  const api = await readFile(new URL('../lib/api.ts', import.meta.url), 'utf8');
  assert.match(api, /\/api\/healthcare\/tests/);
  assert.match(api, /\/api\/healthcare\/tests\.php/);
  assert.match(api, /\/api\/diagnostic-booking\.php/);
});
