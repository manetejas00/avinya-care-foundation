import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const phpAvailable = [process.env.PHP_BINARY, 'php'].filter(Boolean).some(
  (binary) => spawnSync(binary, ['--version'], { stdio: 'ignore' }).status === 0,
);

test('admin panel pages are exported as noindex static pages', async () => {
  const fs = await import('node:fs/promises');
  const outFiles = await fs.readdir(new URL('../out/', import.meta.url)).catch(() => []);
  if (outFiles.includes('admin.html')) {
    const adminHtml = await readFile(new URL('../out/admin.html', import.meta.url), 'utf8');
    assert.match(adminHtml, /noindex/i);
    await fs.stat(new URL('../out/admin/login.html', import.meta.url));
    const loginHtml = await readFile(new URL('../out/admin/login.html', import.meta.url), 'utf8');
    assert.match(loginHtml, /noindex/i);
  }
  const layout = await readFile(new URL('../app/admin/layout.tsx', import.meta.url), 'utf8');
  assert.match(layout, /robots: \{ index: false, follow: false \}/);
  const publicFiles = await fs.readdir(new URL('../public/', import.meta.url)).catch(() => []);
  assert.ok(!mediumIncludes(publicFiles, 'admin.html'));
});

function mediumIncludes(list, value) {
  return list.some((entry) => String(entry).toLowerCase() === value);
}

test('password reset store persists a verifiable hash and atomically revokes the link and sessions', { skip: !phpAvailable }, () => {
  const result = execFileSync(phpAvailable ? process.env.PHP_BINARY || 'php' : 'php', [fileURLToPath(new URL('./password-reset-store.test.php', import.meta.url))], {
    encoding: 'utf8',
  });
  assert.match(result, /rollback passed/);
});

test('admin authentication API keeps password reset actions server-side', async () => {
  const auth = await readFile(new URL('../api/admin-auth.php', import.meta.url), 'utf8');
  assert.match(auth, /forgot_password/);
  assert.match(auth, /reset_password/);
});
