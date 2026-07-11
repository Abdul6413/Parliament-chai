import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "parliamentchai.com",
          },
        ],
        destination: "https://www.parliamentchai.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;