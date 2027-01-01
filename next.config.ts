import type { NextConfig } from "next";

/** Photos uploaded in the admin panel are served by the API at <API>/uploads/…. */
const api = process.env.NEXT_PUBLIC_API_URL ? new URL(process.env.NEXT_PUBLIC_API_URL) : null;

/**
 * The admin panel is a separate app (svk_realestate_web_admin_panel). /admin and /login forward to it.
 * In production set ADMIN_PANEL_URL; without it the forwards are left out rather than pointing at localhost.
 */
const adminUrl = (process.env.ADMIN_PANEL_URL || (process.env.NODE_ENV === "production" ? "" : "http://localhost:3001")).replace(/\/$/, "");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Demo photography is served from Unsplash. Replace with your own
    // images in /public and you can remove this.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      // Thumbnails for project videos that are YouTube links.
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
      ...(api
        ? [
            {
              protocol: api.protocol.replace(":", "") as "http" | "https",
              hostname: api.hostname,
              port: api.port,
              pathname: "/uploads/**",
            },
          ]
        : []),
    ],
    // Only when the API itself runs on this machine (local development / testing).
    dangerouslyAllowLocalIP: api?.hostname === "localhost" || api?.hostname === "127.0.0.1",
  },
  // /admin and /login on the website forward to the admin panel instead of a 404.
  async redirects() {
    if (!adminUrl) return [];
    return [
      { source: "/admin", destination: `${adminUrl}/`, permanent: false },
      { source: "/admin/:path*", destination: `${adminUrl}/:path*`, permanent: false },
      { source: "/login", destination: `${adminUrl}/login`, permanent: false },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
