import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

function readJson(relative) {
  return JSON.parse(readFileSync(resolve(root, relative), 'utf8'));
}

const OVERRIDES = readJson('data/diagnostic-copy-overrides.json');
const CAMPAIGN_OVERRIDES = readJson('data/campaign-copy-overrides.json');

function normalizeTests(rawTests) {
  if (!Array.isArray(rawTests)) return [];
  return rawTests
    .filter((item) => item && typeof item === 'object' && item.id)
    .map((raw) => {
      const merged = { ...raw, ...(OVERRIDES[raw.id] || {}) };
      return {
        id: String(merged.id),
        name: String(merged.name || 'Diagnostic test'),
        category: String(merged.category || 'Diagnostic tests'),
        tagline: String(merged.tagline || ''),
        description: String(merged.description || ''),
        price: Number(merged.price) || 0,
        originalPrice: 0,
        avinyaSubsidy: 'Listed price; confirm availability and final charges',
        testsIncluded: Array.isArray(merged.testsIncluded) ? merged.testsIncluded.map(String) : [],
        preparation: String(merged.preparation || ''),
        reportTurnaround: 'Confirm with laboratory',
        sampleType: String(merged.sampleType || 'Blood / Serum Sample'),
        icon: String(merged.icon || '🧪'),
        homeCollection: Boolean(merged.homeCollection),
        centreVisit: Boolean(merged.centreVisit),
        isPriority: Boolean(merged.isPriority),
        badge: 'Discuss with your clinician',
      };
    });
}

function normalizeCrowdfunding(rawItems) {
  if (!Array.isArray(rawItems)) return { spotlight: null, campaigns: [], all: [] };
  const all = rawItems
    .filter((item) => item && typeof item === 'object' && item.campaign_id)
    .filter((item) => item.is_published === undefined || Boolean(item.is_published))
    .map((raw) => {
      const merged = { ...raw, ...(CAMPAIGN_OVERRIDES[raw.campaign_id] || {}) };
      return {
        campaign_id: String(merged.campaign_id),
        title: String(merged.title || ''),
        slug: merged.slug ? String(merged.slug) : undefined,
        category: String(merged.category || 'general'),
        category_label: merged.category_label ? String(merged.category_label) : undefined,
        tag_label: merged.tag_label ? String(merged.tag_label) : undefined,
        location: merged.location ? String(merged.location) : undefined,
        hospital_name: merged.hospital_name ? String(merged.hospital_name) : undefined,
        goal_amount: Number(merged.goal_amount) || 0,
        raised_amount: Number(merged.raised_amount) || 0,
        donor_count: Number(merged.donor_count) || 0,
        target_timeline: merged.target_timeline ? String(merged.target_timeline) : undefined,
        description: String(merged.description || ''),
        image: String(merged.image || ''),
        alt_text: merged.alt_text ? String(merged.alt_text) : undefined,
        whatsapp_text: merged.whatsapp_text ? String(merged.whatsapp_text) : undefined,
        donation_category: merged.donation_category ? String(merged.donation_category) : undefined,
        is_spotlight: merged.is_spotlight ? 1 : 0,
        is_tax_exempt: merged.is_tax_exempt ? 1 : 0,
        is_published: merged.is_published === undefined ? 1 : Number(merged.is_published) ? 1 : 0,
        sort_order: Number(merged.sort_order) || 0,
      };
    });

  const spotlight = all.find((item) => item.is_spotlight === 1) || all[0] || null;
  const campaigns = all.filter((item) => item !== spotlight);
  return { spotlight, campaigns, all };
}

const VERIFIED_LOCATION = 'Ameya Classic Club, Yashwant Nagar, Virar West';
const VERIFIED_DATE = '2026-11-29';
const UNVERIFIED_DESCRIPTION =
  'Archive media — event details and publication permissions require foundation confirmation.';

function normalizeGalleries(rawItems) {
  if (!Array.isArray(rawItems)) return [];
  const list = rawItems
    .filter((item) => item && typeof item === 'object')
    .filter((item) => item.is_published === undefined || Boolean(item.is_published))
    .map((raw) => {
      const item = { ...raw };
      delete item.created_by;
      delete item.updated_by;
      delete item.photographer;
      const id = String(item.gallery_id ?? item.id ?? '');
      const verifiedCamp =
        id.startsWith('gal-nov26-') && item.event_date === VERIFIED_DATE && item.location === VERIFIED_LOCATION;
      if (!verifiedCamp) {
        item.short_description = UNVERIFIED_DESCRIPTION;
        item.description = UNVERIFIED_DESCRIPTION;
        item.event_date = null;
        item.location = 'Event details unverified';
      }
      for (const field of ['title', 'short_description', 'description', 'alt_text']) {
        if (typeof item[field] === 'string') {
          item[field] = item[field].replace(
            /\bAvinya\s*Care(?:\s*(?:Foundation|Founation|Foundatation))?\b(?![.@/_-])/gi,
            'AvinyaCareFoundation',
          );
        }
      }
      return {
        id: id,
        gallery_id: id,
        title: String(item.title || ''),
        slug: item.slug ? String(item.slug) : undefined,
        category: String(item.category || 'Community'),
        short_description: String(item.short_description || ''),
        description: String(item.description || ''),
        image: String(item.image || ''),
        video: item.video ? String(item.video) : '',
        media_type: String(item.media_type || (item.video ? 'video' : 'image')),
        alt_text: item.alt_text ? String(item.alt_text) : String(item.title || ''),
        is_featured: Boolean(item.is_featured),
        is_published: item.is_published === undefined ? true : Boolean(item.is_published),
        sort_order: Number(item.sort_order) || 0,
        event_date: item.event_date ?? null,
        location: item.location ?? null,
        created_at: item.created_at ? String(item.created_at) : undefined,
        updated_at: item.updated_at ? String(item.updated_at) : undefined,
        has_details: item.has_details === undefined ? undefined : Boolean(item.has_details),
        image_only: item.image_only === undefined ? undefined : Boolean(item.image_only),
        external_link: item.external_link ? String(item.external_link) : undefined,
      };
    });

  return list.sort((a, b) => {
    if (Boolean(a.is_featured) !== Boolean(b.is_featured)) return a.is_featured ? -1 : 1;
    if (a.sort_order !== b.sort_order) return a.sort_order - b.sort_order;
    const dA = new Date(a.updated_at || a.created_at || a.event_date || 0).getTime();
    const dB = new Date(b.updated_at || b.created_at || b.event_date || 0).getTime();
    return dB - dA;
  });
}

async function tryLive(apiBase) {
  if (!apiBase) return null;
  const base = apiBase.replace(/\/+$/, '');
  const get = async (path) => {
    const res = await fetch(`${base}${path}`, { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${path}`);
    const text = await res.text();
    if (!text.trim() || text.trim().startsWith('<')) throw new Error(`Unexpected response for ${path}`);
    return JSON.parse(text);
  };
  try {
    const [testsRes, crowdfundingRes, galleryRes] = await Promise.all([
      get('/api/healthcare/tests'),
      get('/api/crowdfunding'),
      get('/api/gallery'),
    ]);
    let tests = normalizeTests(Array.isArray(testsRes?.tests) ? testsRes.tests : testsRes?.data);
    if (!tests.length) tests = normalizeTests(readJson('data/seed_diagnostic_tests.json'));
    const fundraising = normalizeCrowdfunding(
      Array.isArray(crowdfundingRes?.data)
        ? crowdfundingRes.data
        : Array.isArray(crowdfundingRes?.campaigns)
          ? [crowdfundingRes.spotlight, ...crowdfundingRes.campaigns].filter(Boolean)
          : readJson('data/seed_crowdfunding.json'),
    );
    let galleries = normalizeGalleries(Array.isArray(galleryRes?.data) ? galleryRes.data : []);
    if (!galleries.length) galleries = normalizeGalleries(readJson('data/seed_galleries.json'));
    return { tests, crowdfunding: fundraising, galleries };
  } catch (error) {
    console.warn(`[snapshot] Live refresh from ${base} failed (${error.message}). Using seed data.`);
    return null;
  }
}

async function main() {
  const live = await tryLive(process.env.SNAPSHOT_API_URL);
  const data = live || {
    tests: normalizeTests(readJson('data/seed_diagnostic_tests.json')),
    crowdfunding: normalizeCrowdfunding(readJson('data/seed_crowdfunding.json')),
    galleries: normalizeGalleries(readJson('data/seed_galleries.json')),
  };

  const outPath = resolve(root, 'content/catalogue.snapshot.json');
  let generatedAt = new Date().toISOString();
  if (existsSync(outPath)) {
    try {
      const existing = JSON.parse(readFileSync(outPath, 'utf8'));
      const unchanged =
        JSON.stringify({ tests: existing.tests, crowdfunding: existing.crowdfunding, galleries: existing.galleries }) ===
        JSON.stringify(data);
      if (unchanged && existing.generatedAt) generatedAt = existing.generatedAt;
    } catch {
      // Ignore unreadable existing snapshot.
    }
  }

  if (!existsSync(dirname(outPath))) mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, JSON.stringify({ generatedAt, ...data }, null, 2) + '\n', 'utf8');
  console.log(
    `[snapshot] catalogue.snapshot.json: ${data.tests.length} tests, ${
      data.crowdfunding.all.length
    } campaigns, ${data.galleries.length} gallery items${live ? ' (live refresh)' : ' (seed data)'}.`,
  );
}

main().catch((error) => {
  console.error('[snapshot] Failed:', error);
  process.exit(1);
});
