import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const phpAvailable = [process.env.PHP_BINARY, 'php'].filter(Boolean).some(
  (binary) => spawnSync(binary, ['--version'], { stdio: 'ignore' }).status === 0,
);

test('the retired admin dashboard is not present in the public frontend', async () => {
  const outFiles = await import('node:fs/promises').then((fs) =>
    fs.readdir(new URL('../out/', import.meta.url)).catch(() => []),
  );
  const publicFiles = await import('node:fs/promises').then((fs) =>
    fs.readdir(new URL('../public/', import.meta.url)).catch(() => []),
  );
  for (const name of [...outFiles, ...publicFiles]) {
    assert.notEqual(String(name).toLowerCase(), 'admin.html');
  }
  const layout = await readFile(new URL('../app/layout.tsx', import.meta.url), 'utf8');
  assert.match(layout, /<html lang="en"/);
  assert.doesNotMatch(layout, /admin\.html/);
});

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
