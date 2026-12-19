import type { NextConfig } from 'next';

const shopHostname = (() => {
  const raw = process.env.NEXT_PUBLIC_SHOP_URL?.trim();
  if (!raw) return 'shop.noelsdeliveries.com';
  try {
    return new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`).hostname;
  } catch {
    return 'shop.noelsdeliveries.com';
  }
})();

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
      { protocol: 'https', hostname: shopHostname },
      { protocol: 'https', hostname: 'usc1.contabostorage.com' },
      { protocol: 'https', hostname: '**' },
    ],
  },
};

export default nextConfig;
