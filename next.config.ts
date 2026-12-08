import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 80 is used for the full-bleed hero photo.
    qualities: [75, 80],
  },
  cacheComponents: true,
  partialPrefetching: true,
  /** The catalogue moved from /products to /shop. Old category and product URLs redirect permanently. */
  redirects() {
    const cladding = ["roof-cladding", "corrugated-sheeting", "box-profile-sheeting", "polycarbonate-corrugated-sheeting", "trims-flashings", "fixings-accessories"];
    return Promise.resolve([
      { source: "/products", destination: "/shop", permanent: true },
      ...cladding.map((cat) => ({ source: `/products/${cat}`, destination: `/shop/cladding-roofing/${cat}`, permanent: true })),
      ...cladding.map((cat) => ({ source: `/products/${cat}/:product`, destination: `/shop/cladding-roofing/:product`, permanent: true })),
      { source: "/products/z-purlins-timber", destination: "/shop/timber-purlins", permanent: true },
      { source: "/products/z-purlins-timber/:product", destination: "/shop/timber-purlins/:product", permanent: true },
    ]);
  },
  turbopack: {
    // Pin the workspace root to this folder (a stray lockfile higher up would otherwise be picked).
    root: path.join(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
