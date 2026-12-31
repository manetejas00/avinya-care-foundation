import { execSync, spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import 'dotenv/config';

/**
 * Local deployment helper. The frontend is a Next.js static export, so deployment
 * builds the site locally and ships the built tree via scripts/deploy-hostinger.sh.
 */
const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

const targetArg = (process.argv[2] || process.env.TARGET_ENV || 'production').toLowerCase();
const environment = targetArg === 'test' ? 'staging' : targetArg;

if (!['staging', 'test2', 'production'].includes(environment)) {
  console.error('Usage: node scripts/deploy-remote.mjs staging|test2|production');
  process.exit(2);
}

console.log(`🚀 AvinyaCareFoundation deployment [${environment}]`);
console.log('---------------------------------------------');

console.log('1️⃣ Running local preflight verification...');
const preflight = spawnSync(process.execPath, ['scripts/preflight.mjs'], { cwd: root, stdio: 'inherit' });
if (preflight.status !== 0) {
  console.error('❌ Preflight failed. Aborting deployment.');
  process.exit(1);
}

const currentBranch = execSync('git branch --show-current', { cwd: root, encoding: 'utf8' }).trim();
const expectedBranch = environment === 'staging' ? 'staging' : 'main';
if (currentBranch !== expectedBranch) {
  console.error(`❌ Deployment must be run from '${expectedBranch}' branch (current: '${currentBranch}').`);
  process.exit(1);
}

process.env.HOSTINGER_SSH_HOST ||= '82.112.239.95';
process.env.HOSTINGER_SSH_USER ||= 'u382139760';
process.env.HOSTINGER_SSH_PORT ||= '65002';

console.log('2️⃣ Building the static export and shipping the release...');
const deployScript = resolve(root, 'scripts/deploy-hostinger.sh');
if (!existsSync(deployScript)) {
  console.error('❌ Missing scripts/deploy-hostinger.sh');
  process.exit(1);
}
const build = spawnSync('bash', [deployScript, environment], {
  cwd: root,
  stdio: 'inherit',
  env: { ...process.env, GITHUB_REF_NAME: currentBranch },
});
process.exit(build.status ?? 1);
