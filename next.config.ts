import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ── Dev Performance ────────────────────────────────────────────────────────
  // Tell Next.js to use Turbopack (Rust-based bundler) for `next dev`.
  // This gives ~10x faster cold starts and near-instant HMR.
  turbopack: {
    // Ensure Turbopack resolves the correct project root when multiple
    // lockfiles exist on the machine (silences the inferred-root panic).
    root: '.',
  },

  // Tree-shake these large packages at import time so only used modules
  // are compiled — avoids re-scanning the full package on every page.
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "radix-ui",
      "framer-motion",
      "@radix-ui/react-accordion",
      "@radix-ui/react-dialog",
      "@radix-ui/react-dropdown-menu",
      "@radix-ui/react-select",
      "@radix-ui/react-tabs",
      "@radix-ui/react-tooltip",
      "@radix-ui/react-popover",
      "recharts",
      "gsap",
    ],
  },

  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      // Local development backend (port 5001)
      {
        protocol: "http",
        hostname: "localhost",
        port: "5001",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "5001",
      },
      // Legacy port fallback
      {
        protocol: "http",
        hostname: "localhost",
        port: "5000",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "5000",
      },
      // External image hosts
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "framerusercontent.com",
      },
      {
        protocol: "https",
        hostname: "ui-avatars.com",
      },
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
      },
      {
        protocol: "https",
        hostname: "via.placeholder.com",
      },
      // Add other external image hosts here as needed
    ],
  },
};

export default nextConfig;
