import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (rel) => readFile(new URL(`../${rel}`, import.meta.url), 'utf8');

test('donate page provides the full step-by-step donation journey', async () => {
  const page = await read('app/(site)/donate/page.tsx');
  const experience = await read('components/site/donate/DonateExperience.tsx');
  assert.match(page, /DonateExperience/);
  assert.match(page, /Metadata/);
  assert.match(experience, /const PRESETS = \[100, 300, 500, 1000, 2500, 5000\]/);
  assert.match(experience, /Custom amount/);
  assert.match(experience, /Donate anonymously/);
  assert.match(experience, /Review donation/);
  assert.match(experience, /Download acknowledgement/);
  assert.match(experience, /Share on WhatsApp/);
  assert.match(experience, /validateDonation/);
  assert.match(experience, /payment_status: 'PENDING'/);
  assert.doesNotMatch(experience, /onClick=\{\(\) => submitForm|Math\.random\(/);
  assert.doesNotMatch(experience, /This is a payment receipt/);
  assert.match(experience, /not an official tax receipt or 80G certificate/);
});

test('donation CTAs route to the donate page and crowdfunding links carry campaign context', async () => {
  const navbar = await read('components/site/Navbar.tsx');
  const home = await read('components/site/home/HomeSections.tsx');
  const homeContent = await read('content/home.ts');
  const crowd = await read('components/site/crowdfunding/CrowdfundingClient.tsx');
  const brand = await read('content/brand.ts');
  assert.match(brand, /\{ label: 'Donate', href: '\/donate' \}/);
  assert.match(navbar, /NAV_LINKS\.map/);
  assert.match(home, /HomeDonateSection/);
  assert.match(homeContent, /href: '\/donate'/);
  assert.match(crowd, /\/donate\?campaign=/);
  assert.match(crowd, /Search project proposals/);
});

test('gallery has category filters, search and lightbox controls', async () => {
  const gallery = await read('components/site/gallery/GalleryClient.tsx');
  assert.match(gallery, /CATEGORY_GROUPS/);
  assert.match(gallery, /'Healthcare Camps'/);
  assert.match(gallery, /Search the gallery/);
  assert.match(gallery, /aria-pressed=/);
  assert.match(gallery, /Previous gallery item/);
  assert.match(gallery, /onTouchStart/);
});

test('admin shell has collapsible grouped sidebar, breadcrumbs and user menu', async () => {
  const shell = await read('components/admin/AdminShell.tsx');
  assert.match(shell, /NAV_GROUPS/);
  assert.match(shell, /Collapse sidebar/);
  assert.match(shell, /aria-label="Breadcrumb"/);
  assert.match(shell, /aria-haspopup="menu"/);
  assert.match(shell, /SIDEBAR_KEY/);
  assert.match(shell, /aria-current="page"/);
});

test('admin tables support sorting, pagination, CSV export and confirmation-safe actions', async () => {
  const ui = await read('components/admin/AdminUi.tsx');
  assert.match(ui, /export function useSortedRows/);
  assert.match(ui, /export function SortableTh/);
  assert.match(ui, /export function Pagination/);
  assert.match(ui, /export function ExportCsvButton/);
  assert.match(ui, /text\/csv/);
  for (const page of ['app/admin/submissions/page.tsx', 'app/admin/users/page.tsx', 'app/admin/logs/page.tsx']) {
    const source = await read(page);
    assert.match(source, /ExportCsvButton/, `${page} should export CSV`);
    assert.match(source, /Pagination/, `${page} should paginate`);
    assert.match(source, /SortableTh/, `${page} should sort`);
  }
  assert.equal(await read('app/admin/bookings/page.tsx').then(() => true, () => false), false, 'admin bookings page should be removed');
  const dashboard = await read('app/admin/page.tsx');
  assert.doesNotMatch(dashboard, /Diagnostic bookings|\/admin\/bookings/);
  const shell = await read('components/admin/AdminShell.tsx');
  assert.doesNotMatch(shell, /\/admin\/bookings|Diagnostic bookings/);
  assert.match(dashboard, /Verified donations/);
  assert.match(dashboard, /Pending tasks/);
  assert.match(dashboard, /last 7 days/i);
  assert.match(dashboard, /Donation payment status/);
  const submissions = await read('app/admin/submissions/page.tsx');
  assert.match(submissions, /const canVerifyDonations = role === 'admin'/);
});

test('camp registrations have compact mobile cards without losing the full reference or actions', async () => {
  const camps = await read('app/admin/camps/page.tsx');
  assert.match(camps, /reference\.length > 20 \? `\$\{reference\.slice\(0, 10\)\}…\$\{reference\.slice\(-5\)\}`/);
  assert.match(camps, /className="space-y-3 md:hidden"/);
  assert.match(camps, /className="hidden md:block"[\s\S]*<AdminTable caption="Health camp registrations">/);
  for (const label of ['Reference', 'Camp', 'Participant', 'Phone', 'Registration status', 'Attendance', 'Registered']) {
    assert.match(camps, new RegExp(`>${label}<`));
  }
  assert.match(camps, /View full registration/);
  assert.match(camps, /<DialogTitle className="break-all">Camp registration \{selected\.reference\}<\/DialogTitle>/);
  assert.match(camps, /<Pagination page=\{page\}/);
  assert.match(camps, /onChange=\{\(event\) => setSort\(\{/);
  assert.match(camps, /event\.target\.value === 'created' \? 'desc' : 'asc'/);
});

test('sitemap and llms.txt expose the donate page', async () => {
  const sitemap = await read('app/sitemap.ts');
  assert.match(sitemap, /canonical\('\/donate'\)/);
  const llms = await read('public/llms.txt');
  assert.match(llms, /avinyacarefoundation\.org\/donate/);
});
