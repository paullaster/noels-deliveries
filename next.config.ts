import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  output: 'standalone',
  allowedDevOrigins: [
    '127.0.0.1',
    'localhost',
    '*.run.app',
    '**.run.app',
    '*.googleusercontent.com',
  ],
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'shop.noelsdeliveries.com' },
      { protocol: 'https', hostname: 'usc1.contabostorage.com' },
      { protocol: 'https', hostname: '**' },
    ],
  },
};

export default nextConfig;
