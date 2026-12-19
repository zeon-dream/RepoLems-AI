import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export lets RepoLens AI run as a publicly hosted browser app with no backend server.
  // Selected repository files are processed locally inside the user's browser.
  // cacheComponents and partialPrefetching are disabled because Next.js 16
  // static exports do not support them yet (see node_modules/next/dist/docs/app/guides/static-exports.md).
  output: "export",
  images: {
    unoptimized: true,
  },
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
