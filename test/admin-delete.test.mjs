import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const server = await readFile(new URL('../server.mjs', import.meta.url), 'utf8');
const deletion = server.slice(
  server.indexOf("      if (action === 'delete_record')"),
  server.indexOf("      if (action === 'send_camp_mail')"),
);

async function request(role, payload, method = 'POST', removed = true) {
  const calls = [];
  const context = {
    action: 'delete_record',
    req: { method },
    sessionUser: { role },
    payload,
    sendJson: (code, body) => ({ code, body }),
    submissionStore: {
      remove: async (id) => {
        calls.push(['form', id]);
        return removed;
      },
    },
    deleteAdminRecord: async (type, id) => {
      calls.push([type, id]);
      return removed;
    },
  };
  const response = await vm.runInNewContext(`(async () => { ${deletion} })()`, context);
  return { ...response, calls };
}

test('delete API blocks unauthorized roles and invalid input before touching storage', async () => {
  for (const role of ['doctor', 'diagnostic_provider', 'user']) {
    const result = await request(role, { type: 'form', id: 'SUB-1' });
    assert.equal(result.code, 403);
    assert.equal(result.calls.length, 0);
  }
  for (const payload of [
    { type: 'users', id: '1' },
    { type: 'form', id: '' },
    { type: 'form', id: "x' OR 1=1" },
  ]) {
    const result = await request('admin', payload);
    assert.equal(result.code, 422);
    assert.equal(result.calls.length, 0);
  }
  assert.equal((await request('admin', { type: 'form', id: '1' }, 'GET')).code, 405);
});

test('delete API targets the requested record and reports missing records', async () => {
  for (const role of ['admin', 'manager'])
    for (const type of ['form', 'doctor', 'diagnostic', 'email', 'activity']) {
      const result = await request(role, { type, id: 'record-1' });
      assert.equal(result.code, 200);
      assert.deepEqual(result.calls, [[type, 'record-1']]);
    }
  assert.equal((await request('admin', { type: 'form', id: 'missing' }, 'POST', false)).code, 404);
});

test('booking, log and campaign deletion persists without changing unrelated records', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'admin-records-'));
  try {
    const original = new URL('../services/healthcare/healthcareDb.mjs', import.meta.url);
    const source = (await readFile(original, 'utf8'))
      .replace('fileURLToPath(import.meta.url)', JSON.stringify(fileURLToPath(original)))
      .replace("join(__dirname, '../../cache')", JSON.stringify(dir))
      .replaceAll("'./diagnosticValidation.mjs'", JSON.stringify(new URL('./diagnosticValidation.mjs', original).href))
      .replaceAll("'./healthcareAuthService.mjs'", JSON.stringify(new URL('./healthcareAuthService.mjs', original).href));
    const moduleFile = join(dir, 'database.mjs');
    await writeFile(moduleFile, source);
    await writeFile(
      join(dir, 'healthcare_db.json'),
      JSON.stringify({
        appointments: [{ id: 'a' }, { booking_id: 'b' }],
        testBookings: [{ id: 't' }],
        notificationLogs: [{ id: 'n' }],
        activityLogs: [{ log_id: 'l' }],
        crowdfundingCampaigns: [{ campaign_id: 'c' }, { id: 'd' }],
        users: [],
        diagnosticProviders: [],
      }),
    );
    const db = await import(pathToFileURL(moduleFile).href);
    for (const [type, id] of [
      ['doctor', 'a'],
      ['diagnostic', 't'],
      ['email', 'n'],
      ['activity', 'l'],
    ]) {
      assert.equal(await db.deleteAdminRecord(type, id), true);
      assert.equal(await db.deleteAdminRecord(type, id), false);
    }
    await assert.rejects(db.deleteAdminRecord('users', '1'), /Unsupported/);
    assert.equal(await db.deleteCrowdfundingCampaign('c'), true);
    const reloaded = await import(pathToFileURL(moduleFile).href + '?reload');
    assert.deepEqual((await reloaded.getCrowdfundingCampaigns()).map((row) => row.campaign_id || row.id), ['d']);
    assert.deepEqual((await reloaded.getDb()).appointments, [{ booking_id: 'b' }]);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('admin panel is wired to the existing admin APIs', async () => {
  const layout = await readFile(new URL('../app/admin/layout.tsx', import.meta.url), 'utf8');
  assert.match(layout, /AdminProvider/);
  assert.match(layout, /robots/);
  const login = await readFile(new URL('../app/admin/login/page.tsx', import.meta.url), 'utf8');
  assert.match(login, /adminLogin|login\(/);
  const client = await readFile(new URL('../lib/admin.ts', import.meta.url), 'utf8');
  assert.match(client, /\/api\/admin-auth\.php/);
  assert.match(client, /\/api\/admin-data\.php/);
  const htaccess = await readFile(new URL('../.htaccess', import.meta.url), 'utf8');
  assert.doesNotMatch(htaccess, /RewriteRule \^admin/);
});
