import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: { position: "top-right" },
  // Without this, Next.js sends every file through Babel because babel.config.js exists
  experimental: { turbopackUseBuiltinBabel: false },
  turbopack: {
    rules: {
      "*.{ts,tsx}": {
        condition: {
          all: [{ not: "foreign" }, { content: /@stylexjs\/stylex/ }],
        },
        loaders: ["babel-loader"],
      },
    },
  },
  typedRoutes: true,
};

export default nextConfig;
