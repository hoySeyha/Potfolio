import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  // Compile Tailwind in every CSS file (see loaders/tailwind-loader.cjs).
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["./loaders/tailwind-loader.cjs"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
