import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ensuring the app is ready for production deployment
  trailingSlash: false,
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
