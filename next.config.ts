import type { NextConfig } from "next";

// Sitio 100% estatico: `npm run build` genera la carpeta `out/` lista para Vercel
// o cualquier hosting estatico. No necesita servidor ni base de datos.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
