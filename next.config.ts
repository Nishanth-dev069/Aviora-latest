import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Image domains
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'assets.tina.io' },
    ],
  },

  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },

          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
        ],
      },
    ];
  },

  // Compression
  compress: true,

  // Powered by header removal
  poweredByHeader: false,
  
  // Consistent URL hygiene
  trailingSlash: false,

  // Permanent 301 redirects for duplicate URLs and canonical host/HTTPS enforcement
  async redirects() {
    return [
      {
        source: '/boeing-737-vs-airbus-a320-type-rating-which-should-you-choose',
        destination: '/blog/a320-vs-boeing-737-type-rating',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.avioraaviation.in' }],
        destination: 'https://avioraaviation.in/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'header', key: 'x-forwarded-proto', value: 'http' }],
        destination: 'https://avioraaviation.in/:path*',
        permanent: true,
      },
    ];
  },

  // TinaCMS rewrites for /admin routing
  async rewrites() {
    return [
      {
        source: '/admin',
        destination: '/admin/index.html',
      },
      {
        source: '/admin/',
        destination: '/admin/index.html',
      },
    ];
  },
};

export default nextConfig;
