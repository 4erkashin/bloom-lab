import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["*.vercel.run"],
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
