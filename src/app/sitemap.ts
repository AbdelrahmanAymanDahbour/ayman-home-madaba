import type { MetadataRoute } from "next";
import { getCategories } from "@/lib/brand";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const lastModified = new Date();

  const categoryEntries: MetadataRoute.Sitemap = getCategories().map((cat) => ({
    url: `${baseUrl}/categories/${cat.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...categoryEntries,
  ];
}

