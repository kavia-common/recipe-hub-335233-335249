import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    // For static export, keep unoptimized to avoid server-side image optimization.
    unoptimized: true,
  },
};

export default nextConfig;
