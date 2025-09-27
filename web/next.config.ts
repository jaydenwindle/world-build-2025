import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    domains: ['static.usernames.app-backend.toolsforhumanity.com'],
  },
  allowedDevOrigins: ['*', process.env.AUTH_URL!], // Add your dev origin here
  reactStrictMode: false,
  typescript: {
    ignoreBuildErrors: true,
  }
};

export default nextConfig;
