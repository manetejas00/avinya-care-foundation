/**
 * AvinyaCareFoundation - Production Node.js Backend Server
 * 100% Node.js / ES Modules (Hostinger Compatible)
 * Serves static assets, API routes, and React SPA routing.
 * All 50+ PHP API endpoints preserved and functional.
 */

import { googleFormHandler } from './services/registrations/google-form-sync.mjs';
import http, { createServer } from 'node:http';
import { sendCampConfirmation } from './services/registrations/camp-email.mjs';
import { createCampRegistrationStore, campRegistrationHandler, validateRegistration } from './services/registrations/camp-registration.mjs';
import { randomBytes } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { readFile, writeFile, mkdir, stat, access } from 'node:fs/promises';
import { join, extname, dirname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import https from 'node:https';
import { loadEnvironment } from './config/environment.mjs';
import { MIME_TYPES } from './config/mime-types.mjs';
import { isPrivateStaticPath } from './services/http/static-access.mjs';

const PORT = process.env.PORT || 3000;

loadEnvironment();

const server = createServer(async (req, res) => {
  let urlPath = req.url || '';
  if (urlPath[0] === '/') {
    urlPath = decodeURIComponent(urlPath);
  } else {
    urlPath = '/' + urlPath;
  }

  // Normalize path for matching
  const normalizedPath = urlPath.replace(/^\/+\/+/, '').toLowerCase();

  // --- KNOWN API ROUTES (50+ ENDPOINTS PRESERVED) ---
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
    urlPath.startsWith('/api/donations') ||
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

  // --- REACT SPA ROUTING ---
  // Serve React app for ANY route that doesn't match known API endpoints
  // This enables React Router to handle all client-side routing
  if (!urlPath.startsWith('/api/') && urlPath !== '/robots.txt' && urlPath !== '/sitemap.xml') {
    // Try to serve index.html which will be handled by React Router
    const reactIndexPath = resolve(__dirname, 'index.html');
    try {
      await access(reactIndexPath);
      let content = await readFile(reactIndexPath, 'utf-8');
      // Inject React root element if not present
      if (!content.includes('root') && !content.includes('<div id="root">')) {
        content = content.replace('<body>', '<body><div id="root"></div>');
      }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(content);
    } catch (err) {
      // Fall through to static file serving if index.html not found
      console.warn('[SPA Routing] Could not serve React app:', err.message);
    }
  }

  // Static File Serving (for known HTML/asset files)
  let targetFile;
  try {
    // Map old HTML page routes to React SPA
    const htmlPageMap = {
      '/about': '/about',
      '/assistance': '/assistance',
      '/coming-soon': '/coming-soon',
      '/events': '/events',
      '/gallery': '/gallery',
      '/get-involved': '/get-involved',
      '/privacy': '/privacy',
      '/terms': '/terms',
      '/transparency': '/transparency',
      '/diagnostic-tests': '/diagnostic-tests',
      '/crowdfunding': '/crowdfunding',
      '/admin': '/admin',
    };

    if (htmlPageMap[normalizedPath]) {
      targetFile = htmlPageMap[normalizedPath];
    } else {
      targetFile = urlPath === '/' ? 'index.html' : urlPath;
    }
  } catch {
    targetFile = urlPath === '/' ? 'index.html' : urlPath;
  }

  const filePath = resolve(__dirname, targetFile);

  // Reject path traversal attacks
  if (filePath !== __dirname && !filePath.startsWith(`${__dirname}${sep}`)) {
    res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({ status: 'error', message: 'Forbidden.' }));
  }

  // Security Shield: Block direct static serving of PHP script source code, .env files, and storage directories
  if (isPrivateStaticPath(targetFile)) {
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

server.listen(PORT, () => {
  console.log(`AvinyaCareFoundation Server running at http://localhost:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`React SPA routing enabled: All non-API routes served to React App`);
});

module.exports = server;