import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Static export: `npm run build` produces a fully static `out/` folder
  // with real .html files for every route — required for drag-and-drop
  // hosts like Netlify Drop, which don't run a Next.js server.
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
  },
  compress: true,
};

export default nextConfig;
