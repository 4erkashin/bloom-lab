import type { NextConfig } from "next";

import { branchDomain, previewDomain } from "./preview-domain";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["*.vercel.run"],
  devIndicators: { position: "top-right" },
  env: {
    NEXT_PUBLIC_WORKOS_REDIRECT_URI:
      previewDomain && `https://${previewDomain}`,
  },
  typedRoutes: true,
  redirects: () =>
    branchDomain && previewDomain
      ? [
          {
            source: "/:path*",
            has: [{ type: "host", value: branchDomain }],
            destination: `https://${previewDomain}/:path*`,
            permanent: false,
          },
        ]
      : [],
};

export default nextConfig;
