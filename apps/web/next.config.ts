import type { NextConfig } from 'next';

const SECURITY_HEADERS = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
];

const nextConfig: NextConfig = {
  // The shared workspace package ships ES modules compiled from TypeScript.
  transpilePackages: ['@samudra/shared'],

  // Cache Components changes how dynamic data has to be written (each read
  // needs its own Suspense boundary). Leave it off until the data layer is
  // settled, then turn it on together with partialPrefetching.
  cacheComponents: false,

  // Keep the floating Next.js badge off the page, including local production
  // runs, so what we look at is what a visitor sees.
  devIndicators: false,

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
    ],
    // Omit 256, 384, 640, 750 so responsive images always load crisp high-res variants.
    imageSizes: [16, 32, 48, 64, 96, 128],
    deviceSizes: [828, 1080, 1200, 1920, 2048, 3840],
    qualities: [75, 90],
    // Keep processed images cached for a year on Vercel's CDN to avoid
    // cold-cache on-demand processing (~500ms) hurting LCP between runs.
    minimumCacheTTL: 31536000,
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: SECURITY_HEADERS,
      },
      {
        // Static files in /public never change their URL (no content hash),
        // so cap at 1 day for HTML-linked assets; images use a longer TTL.
        source: '/images/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/fonts/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },

  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
