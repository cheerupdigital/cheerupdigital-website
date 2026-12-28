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
    ];
  },
};

module.exports = nextConfig;
