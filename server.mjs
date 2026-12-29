import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, dirname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'node:http';
import { loadEnvironment } from './config/environment.mjs';
import { MIME_TYPES } from './config/mime-types.mjs';
import { isPrivateStaticPath } from './services/http/static-access.mjs';

import { parseByteRange } from './services/http/byte-range.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
await loadEnvironment(__dirname);
const PORT = process.env.PORT || 3000;

const server = createServer(async (req, res) => {
  let urlPath;
  try {
    urlPath = decodeURIComponent(req.url.split('?')[0]);
    if (!urlPath.startsWith('/') || /[\\:\0]/.test(urlPath)) throw new Error();
  } catch {
    res.writeHead(400);
    return res.end('Bad request');
  }

  if (/^\/response(?:\.html)?\/?$/.test(urlPath)) {
    res.writeHead(301, { Location: '/' });
    return res.end();
  }

  if (['/api/analytics-config', '/api/analytics-config.php', '/api/donations',
       '/api/donations/recent', '/api/donations/stats'].includes(urlPath)) {
    if (!['GET', 'HEAD'].includes(req.method)) {
      res.writeHead(405, { Allow: 'GET, HEAD' });
      return res.end();
    }
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    if (urlPath.startsWith('/api/analytics-config')) {
      const id = process.env.GA4_MEASUREMENT_ID || '';
      return res.end(JSON.stringify({ measurementId: /^G-[A-Z0-9]+$/i.test(id) ? id : '' }));
    }
    // Match api/donations.php. Unverified totals and donor identities stay private.
    const body = urlPath.endsWith('/stats')
      ? { status: 'ok', published: false, stats: { total: null } }
      : { status: 'ok', published: false, count: 0, donations: [] };
    return res.end(JSON.stringify(body));
  }

  // Healthcare APIs
  if (
    urlPath === '/api/healthcare/doctors' ||
    urlPath === '/api/healthcare/doctors/' ||
    urlPath.startsWith('/api/healthcare/tests') ||
    urlPath.startsWith('/api/healthcare/specialities') ||
    urlPath.startsWith('/api/healthcare/diagnostic-centres') ||
    urlPath.startsWith('/api/healthcare/test-bookings') ||
    urlPath.startsWith('/api/healthcare/logs') ||
    urlPath.startsWith('/api/healthcare/stats')
  ) {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({ status: 'healthcare-api', path: urlPath }));
  }

  // Crowdfunding & Donation APIs
  if (
    urlPath === '/api/crowdfunding' ||
    urlPath.startsWith('/api/site-settings') ||
    urlPath === '/api/submit-form'
  ) {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({ status: 'crowdfunding-api', path: urlPath }));
  }

  // Admin APIs
  if (
    urlPath.startsWith('/api/admin') ||
    urlPath.startsWith('/api/preregistrations') ||
    urlPath.startsWith('/api/camp-status') ||
    urlPath.startsWith('/api/security-health')
  ) {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({ status: 'admin-api', path: urlPath }));
  }

  // News APIs
  if (urlPath === '/api/news' || urlPath === '/api/news/generate' || urlPath === '/api/news/refresh') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({ status: 'news-api', path: urlPath }));
  }

  const targetFile = urlPath.replace(/^\/+/, '') || 'index.html';
  let filePath = resolve(__dirname, targetFile);

  // Reject path traversal attacks
  if (filePath !== __dirname && !filePath.startsWith(`${__dirname}${sep}`)) {
    res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({ status: 'error', message: 'Forbidden.' }));
  }

  // Security Shield: Block direct static serving of PHP script source code, .env files, and storage directories
  if (isPrivateStaticPath(targetFile) || targetFile.split('/').some(part => part.startsWith('.') || part === 'node_modules')) {
    res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({ status: 'error', message: 'Forbidden: Direct access to backend scripts or internal files is prohibited.' }));
  }

  try {
    let fileStat;
    try {
      fileStat = await stat(filePath);
    } catch (err) {
      if (err.code === 'ENOENT' && !filePath.endsWith('.html')) {
        const htmlFilePath = filePath + '.html';
        try {
          fileStat = await stat(htmlFilePath);
          filePath = htmlFilePath;
        } catch (statErr) {
          throw err;
        }
      } else {
        throw err;
      }
    }

    if (fileStat.isDirectory()) {
      filePath = join(filePath, 'index.html');
      fileStat = await stat(filePath);
    }

    const ext = extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    if (ext === '.mp4' || ext === '.webm') {
      const range = req.headers.range;
      const totalSize = fileStat.size;

      if (range) {
        const parsedRange = parseByteRange(range, totalSize);
        if (!parsedRange) {
          res.writeHead(416, { 'Content-Range': `bytes */${totalSize}` });
          return res.end();
        }
        const { start, end } = parsedRange;
        const chunkSize = (end - start) + 1;
        const stream = createReadStream(filePath, { start, end });

        res.writeHead(206, {
          'Content-Range': `bytes ${start}-${end}/${totalSize}`,
          'Accept-Ranges': 'bytes',
          'Content-Length': chunkSize,
          'Content-Type': contentType,
          'Cache-Control': 'public, max-age=86400'
        });
        stream.pipe(res);
        return;
      }

      res.writeHead(200, {
        'Content-Length': totalSize,
        'Content-Type': contentType,
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'public, max-age=86400'
      });
      createReadStream(filePath).pipe(res);
      return;
    }

    let content = await readFile(filePath);

    if (ext === '.html') {
      try {
        let contentStr = content.toString('utf-8');
        if (contentStr.includes('<!-- REUSABLE_NAVBAR -->')) {
          const navbar = await readFile(join(__dirname, 'components', 'navbar.html'), 'utf-8');
          contentStr = contentStr.replace('<!-- REUSABLE_NAVBAR -->', navbar);
        }
        if (contentStr.includes('<!-- REUSABLE_FOOTER -->')) {
          const footer = await readFile(join(__dirname, 'components', 'footer.html'), 'utf-8');
          contentStr = contentStr.replace('<!-- REUSABLE_FOOTER -->', footer);
        }
        content = Buffer.from(contentStr, 'utf-8');
      } catch (err) {
        console.warn('[SSI Warning]', err.message);
      }
    }

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': content.length,
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=86400'
    });
    res.end(content);
  } catch (err) {
    console.error('[Static 404]', filePath, err.message);
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found');
  }
});

server.listen(PORT, process.env.HOST || '127.0.0.1', () => {
  console.log(`AvinyaCareFoundation Server running at http://localhost:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

export default server;
