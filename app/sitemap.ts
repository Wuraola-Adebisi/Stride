import type { MetadataRoute } from "next";

const siteUrl = "https://usestridelab.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-11T00:00:00.000Z");

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteUrl}/terms`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
