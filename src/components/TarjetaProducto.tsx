import Link from "next/link";
import { nombreCategoria, nombreGenero, type Producto } from "@/lib/catalogo";
import { ImagenProducto } from "./ImagenProducto";
import { Precio } from "./Precio";

export function TarjetaProducto({ p, prioridad = false, sizes }: { p: Producto; prioridad?: boolean; sizes?: string }) {
  return (
    <Link
      href={`/producto/${p.slug}/`}
      className="group block overflow-hidden rounded-xl border border-white/5 bg-cafe-900 transition hover:-translate-y-0.5 hover:border-oro-500/40 hover:shadow-[0_18px_40px_-20px_rgba(217,173,85,0.45)]"
    >
      <div className="relative overflow-hidden">
        <ImagenProducto archivo={p.imagenes[0]} alt={`${p.nombre} ${p.color}`} prioridad={prioridad} sizes={sizes} className="transition duration-500 group-hover:scale-[1.03]" />
        {p.disponibilidad === "agotado" && (
          <span className="absolute left-2 top-2 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-crema">Agotado</span>
        )}
      </div>
      <div className="space-y-1 p-3 sm:p-4">
        <p className="text-[10px] uppercase tracking-[0.18em] text-oro-400/90">
          {p.marca} · {nombreCategoria(p.categoria)} · {nombreGenero(p.genero)}
        </p>
        <h3 className="line-clamp-1 text-[14px] font-semibold text-crema sm:text-[15px]">{p.nombre}</h3>
        <p className="line-clamp-1 text-xs text-crema-muted">{p.color}</p>
        <div className="flex items-end justify-between gap-2 pt-1">
          <Precio valor={p.precio} anterior={p.precioAnterior} className="text-[13px] sm:text-sm" />
          <span className="shrink-0 text-[10px] text-crema-muted/80">Ref. {p.referencia}</span>
        </div>
      </div>
    </Link>
  );
}
