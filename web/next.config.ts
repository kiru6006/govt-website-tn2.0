import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const repoName = (process.env.NEXT_PUBLIC_BASE_PATH || "/govt-website-tn2.0").replace(/^\/|\/$/g, "");

const nextConfig: NextConfig = {
  output: "export",
  basePath: isProd ? `/${repoName}` : "",
  assetPrefix: isProd ? `/${repoName}/` : "",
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
