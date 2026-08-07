import type { NextConfig } from "next";

// IMPORTANT: do NOT set `basePath` or `assetPrefix` here. With vinext +
// `output: "export"`, `basePath` makes the route classifier mark every page
// as `? Unknown` and skip prerendering (only 1 of 5 routes renders), while
// `assetPrefix` prerenders fine but does not actually rewrite the asset URLs
// in the emitted HTML. Instead we build at root and rewrite the root-absolute
// URLs to the GitHub Pages subpath in the deploy workflow (see
// .github/workflows/github-pages.yml).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
