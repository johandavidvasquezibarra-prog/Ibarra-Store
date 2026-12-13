import Link from "next/link";
import { categoriasConProductos, tienda } from "@/lib/catalogo";
import { enlaceWhatsApp } from "@/lib/whatsapp";
import { IconoWhatsApp } from "./iconos";
import { Logo } from "./Logo";

export function PiePagina() {
  const tel = tienda.whatsapp.replace(/^57(\d{3})(\d{3})(\d{4})$/, "+57 $1 $2 $3");
  return (
    <footer className="mt-20 border-t border-white/5 bg-cafe-900/60 pb-24 md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo tamano="md" />
          <p className="max-w-xs text-sm leading-relaxed text-crema-muted">{tienda.descripcion}</p>
        </div>
        <div>
          <h3 className="mb-4 font-display text-sm tracking-[0.2em] text-oro-300">CATÁLOGO</h3>
          <ul className="space-y-2.5 text-sm text-crema/80">
            <li><Link href="/catalogo/" className="hover:text-oro-300">Todos los productos</Link></li>
            {categoriasConProductos.map((c) => (
              <li key={c.id}><Link href={`/catalogo/?categoria=${c.id}`} className="hover:text-oro-300">{c.nombre}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-display text-sm tracking-[0.2em] text-oro-300">COMPRAS</h3>
          <ul className="space-y-2.5 text-sm text-crema/80">
            <li><Link href="/carrito/" className="hover:text-oro-300">Mi carrito</Link></li>
            <li><Link href="/#como-comprar" className="hover:text-oro-300">Cómo comprar</Link></li>
            <li><Link href="/#nosotros" className="hover:text-oro-300">Sobre nosotros</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-display text-sm tracking-[0.2em] text-oro-300">CONTACTO</h3>
          <a href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-sm hover:border-oro-400/60">
            <IconoWhatsApp className="h-5 w-5 text-[#4fd47a]" /> {tel}
          </a>
          <p className="mt-3 text-xs text-crema-muted">Pedidos y asesoría por WhatsApp.</p>
        </div>
      </div>
      <div className="linea-oro mx-auto max-w-7xl" />
      <p className="mx-auto max-w-7xl px-6 py-6 text-center text-xs text-crema-muted/80">
        © {new Date().getFullYear()} {tienda.nombre} {tienda.firma}. Todos los derechos reservados.
      </p>
    </footer>
  );
}
