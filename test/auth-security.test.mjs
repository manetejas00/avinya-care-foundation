import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (relative) => readFileSync(new URL(`../${relative}`, import.meta.url), 'utf8');

test('staff login verifies an existing password without account provisioning', () => {
  const auth = read('api/admin-auth.php');
  assert.match(auth, /password_verify\(\$password/);
  const login = auth.slice(auth.indexOf('// Action: Login'), auth.indexOf('session_regenerate_id'));
  assert.doesNotMatch(login, /INSERT INTO|UPDATE|password_hash\(|seedDefaultUsers/);
});

test('legacy reset routes are disabled and legacy sessions rejected', () => {
  assert.match(read('api/admin-auth.php'), /Account reset is unavailable/);
  assert.match(read('api/db.php'), /!str_starts_with\(\$token, 'AVG3-SESS-'/);
});

test('analytics never forwards caller-supplied fields or query strings', () => {
  const source = read('lib/analytics.ts');
  assert.match(source, /send_page_view: false/);
  assert.match(source, /includes\('\?'\)/);
  assert.match(source, /\^G-\[A-Z0-9\]\+\$/i);
  assert.doesNotMatch(source, /form_submitted|getParameter/);
});

test('confirmation dispatch is single and failed requests cannot fabricate bookings', () => {
  const form = read('api/submit-form.php');
  assert.equal((form.match(/sendPHPSMTP\(\$email,/g) || []).length, 1);
  const modal = read('components/site/diagnostics/TestBookingModal.tsx');
  assert.match(modal, /response\.status !== 'ok' \|\| !response\.booking/);
  assert.doesNotMatch(modal, /Math\.random\(\)/);
  const donate = read('components/site/modals/DonateModal.tsx');
  assert.match(donate, /response\.status !== 'ok'/);
});

test('public sign-in surfaces do not publish default credentials', () => {
  const layouts = [read('app/layout.tsx'), read('components/site/Navbar.tsx'), read('components/site/Footer.tsx')].join('\n');
  assert.doesNotMatch(layouts, /Demo@|defaultPassword|quickAccountSelect/);
  const robots = read('app/robots.ts');
  assert.match(robots, /'\/admin'/);
  const adminLogin = read('app/admin/login/page.tsx');
  assert.match(adminLogin, /autoComplete="current-password"/);
});
