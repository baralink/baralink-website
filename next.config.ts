import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 90 keeps the text inside the app screenshots crisp; 75 stays the default for photographs.
    qualities: [75, 90],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
