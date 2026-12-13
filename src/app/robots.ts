import type { MetadataRoute } from "next";
import { tienda } from "@/lib/catalogo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const url = process.env.NEXT_PUBLIC_SITE_URL || tienda.urlSitio;
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin/", "/carrito/"] }, sitemap: `${url}/sitemap.xml` };
}
