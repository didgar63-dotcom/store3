/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
  images: {
    formats: ['image/avif','image/webp']
  },
  experimental: {
    // PPR is still experimental as of Next 15.5; keep off for guaranteed builds.
    // ppr: true,
  }
};
export default nextConfig;
