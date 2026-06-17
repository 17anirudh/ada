import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.ada.gov.in",
      },
      {
        protocol: "https",
        hostname: "gifdb.com",
      }
    ],
  },
};

export default nextConfig;
