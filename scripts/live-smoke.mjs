const base = (process.argv[2] || '').replace(/\/$/, '');
if (!/^https:\/\//.test(base)) {
  console.error('Usage: node scripts/live-smoke.mjs https://example.com');
  process.exit(2);
}

const checks = [
  { path: '/', type: 'text', contains: 'No one should face a health crisis alone' },
  { path: '/crowdfunding', type: 'text', contains: 'Healthcare project proposals' },
  { path: '/about', type: 'text', contains: 'No One Should Face a Health Crisis Alone' },
  { path: '/mission', type: 'text', contains: 'Nine areas of focus' },
  { path: '/members', type: 'text', contains: 'Foundation members' },
  { path: '/assistance', type: 'text', contains: 'A little guidance' },
  { path: '/get-involved', type: 'text', contains: 'Volunteer with the community' },
  { path: '/gallery', type: 'text', contains: 'Our' },
  { path: '/events', type: 'text', contains: 'Community events' },
  { path: '/transparency', type: 'text', contains: 'Documents and transparency' },
  { path: '/privacy', type: 'text', contains: 'Privacy notice' },
  { path: '/terms', type: 'text', contains: 'Website terms and service information' },
  { path: '/coming-soon', type: 'text', contains: 'Coming soon' },
  { path: '/faqs', type: 'text', contains: 'Frequently asked' },
  { path: '/robots.txt', type: 'text', contains: 'sitemap.xml' },
  { path: '/llms.txt', type: 'text', contains: 'AvinyaCareFoundation' },
  { path: '/assets/logo.png', type: 'asset' },
  { path: '/assets/team/sagar-warekar.jpg', type: 'asset' },
  { path: '/assets/optimized/hero-poster-1280.webp', type: 'asset' },
  { path: '/public/assets/gallery/optimized/images/img-4260.webp', type: 'asset' },
  { path: '/health-camp', type: 'redirect', status: 302, location: 'https://docs.google.com/forms/d/e/1FAIpQLSeTJhxRvhfLdXYVn42D4ZjvZKa-eezs3awprflhlwQ76TboYg/viewform' },
  { path: '/admin', type: 'text', contains: 'Checking your admin session' },
  { path: '/admin/login', type: 'text', contains: 'Admin panel' },
  { path: '/response', type: 'redirect', status: 301, location: `${base}/` },
  { path: '/doctors', type: 'redirect', status: 301, location: `${base}/` },
  { path: '/api/crowdfunding.php', type: 'json', array: 'campaigns' },
  { path: '/api/news.php', type: 'json', array: 'articles' },
  { path: '/api/security-health.php', type: 'json', status: 'ok' },
];

let failed = false;
// The www entry point must be checked independently: following redirects on the
// apex domain alone cannot detect a broken alias or a redirect loop.
if (new URL(base).hostname === 'avinyacarefoundation.org') {
  for (const protocol of ['http:', 'https:']) {
    const probe = `${protocol}//www.avinyacarefoundation.org/about?domain-check=1`;
    try {
      const options = {
        redirect: 'manual',
        signal: AbortSignal.timeout(20_000),
        headers: { 'cache-control': 'no-cache' },
      };
      let response = await fetch(probe, options);
      let location = response.headers.get('location');
      // Hostinger upgrades HTTP at the CDN before .htaccess runs. Allow that
      // one known hop, then require the canonical redirect from HTTPS www.
      if (protocol === 'http:' && response.status === 301 && location === probe.replace('http:', 'https:')) {
        await response.arrayBuffer();
        response = await fetch(location, { ...options, signal: AbortSignal.timeout(20_000) });
        location = response.headers.get('location');
      }
      const expected = 'https://avinyacarefoundation.org/about?domain-check=1';
      const ok = response.status === 308 && location === expected;
      await response.arrayBuffer();
      console.log(`${ok ? 'PASS' : 'FAIL'} ${probe} (${response.status}, ${location})`);
      failed ||= !ok;
    } catch (error) {
      failed = true;
      console.error(`FAIL ${probe} (${error.message})`);
    }
  }
}
for (const check of checks) {
  const url = `${base}${check.path}${check.path.includes('?') ? '&' : '?'}smoke=${Date.now()}`;
  try {
    const response = await fetch(url, {
      redirect: check.type === 'redirect' ? 'manual' : 'follow',
      headers: { 'cache-control': 'no-cache', 'user-agent': 'Avinya-Deploy-Smoke/1.0' },
      signal: AbortSignal.timeout(20_000),
    });
    const body = await response.text();
    let ok = response.ok && body.length > 0;
    let detail = `${response.status}, ${body.length} bytes`;

    if (check.type === 'redirect') {
      const expectedStatus = check.status || 302;
      const actualLocation = response.headers.get('location') || '';
      let locationOk = actualLocation === check.location;
      if (!locationOk) {
        try {
          const expected = new URL(check.location);
          const actual = new URL(actualLocation, url);
          locationOk = expected.origin === actual.origin && expected.pathname === actual.pathname;
        } catch {
          locationOk = false;
        }
      }
      ok = response.status === expectedStatus && locationOk;
    }
    if (ok && check.type === 'text') ok = body.includes(check.contains);
    if (ok && check.type === 'json') {
      const data = JSON.parse(body);
      if (check.status) {
        ok = data.status === check.status;
      } else {
        ok = data.status !== 'error' && Array.isArray(data[check.array]) && (data[check.array].length > 0 || (check.allowUnpublished && data.published === false));
        detail += `, ${check.array}=${data[check.array]?.length ?? 0}`;
      }
    }

    console.log(`${ok ? 'PASS' : 'FAIL'} ${check.path} (${detail})`);
    failed ||= !ok;
  } catch (error) {
    failed = true;
    console.error(`FAIL ${check.path} (${error.message})`);
  }
}

if (failed) process.exit(1);
console.log(`Smoke checks passed for ${base}.`);
