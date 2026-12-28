import type { MetadataRoute } from "next";

const BASE = "https://cheerupdigital.com";

// Minimal-pages redesign: the homepage is the only indexable page.
// Old routes redirect to homepage sections (see next.config.js), so
// they are intentionally not listed here.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
