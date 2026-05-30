import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Pre-sized local assets — skip the on-demand optimizer for fast, reliable serving.
    unoptimized: true,
  },
};

export default nextConfig;
