/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // Optimize for SPA
  output: 'standalone',
  // Ensure client-side only rendering for SPA behavior
  experimental: {
    // Enable modern features
    optimizePackageImports: ['react-hook-form'],
  },
}

module.exports = nextConfig

