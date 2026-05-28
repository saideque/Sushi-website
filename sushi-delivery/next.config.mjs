import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,

  // Pin Turbopack's workspace root so it doesn't latch onto a stale lockfile
  // at the parent directory.
  turbopack: { root: projectRoot },

  // Tighter remote image policy — extend as needed.
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.supabase.co" },
      { protocol: "https", hostname: "*.supabase.in" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "prod.spline.design" },
    ],
    formats: ["image/avif", "image/webp"],
  },

  // Smaller bundles for framer-motion + supabase-js.
  experimental: {
    optimizePackageImports: ["framer-motion", "@supabase/supabase-js"],
  },

  // Tasteful tightening of the HTTP edge.
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
