import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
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
