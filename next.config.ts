import type { NextConfig } from "next";

import { previewDomain } from "./preview-domain";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["*.vercel.run"],
  devIndicators: { position: "top-right" },
  env: {
    NEXT_PUBLIC_WORKOS_REDIRECT_URI:
      previewDomain && `https://${previewDomain}`,
  },
  typedRoutes: true,
};

export default nextConfig;
