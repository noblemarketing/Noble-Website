import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["react-pageflip", "page-flip"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.phbchomes.com" },
      { protocol: "https", hostname: "cdn.sanity.io" },
    ],
  },
  trailingSlash: true,
};

export default nextConfig;
