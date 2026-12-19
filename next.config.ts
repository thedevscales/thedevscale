import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  allowedDevOrigins: ['192.168.1.12', 'localhost'],
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
