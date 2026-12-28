/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  // Minimal-pages redesign: old routes land on the matching homepage
  // section. permanent: false (307) so this stays reversible and old
  // URLs can come back later without fighting cached permanent redirects.
  async redirects() {
    return [
      { source: "/services", destination: "/#services", permanent: false },
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/case-studies", destination: "/#framework", permanent: false },
      { source: "/blog", destination: "/#home", permanent: false },
      { source: "/blog/:slug", destination: "/#home", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/faq", destination: "/#faq", permanent: false },
      { source: "/faqs", destination: "/#faq", permanent: false },
    ];
  },
  // Machine-readable brand files for AI answer engines: serve them
  // with explicit content types so crawlers parse them correctly.
  async headers() {
    return [
      {
        source: "/llms.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=86400" },
        ],
      },
      {
        source: "/llms-full.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=86400" },
        ],
      },
      {
        source: "/brand-facts.json",
        headers: [
          { key: "Content-Type", value: "application/json; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=86400" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
