import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standalone output for Coolice / VPS (smaller runtime folder)
  output: "standalone",
  experimental: {
    serverActions: {
      bodySizeLimit: "50mb",
    },
  },
};

export default nextConfig;
