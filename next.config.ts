import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Prisma はネイティブ依存を持つのでバンドルせずサーバー側で読み込む
  serverExternalPackages: ["@prisma/client", "pg"],
  /* config options here */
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
};

export default nextConfig;
