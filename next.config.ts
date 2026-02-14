import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  // GitHub Pages serves /foo/ as folder indexes. This keeps routing predictable in static export.
  trailingSlash: true,
  // Required for static export.
  images: { unoptimized: true },
  // Optional: for project pages (username.github.io/<repo>), set NEXT_PUBLIC_BASE_PATH=/<repo>
  basePath,
  assetPrefix: basePath,
};

export default nextConfig;
