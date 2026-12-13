import type { MetadataRoute } from "next";
import { productos, tienda } from "@/lib/catalogo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = process.env.NEXT_PUBLIC_SITE_URL || tienda.urlSitio;
  return [
    { url: `${url}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${url}/catalogo/`, changeFrequency: "daily", priority: 0.9 },
    ...productos.map((p) => ({ url: `${url}/producto/${p.slug}/`, changeFrequency: "weekly" as const, priority: 0.8 })),
  ];
}
