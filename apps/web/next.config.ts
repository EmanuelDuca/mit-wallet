import type { NextConfig } from "next";

// Cache Components is off on purpose: every page is per-user financial data,
// so there is nothing to prerender. Plain dynamic rendering keeps the model simple.
const nextConfig: NextConfig = {
  transpilePackages: ["@mit-wallet/budget-engine"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
