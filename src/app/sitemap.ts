import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site.config";
import { specialties } from "@/data/specialties";
import { treatments } from "@/data/treatments";
import { articles } from "@/data/articles";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  if (!baseUrl) {
    return [];
  }

  const routes = [
    "",
    "/about",
    "/specialties",
    "/treatments",
    "/patient-journey",
    "/patient-resources",
    "/clinic",
    "/research",
    "/articles",
    "/appointment",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
    "/disclaimer",

    ...specialties.map(
      (item) => `/specialties/${item.slug}`
    ),

    ...treatments.map(
      (item) => `/treatments/${item.slug}`
    ),

    ...articles.map(
      (item) => `/articles/${item.slug}`
    ),
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}/`,
  }));
}