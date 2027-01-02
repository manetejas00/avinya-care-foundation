import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';

const read = (rel) => readFile(new URL(`../${rel}`, import.meta.url), 'utf8');
const exists = async (rel) => {
  try {
    await access(new URL(`../${rel}`, import.meta.url));
    return true;
  } catch {
    return false;
  }
};

test('WhatsApp link builder encodes non-sensitive prefilled messages to the official number', async () => {
  const lib = await read('lib/whatsapp.ts');
  const brand = await read('content/brand.ts');
  assert.match(lib, /export function waLinkForMessage/);
  assert.match(lib, /encodeURIComponent\(message\)/);
  assert.match(lib, /BRAND\.whatsapp/);
  assert.match(lib, /WHATSAPP_TEMPLATES/);
  assert.match(brand, /whatsappNumber: '917447441116'/);
  assert.match(brand, /whatsapp: 'https:\/\/wa\.me\/917447441116'/);
  assert.match(lib, /I would like to know more about your cancer screening and patient support services/);
  assert.match(lib, /Hello, I would like to enquire about the following:/);
  assert.match(lib, /Enquiry Details \(Automatically Filled\)/);
  assert.match(lib, /\* Test\/Package\/Service Name:/);
  assert.match(lib, /\* Website Page Link:/);
  assert.match(lib, /Patient Details \(User Can Fill\)/);
  assert.match(lib, /Please share availability and further details\./);
  const button = await read('components/site/WhatsAppButton.tsx');
  assert.match(button, /usePathname/);
  assert.match(button, /waLink\(topic, pageUrl\)/);
});

test('public enquiry modals and forms were removed; only donation modals remain', async () => {
  const context = await read('components/site/modal-context.tsx');
  assert.match(context, /export type ModalName = 'donate' \| 'donation-guide'/);
  assert.equal(await exists('components/site/modals/SimpleModals.tsx'), false, 'enquiry modal forms must be removed');
  const host = await read('components/site/ModalHost.tsx');
  assert.doesNotMatch(host, /SimpleModals/);
  assert.doesNotMatch(host, /\b(SupportModal|ContactModal|CsrModal|VolunteerModal|NewsletterModal|FeedbackModal)\b/);
  assert.doesNotMatch(host, /case '(support|contact|csr|volunteer|newsletter|feedback)'/);
  const homeSections = await read('components/site/home/HomeSections.tsx');
  assert.doesNotMatch(homeSections, /submitForm\('contact'/);
  assert.doesNotMatch(homeSections, /<form/);
  const navbar = await read('components/site/Navbar.tsx');
  assert.doesNotMatch(navbar, /open\('support'\)/);
  assert.match(navbar, /WhatsAppButton/);
});

test('homepage follows the required section order', async () => {
  const page = await read('app/(site)/page.tsx');
  const order = [
    'HomeHero',
    'HomeMission',
    'HomeVision',
    'HomeRacTeaser',
    'HomeAwareness',
    'HomeAffordable',
    'HomeProgrammes',
    'HomeCamps',
    'HomePatientSupport',
    'HomeAboutSection',
    'HomeTeamPreview',
    'HomeMembersSection',
    'HomePartnersSection',
    'HomeGalleryPreview',
    'HomeImpact',
    'HomeMembershipSection',
    'HomeCsr',
    'HomeDonateSection',
    'HomeFaq',
    'HomeContact',
  ];
  let cursor = -1;
  for (const name of order) {
    const index = page.indexOf(`<${name} />`);
    assert.ok(index > cursor, `${name} should render after the previous section`);
    cursor = index;
  }
});

test('fake impact counters and synthetic analytics are removed', async () => {
  const home = await read('content/home.ts');
  assert.doesNotMatch(home, /IMPACT\.stats|COMMUNITY_VOICES/);
  assert.doesNotMatch(home, /value: 250|value: 150|value: 50,|value: 25,/);
  assert.equal(await exists('components/site/Counter.tsx'), false, 'animated counters component must be removed');
  const server = await read('server.mjs');
  assert.doesNotMatch(server, /Math\.max\(85, Math\.round\(totalActions \* 8\.5/);
  assert.doesNotMatch(server, /securityScore: '100%'/);
  assert.doesNotMatch(server, /const dayUsers = Math\.max\(15/);
  assert.match(server, /No analytics metrics are estimated or displayed/);
});

test('members directory stores names only and renders no contact details', async () => {
  const data = await read('data/approved-members.json');
  const parsed = JSON.parse(data);
  assert.ok(Array.isArray(parsed));
  const directory = await read('components/site/members/MembersDirectory.tsx');
  assert.match(directory, /approved names only/);
  assert.doesNotMatch(directory, /<img|\.phone|\.email|\.address|\.photo|member\.phone|member\.email/);
  const page = await read('app/(site)/members/page.tsx');
  const homeContent = await read('content/home.ts');
  assert.match(page, /MEMBERSHIP_FORM_URL/);
  assert.match(homeContent, /Become a Member — Free/);
  assert.match(page, /WhatsAppButton/);
});

test('pending owner data is gated instead of invented', async () => {
  const rac = await read('content/racProject.ts');
  assert.match(rac, /enabled: false/);
  assert.match(rac, /objectives: \[\]/);
  assert.match(rac, /services: \[\]/);
  const brand = await read('content/brand.ts');
  assert.match(brand, /export const MEMBERSHIP_FORM_URL: string \| null =/);
  assert.match(brand, /NEXT_PUBLIC_MEMBERSHIP_GOOGLE_FORM_URL/);
  const members = await read('app/(site)/members/page.tsx');
  assert.match(members, /id="become-member"/);
});

test('new pages exist and camps use WhatsApp instead of public registration forms', async () => {
  for (const rel of ['app/(site)/mission/page.tsx', 'app/(site)/rac-project/page.tsx', 'app/(site)/members/page.tsx']) {
    assert.equal(await exists(rel), true, `${rel} should exist`);
  }
  const campsPage = await read('app/(site)/camps/page.tsx');
  const campsClient = await read('components/site/camps/CampsClient.tsx');
  assert.doesNotMatch(campsPage, /BRAND\.campFormUrl/);
  assert.doesNotMatch(campsClient, /BRAND\.campFormUrl/);
  assert.match(campsClient, /Registration Open/);
  assert.match(campsClient, /Registration Closed/);
  assert.match(campsClient, /Upcoming Camps/);
  assert.match(campsClient, /Completed Camps/);
  assert.match(campsClient, /WhatsAppButton/);
  const campDetail = await read('app/(site)/camps/[id]/page.tsx');
  assert.doesNotMatch(campDetail, /camp\.formUrl|BRAND\.campFormUrl/);
});

test('scroll-driven motion components are removed or neutralised', async () => {
  assert.equal(await exists('components/site/home/ScrollTypography.tsx'), false);
  assert.equal(await exists('components/site/HeroVideo.tsx'), false);
  const reveal = await read('components/site/Reveal.tsx');
  assert.doesNotMatch(reveal, /IntersectionObserver|'use client'|reveal-init/);
  const layout = await read('app/(site)/layout.tsx');
  assert.match(layout, /MobileActionBar/);
});

test('footer and bridge interconnect to Avinya Diagnostics routes', async () => {
  const footer = await read('components/site/Footer.tsx');
  for (const topic of ['Explore Diagnostic Tests', 'Cancer Marker Tests', 'Preventive Health Packages', 'Eye Care', 'Healthcare Assistance']) {
    assert.ok(footer.includes(topic), `footer should link ${topic}`);
  }
  assert.match(footer, /diagnosticsUrl\('\/tests'\)/);
  assert.match(footer, /diagnosticsUrl\('\/health-packages'\)/);
  assert.match(footer, /diagnosticsUrl\('\/eye-care'\)/);
  assert.match(footer, /diagnosticsUrl\('\/insurance'\)/);
});

test('shared SEO uses a real site image and local, non-emergency contact metadata', async () => {
  const seo = await read('lib/seo.ts');
  assert.doesNotMatch(seo, /previewImage|instagram\.com/);
  assert.match(seo, /return `\$\{BRAND\.siteUrl\}\/assets\/logo\.png`/);
  assert.doesNotMatch(seo, /emergency helpline/);
  assert.match(seo, /contactType: 'customer support'/);
  const pointBlock = seo.slice(seo.indexOf('contactPoint:'), seo.indexOf('areaServed: ['));
  assert.doesNotMatch(pointBlock, /'India'/);
  assert.equal(await exists('public/assets/logo.png'), true, 'ogImage asset must exist in public/');
  const campViewLayout = await read('app/(site)/camps/view/layout.tsx');
  assert.match(campViewLayout, /export const metadata: Metadata = pageMeta\(/);
  assert.match(campViewLayout, /path: '\/camps\/view'/);
});

test('donate and crowdfunding hero sections use the light theme', async () => {
  for (const rel of ['app/(site)/donate/page.tsx', 'app/(site)/crowdfunding/page.tsx']) {
    const source = await read(rel);
    assert.doesNotMatch(source, /on-dark|page-hero|bg-navy-900|text-white\/(?:60|70|80)/);
  }
  const css = await read('app/globals.css');
  assert.doesNotMatch(css, /\.page-hero\s*\{/);
});

test('diagnostics integration UI uses WhatsApp/enquiry language instead of booking CTAs', async () => {
  const sources = [
    'content/integration.ts',
    'components/site/diagnostics-integration/DiagnosticsCatalogue.tsx',
    'app/(site)/diagnostic-services/page.tsx',
  ];
  for (const rel of sources) {
    const source = await read(rel);
    assert.doesNotMatch(source, /\bBook a test\b|\bBook package\b|\bBook on Diagnostics\b|\bbookings\b|\bbefore booking\b/i, rel);
  }
  const catalogue = await read('components/site/diagnostics-integration/DiagnosticsCatalogue.tsx');
  assert.match(catalogue, /Enquire on WhatsApp/);
  assert.match(catalogue, /waLink\('healthcareAssistance'\)/);
});

test('camp registration redirects to /camps, not a legacy Google Form', async () => {
  const campContent = await read('content/camps.ts');
  assert.doesNotMatch(campContent, /campFormUrl|Google Form/);
  const brand = await read('content/brand.ts');
  assert.doesNotMatch(brand, /campFormUrl|1FAIpQLSe/);
  const htaccess = await read('.htaccess');
  assert.match(htaccess, /\^\(\?:health-camp\|preregistration\)/);
  assert.doesNotMatch(htaccess, /1FAIpQLSeTJhxRvhfLdXYVn42D4ZjvZKa-eezs3awprflhlwQ76TboYg/);
  const server = await read('server.mjs');
  assert.doesNotMatch(server, /1FAIpQLSeTJhxRvhfLdXYVn42D4ZjvZKa-eezs3awprflhlwQ76TboYg/);
  const smoke = await read('scripts/live-smoke.mjs');
  assert.doesNotMatch(smoke, /1FAIpQLSeTJhxRvhfLdXYVn42D4ZjvZKa-eezs3awprflhlwQ76TboYg/);
  assert.match(smoke, /location: `\$\{base\}\/camps`/);
});

test('docs and env template avoid stale credentials, Health Connect and concrete project IDs', async () => {
  const envExample = await read('.env.example');
  assert.doesNotMatch(envExample, /gen-lang-client-|503925019049|appointment_confirmation|u382139760_ngo/);
  const llms = await read('public/llms.txt');
  assert.doesNotMatch(llms, /Health Connect|Google Form pre-registration|bookings/i);
  assert.equal(llms, await read('llms.txt'));
  const hostinger = await read('docs/HOSTINGER_DEPLOYMENT.md');
  assert.doesNotMatch(hostinger, /82\.112\.239\.95|u382139760|ssh-ed25519/);
  const deployment = await read('DEPLOYMENT_GUIDE.md');
  assert.doesNotMatch(deployment, /LocalAdmin#|admin@localhost\.test/);
});

test('server.mjs has no legacy SSI partial reads and health API uses the exported rate-limit accessor', async () => {
  const server = await read('server.mjs');
  assert.doesNotMatch(server, /navbar\.html|footer\.html|doctors\.html|REUSABLE_NAVBAR|REUSABLE_FOOTER/);
  assert.match(server, /err\.code !== 'ENOENT'/);
  assert.doesNotMatch(server, /\brateLimitStore\b/);
  assert.match(server, /getRateLimitStoreSize/);
  const rateLimit = await read('services/http/rate-limit.mjs');
  assert.match(rateLimit, /export function getRateLimitStoreSize/);
});
