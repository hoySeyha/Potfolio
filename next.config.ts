import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export a fully static site to out/ (served by Apache in the Docker image).
  output: "export",
  // Write about-me/index.html instead of about-me.html, so Apache serves clean URLs like /about-me/.
  trailingSlash: true,
  experimental: {
    agentFeedback: true,
  },
  // cacheComponents and partialPrefetching are not supported with output: "export".
  // Re-enable them only if you switch back to a Node server (output: "standalone").
  // Compile Tailwind in every CSS file (see src/loaders/tailwind-loader.cjs).
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["./src/loaders/tailwind-loader.cjs"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
