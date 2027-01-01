import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/erbil-airport-website",
  assetPrefix: "/erbil-airport-website/",

  images: {
    unoptimized: true,
  },

  cacheComponents: true,
  partialPrefetching: true,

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