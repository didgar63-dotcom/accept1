/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    typedRoutes: true
  },
  reactStrictMode: true,
  images: {
    unoptimized: true
  }
};

export default nextConfig;