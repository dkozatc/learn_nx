import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    reactStrictMode: true,
    experimental: {
        turbopackFileSystemCacheForDev: true,
    }
};

export default nextConfig;
