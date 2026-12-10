import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep production preview artifacts separate from a running development server.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/blog/:path*",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
