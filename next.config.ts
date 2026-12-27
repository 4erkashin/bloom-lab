import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["*.vercel.run"],
  devIndicators: { position: "top-right" },
  typedRoutes: true,
};

export default nextConfig;
