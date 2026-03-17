import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/accuseat-mvp',
  images: { unoptimized: true },
};

export default nextConfig;
