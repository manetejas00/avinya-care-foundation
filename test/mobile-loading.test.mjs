import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';

const root = new URL('../', import.meta.url);

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true }).catch(() => []);
  const files = [];
  for (const entry of entries) {
    if (['node_modules', '.next', 'out', 'archive', '.git'].includes(entry.name)) continue;
    const full = new URL(entry.name + (entry.isDirectory() ? '/' : ''), directory);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}

test('frontend sources avoid third-party script and blocking font CDNs', async () => {
  const files = [...(await walk(new URL('app/', root))), ...(await walk(new URL('components/', root)))].filter((file) =>
    /\.(tsx|ts)$/.test(file.pathname),
  );
  for (const file of files) {
    const source = await readFile(file, 'utf8');
    for (const [, src] of source.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)) {
      assert.ok(!/^https?:\/\//.test(src), `${file.pathname} blocks on external script ${src}`);
    }
    assert.ok(!/fonts\.googleapis\.com/.test(source), `${file.pathname} links remote Google Fonts`);
  }
});

test('self-hosted fonts and reduced-motion rules are configured', async () => {
  const layout = await readFile(new URL('../app/layout.tsx', import.meta.url), 'utf8');
  assert.match(layout, /from 'next\/font\/google'/);
  assert.match(layout, /display: 'swap'/);
  const css = await readFile(new URL('../app/globals.css', import.meta.url), 'utf8');
  assert.doesNotMatch(css, /@import[^;]*https:/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /:focus-visible/);
});

test('static export pages are self-contained when present', async () => {
  const outIndex = new URL('../out/index.html', import.meta.url);
  const hasBuild = await stat(outIndex).then(() => true).catch(() => false);
  if (!hasBuild) return;
  const html = await readFile(outIndex, 'utf8');
  assert.ok(html.length > 2000);
  assert.ok(!/fonts\.googleapis\.com/.test(html), 'export must not reference remote Google Fonts');
  assert.ok(!/<script[^>]+src="https?:\/\//.test(html), 'export must not load external scripts');
  assert.ok(/rel="canonical" href="https:\/\/avinyacarefoundation\.org\/?"/.test(html));
  assert.ok(/No one should face a health crisis alone/.test(html));
});
