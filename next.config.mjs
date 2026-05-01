/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  distDir: 'out',
  images: {
    unoptimized: true,
    remotePatterns: [],
  },
  // Disable server-side features for static export
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
