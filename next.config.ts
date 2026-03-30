import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dl-public-main-av0.pages.dev",
        pathname: "/surface/**",
      },
    ],
  },
};

export default nextConfig;
