import type { MetadataRoute } from "next";
import { routing } from "@/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://keyline-rentals.com";

  return routing.locales.map((locale) => ({
    url: `${baseUrl}/${locale}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 1,
  }));
}
