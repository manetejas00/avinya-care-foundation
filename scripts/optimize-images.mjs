import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const assetsDir = resolve(root, 'public/assets');
const outRoot = resolve(assetsDir, 'optimized');
const manifestPath = resolve(root, 'content/image-manifest.json');

const WIDTH_SETS = [
  { match: /^hero-poster\.jpg$/, widths: [640, 960, 1280, 1600] },
  { match: /^patient-test-storyboard\.jpg$/, widths: [640, 960, 1280] },
  {
    match: /^(mobile_ambulance_clinic|eye_hospital_construction|pediatric_ward_setup|dialysis_center_setup|rural_medical_camp)\.jpg$/,
    widths: [480, 800, 1200],
  },
  { match: /^cancer-screening-lab\.jpg$/, widths: [640, 960] },
  { match: /^hero-telehealth\.jpg$/, widths: [640, 960] },
  { match: /^team\/.+\.(jpg|jpeg|png)$/i, widths: [400, 700], folder: 'team' },
  { match: /^stories\/.+\.(jpg|jpeg|png)$/i, widths: [400, 800], folder: 'stories' },
  { match: /^initiatives\/.+\.(jpg|jpeg|png)$/i, widths: [640, 960], folder: 'initiatives' },
  { match: /^health-camp\/.+\.(jpg|jpeg|png)$/i, widths: [640, 960], folder: 'health-camp' },
  { match: /^docs\/.+\.(jpg|jpeg|png)$/i, widths: [160], folder: 'docs' },
];

function slug(value) {
  return value
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/i, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function collect(dir, prefix = '') {
  if (!existsSync(dir)) return [];
  const entries = readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name === 'optimized' || entry.name === 'vendor' || entry.name === 'public' || entry.name === 'gallery') continue;
    const full = join(dir, entry.name);
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) files.push(...collect(full, rel));
    else files.push({ full, rel });
  }
  return files;
}

async function main() {
  mkdirSync(outRoot, { recursive: true });
  const files = collect(assetsDir);
  const images = {};
  let generated = 0;

  for (const { full, rel } of files) {
    const rule = WIDTH_SETS.find((r) => r.match.test(rel));
    if (!rule) continue;

    const meta = await sharp(full).metadata();
    const originalWidth = meta.width || 0;
    const originalHeight = meta.height || 0;
    const widths = rule.widths.filter((w) => w <= Math.max(originalWidth, 320));
    const folder = rule.folder ? rule.folder : '';
    const baseName = slug(rel.split('/').pop() || rel);
    const outDir = folder ? join(outRoot, folder) : outRoot;
    mkdirSync(outDir, { recursive: true });

    const entries = [];
    for (const width of widths) {
      const outFile = join(outDir, `${baseName}-${width}.webp`);
      const outRel = `/assets/optimized${folder ? `/${folder}` : ''}/${baseName}-${width}.webp`;
      const sourceMtime = statSync(full).mtimeMs;
      const needsBuild = !existsSync(outFile) || statSync(outFile).mtimeMs < sourceMtime;
      if (needsBuild) {
        await sharp(full)
          .resize({ width, withoutEnlargement: true })
          .webp({ quality: 78, effort: 4 })
          .toFile(outFile);
        generated += 1;
      }
      entries.push({ w: width, path: outRel });
    }

    images[`/assets/${rel}`] = {
      width: originalWidth,
      height: originalHeight,
      widths: entries,
    };
  }

  writeFileSync(manifestPath, JSON.stringify({ version: 1, images }, null, 2) + '\n', 'utf8');
  console.log(`[images] manifest updated with ${Object.keys(images).length} sources (${generated} files generated).`);
}

main().catch((error) => {
  console.error('[images] Failed:', error);
  process.exit(1);
});
