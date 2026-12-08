import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.phbchomes.com" },
      { protocol: "https", hostname: "cdn.sanity.io" },
    ],
  },
  trailingSlash: true,
};

export default nextConfig;
