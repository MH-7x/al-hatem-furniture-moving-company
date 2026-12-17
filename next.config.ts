import type { NextConfig } from "next";
import { QUOTE_TOOL_SLUG } from "./lib/quote/path.ts";

const nextConfig: NextConfig = {
  trailingSlash: true,
  async headers() {
    return [
      {
        // Private quote builder: keep it out of every search index.
        source: `/${QUOTE_TOOL_SLUG}/:path*`,
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      },
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  poweredByHeader: false,
};

export default nextConfig;
