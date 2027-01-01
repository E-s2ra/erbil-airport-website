
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/erbil-airport-website",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
