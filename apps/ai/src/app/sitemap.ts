import type { MetadataRoute } from "next";
import { absoluteUrl, siteConfig } from "../lib/site";
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified: new Date(siteConfig.lastUpdated),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
