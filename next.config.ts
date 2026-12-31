import type { NextConfig } from 'next';

// Dev uses the Next dev server with /api proxied to the local Node API adapter.
// Production/build uses the static export that Hostinger serves alongside the PHP API.
const isDev = process.env.NODE_ENV === 'development';
const devApiHost = process.env.DEV_API_HOST || '127.0.0.1';
const devApiPort = process.env.DEV_API_PORT || '3100';

const nextConfig: NextConfig = {
  trailingSlash: false,
  images: { unoptimized: true },
  ...(isDev
    ? {
        async rewrites() {
          return [
            {
              source: '/api/:path*',
              destination: `http://${devApiHost}:${devApiPort}/api/:path*`,
            },
          ];
        },
      }
    : { output: 'export' as const }),
};

export default nextConfig;
