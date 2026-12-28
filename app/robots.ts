import type { MetadataRoute } from "next";

const BASE = "https://cheerupdigital.com";

// Cheerup Digital wants maximum search and AI-answer visibility, so
// search crawlers and AI retrieval/training crawlers are explicitly
// allowed. Nothing on this site is private; the only disallowed path
// is the contact API endpoint, which is not a page.
const AI_AND_SEARCH_CRAWLERS = [
  "Googlebot",
  "Bingbot",
  "DuckDuckBot",
  "Applebot",
  "Applebot-Extended",
  "Google-Extended",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "CCBot",
  "Bytespider",
  "meta-externalagent",
  "Amazonbot",
  "cohere-ai",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
      },
      {
        userAgent: AI_AND_SEARCH_CRAWLERS,
        allow: "/",
        disallow: "/api/",
      },
    ],
    sitemap: `${BASE}/sitemap.xml`,
    host: BASE,
  };
}
