import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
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
