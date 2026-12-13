import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconoAtras } from "@/components/iconos";
import { TarjetaProducto } from "@/components/TarjetaProducto";
import { formatoPrecio, getProducto, nombreCategoria, productos, tienda, urlImagen } from "@/lib/catalogo";
import { Compra } from "./Compra";
import { Galeria } from "./Galeria";

export function generateStaticParams() {
  return productos.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProducto(slug);
  if (!p) return {};
  const precio = formatoPrecio(p.precio);
  const desc = `${p.nombre} color ${p.color}. Referencia ${p.referencia}.${precio ? ` Precio ${precio}.` : ""} Pide por WhatsApp en ${tienda.nombre}.`;
  return {
    title: `${p.nombre} ${p.color}`,
    description: desc,
    alternates: { canonical: `/producto/${p.slug}/` },
    openGraph: { title: `${p.nombre} ${p.color} | ${tienda.nombre}`, description: desc, images: [{ url: urlImagen(p.imagenes[0], 1200) }] },
  };
}

export default async function PaginaProducto({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProducto(slug);
  if (!p) notFound();

  const relacionados = productos
    .filter((x) => x.id !== p.id)
    .map((x) => ({ x, puntos: (x.categoria === p.categoria ? 2 : 0) + (x.marca === p.marca ? 1 : 0) }))
    .sort((a, b) => b.puntos - a.puntos)
    .slice(0, 4)
    .map(({ x }) => x);

  const url = process.env.NEXT_PUBLIC_SITE_URL || tienda.urlSitio;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${p.nombre} ${p.color}`,
    sku: p.referencia,
    brand: { "@type": "Brand", name: p.marca },
    image: `${url}${urlImagen(p.imagenes[0], 1200)}`,
    category: nombreCategoria(p.categoria),
    ...(p.precio
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: tienda.moneda,
            price: p.precio,
            availability: p.disponibilidad === "agotado" ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
          },
        }
      : {}),
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-6 pt-4 sm:px-6 sm:pt-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <nav className="mb-4 flex items-center gap-2 text-xs text-crema-muted" aria-label="Ruta">
        <Link href="/catalogo/" className="inline-flex items-center gap-1.5 hover:text-oro-300">
          <IconoAtras className="h-4 w-4" /> Catálogo
        </Link>
        <span>/</span>
        <Link href={`/catalogo/?categoria=${p.categoria}`} className="hover:text-oro-300">
          {nombreCategoria(p.categoria)}
        </Link>
      </nav>

      <div className="grid gap-6 md:grid-cols-2 md:gap-10 lg:gap-14">
        <Galeria imagenes={p.imagenes} alt={`${p.nombre} ${p.color}`} />
        <Compra id={p.id} />
      </div>

      {relacionados.length > 0 && (
        <section className="pt-16 sm:pt-24">
          <h2 className="mb-6 text-center font-display text-2xl tracking-wide sm:text-3xl">También te puede gustar</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {relacionados.map((r) => (
              <TarjetaProducto key={r.id} p={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
