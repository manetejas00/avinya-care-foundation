// Build a local, upload-free Apache release beside the source tree.
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync,
  readdirSync, realpathSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = realpathSync(fileURLToPath(new URL('../', import.meta.url)));
const source = join(root, 'web', 'out');
const scratch = join(root, 'scratch');
const destination = join(scratch, 'next-release');
const read = file => readFileSync(join(root, file), 'utf8');
function directory(path) {
  if (!lstatSync(path).isDirectory() || realpathSync(path) !== path) {
    throw Error('Expected an ordinary project directory at ' + path);
  }
}
directory(source);
if (!existsSync(join(source, 'index.html')) || !existsSync(join(source, '404.html'))) {
  throw Error('Run the Next static export first.');
}
mkdirSync(scratch, { recursive: true });
directory(scratch);
const stage = mkdtempSync(join(scratch, 'next-stage-'));
function write(path, text) {
  const target = join(stage, path);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text);
}
function copy(file, target = file) {
  const src = resolve(root, file);
  if (!lstatSync(src).isFile() || realpathSync(src) !== src) throw Error('Unsafe path ' + file);
  const dest = join(stage, target);
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(src, dest);
}
function exportFiles(sub = '') {
  for (const entry of readdirSync(join(source, sub), { withFileTypes: true })) {
    const key = sub + entry.name;
    if (entry.name.startsWith('.') || /^(api|data|cache|storage|operations|node_modules)$/i.test(entry.name)) {
      throw Error('Unexpected export path ' + key);
    }
    if (entry.isDirectory()) exportFiles(key + '/');
    else if (entry.isFile() && /\.(html|js|css|txt|json|xml|webmanifest|ico|png|jpe?g|svg|webp|avif|woff2?|mp4|pdf|rsc|wasm|ttf)$/i.test(key)) {
      copy('web/out/' + key, key);
    } else throw Error('Review unsupported exported artifact ' + key);
  }
}
exportFiles();
// Do not copy live uploads, environment, runtime databases, backups, or storage.
const tracked = execFileSync('git', ['ls-files', '-z', '--', 'assets', 'public/assets/gallery', 'api', 'data'], { cwd: root, encoding: 'utf8' });
for (const path of tracked.split('\0').filter(Boolean)) {
  if (/^assets\/.*\.(?:png|jpe?g|svg|webp|avif|mp4|webm|pdf)$/i.test(path)
      || /^public\/assets\/gallery\/(?:optimized|thumbnails)\/.*\.(webp|mp4)$/.test(path)
      || /^api\/(?:[\w-]+\/)?[\w-]+\.php$/.test(path)
      || /^api\/healthcare\/(?:doctors|specialities|tests)\.json$/.test(path)
      || /^data\/(?:seed_(?:crowdfunding|galleries|diagnostic_tests)|(?:campaign|diagnostic)-copy-overrides)\.json$/.test(path)) {
    copy(path);
  }
}
for (const file of ['api/enquiry.php', 'api/templates/camp-confirmation.html',
  'components/navbar.html', 'components/footer.html',
  'css/admin.css', 'css/camp-admin.css', 'css/modal-controls.css', 'css/information.css', 'css/styles.css', 'css/radial-menu.css',
  'js/admin-password-visibility.js', 'js/camp-admin.js', 'js/services/pdf-service.js',
  'assets/vendor/gridjs/mermaid.min.css', 'assets/vendor/gridjs/gridjs.umd.js', 'assets/vendor/gridjs/LICENSE',
  'assets/vendor/gsap-3.12.5/gsap.min.js', 'assets/vendor/html2pdf-0.10.1/html2pdf.bundle.min.js',
  'favicon.svg', 'favicon.ico', 'favicon-48x48.png']) copy(file);
const chart = 'web/node_modules/chart.js/';
let admin = read('admin.html').replace(/(src|href)="(css|assets|js)\//g, '$1="/$2/')
  .replaceAll("this.src='favicon.svg'", "this.src='/favicon.svg'")
  .replace(/<head>/i, '<head>\n<meta name="robots" content="noindex,nofollow">');
if (existsSync(join(root, chart, 'dist/chart.umd.js'))) {
  copy(chart + 'dist/chart.umd.js', 'assets/vendor/chart/chart.umd.js');
  copy(chart + 'LICENSE.md', 'assets/vendor/chart/LICENSE.md');
  admin = admin.replace('https://cdn.jsdelivr.net/npm/chart.js', '/assets/vendor/chart/chart.umd.js');
} else throw Error('Install the locked chart.js dependency under web before staging the admin page.');
write('operations/index.html', admin);
write('.htaccess', read('scripts/next-apache.conf'));
for (const path of ['data', 'api/templates']) write(path + '/.htaccess', 'Require all denied\n');
write('api/healthcare/.htaccess', '<FilesMatch "\\.json$">\nRequire all denied\n</FilesMatch>\n');
// Keep the previous local release intact, including any development data.
if (existsSync(destination)) {
  directory(destination);
  renameSync(destination, join(scratch, 'next-prior-' + Date.now()));
}
renameSync(stage, destination);
console.log('Prepared scratch/next-release locally. Nothing was deployed.');
