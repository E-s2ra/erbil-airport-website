import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/erbil-airport-website",
  assetPrefix: "/erbil-airport-website/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;