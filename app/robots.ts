import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const baseUrl =
  "https://e-s2ra.github.io/erbil-airport-website";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}