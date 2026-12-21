import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Spotify album covers
    remotePatterns: [new URL('https://i.scdn.co/image/**')],
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  async redirects() {
    return [
      // The PDF links back to ludu.io/resume, so keep that URL working.
      { source: '/resume', destination: '/resume.pdf', permanent: false },
    ];
  },
};

export default nextConfig;
