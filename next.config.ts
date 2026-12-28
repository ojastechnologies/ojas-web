import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 85, 95, 100],
  },
  // The sample websites of /website-designs are plain files in public/website-demos.
  // They open without ".html": /website-demos/restaurant, /website-demos/open-world/employers.
  async rewrites() {
    return [
      { source: "/website-demos/:name([a-z-]+)", destination: "/website-demos/:name.html" },
      { source: "/website-demos/:name([a-z-]+)/:page([a-z]+)", destination: "/website-demos/:name/:page.html" },
    ];
  },
  async headers() {
    return [
      // Invented businesses: people reach them from the design's page, not from a search.
      { source: "/website-demos/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      { source: "/website-demos/_next/static/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
};

export default nextConfig;
