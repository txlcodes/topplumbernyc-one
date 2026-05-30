import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Assets are already sized for the layout; serving them unoptimized
    // avoids the on-demand optimizer and keeps image loading fast & reliable.
    unoptimized: true,
  },
};

export default nextConfig;
