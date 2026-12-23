import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  trailingSlash: true,
  async redirects() {
    return [
      { source: "/category/nagarjun/", destination: "/blog/", permanent: true },
    ];
  },
};
export default config;
