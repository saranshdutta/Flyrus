import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // "npm run dev" only: lets phones and other computers on the same network open
  // the site by its address (http://192.168.x.x:3000). Without this Next.js
  // blocks its scripts there, so videos, menu and animations never start.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
  partialPrefetching: true,
  images: {
    // WebP only: AVIF is slow to create the first time each picture is requested.
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1080, 1440, 1920, 2560],
    qualities: [60, 75],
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
