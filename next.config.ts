import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === "production";
const configuredDistDir = process.env.NEXT_DIST_DIR;

const nextConfig: NextConfig = {
  // Keep dev and prod artifacts separate so running builds don't corrupt a live dev server.
  distDir: configuredDistDir || (isProduction ? ".next-prod" : ".next-dev"),
  serverExternalPackages: ["better-sqlite3"],
  // Avoid local sharp binary issues during builds; serve images as-is.
  images: {
    unoptimized: true,
  },
  // Exact old paths seen in access logs. Leave unknown URLs as genuine 404s.
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/team", destination: "/about#about-team", permanent: true },
      { source: "/our-team", destination: "/about#about-team", permanent: true },
      { source: "/book", destination: "/contact", permanent: true },
      { source: "/book-now", destination: "/contact", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/contactus", destination: "/contact", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      {
        source: "/boiler-repairs",
        destination: "/boiler-repair",
        permanent: true,
      },
    ];
  },
  async headers() {
    // Reuse shared artwork during a visit. These static files have stable
    // names, so bound freshness and leave pages, forms and APIs untouched.
    const artwork = [
      "/geo/:path*.webp",
      "/geo/:path*.avif",
      "/geo/:font.woff2",
      "/img/geologowhite.png",
      "/cartoons/van1.jpeg",
      "/cartoons/van2.jpeg",
    ];
    return [
      ...artwork.map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "public, max-age=3600" }],
      })),
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), geolocation=(), microphone=(), payment=(), usb=()",
          },
        ],
      },
    ];
  },
  webpack: (config, { dev }) => {
    // This box has repeatedly hit corrupted filesystem cache entries during production builds.
    // Disabling webpack's persistent cache avoids the resolver loop/OOM path.
    if (!dev) {
      config.cache = false;
    }
    return config;
  },
};

export default nextConfig;
