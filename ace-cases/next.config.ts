import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        hostname: "res.cloudinary.com",
        pathname: "/dsdevazn9/**",
      },
    ],
  },
};

export default nextConfig;
