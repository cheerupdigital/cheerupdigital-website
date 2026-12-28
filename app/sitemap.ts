import type { MetadataRoute } from "next";

const BASE = "https://cheerupdigital.com";

// Minimal-pages site: the homepage is the only indexable URL. Anchor
// sections (/#services, /#faq, ...) are deliberately NOT listed —
// sitemaps should contain canonical page URLs, and fragments are not
// separate pages; listing them adds no value and can dilute signals.
// Old routes redirect to homepage sections (see next.config.js).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${BASE}/redesign/logo.png`,
        `${BASE}/redesign/hero-clinic.jpg`,
        `${BASE}/redesign/skin-clinic.jpg`,
        `${BASE}/redesign/hair-clinic.jpg`,
        `${BASE}/redesign/aesthetic-clinic.jpg`,
      ],
    },
  ];
}
