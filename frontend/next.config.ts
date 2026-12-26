import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [
      {
        source: "/:path*",
        destination: "https://twitch-614092140035.us-west1.run.app/:path*",
      },
    ];
  },
};

export default nextConfig;
