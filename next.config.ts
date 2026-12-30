import type { NextConfig } from "next";

import { vercelDomain } from "./vercel-domain";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["*.vercel.run"],
  devIndicators: { position: "top-right" },
  experimental: { useOffline: true },
  env: {
    NEXT_PUBLIC_WORKOS_REDIRECT_URI: vercelDomain && `https://${vercelDomain}`,
  },
  typedRoutes: true,
};

export default nextConfig;
