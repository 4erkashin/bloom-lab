import type { NextConfig } from "next";

const { VERCEL_BRANCH_URL } = process.env;

const nextConfig: NextConfig = {
  devIndicators: { position: "top-right" },
  env: {
    NEXT_PUBLIC_WORKOS_REDIRECT_URI:
      VERCEL_BRANCH_URL && `https://${VERCEL_BRANCH_URL}`,
  },
  typedRoutes: true,
};

export default nextConfig;
