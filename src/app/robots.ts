import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site.config";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      ...(baseUrl
        ? { allow: "/" }
        : { disallow: "/" }),
    },

    ...(baseUrl
      ? {
          sitemap: `${baseUrl}/sitemap.xml`,
        }
      : {}),
  };
}