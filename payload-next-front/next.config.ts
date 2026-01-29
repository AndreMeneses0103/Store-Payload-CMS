import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
images: {
    loader: "default",
    path: "/_next/image",
  },

  async rewrites() {
    return [
      {
        source: "/api/media/:path*",
        destination: "http://localhost:3000/api/media/:path*",
      },
    ];
  },
};

export default nextConfig;
