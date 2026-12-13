"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCarrito } from "@/lib/carrito";
import { enlaceWhatsApp } from "@/lib/whatsapp";
import { IconoBolsa, IconoBuscar, IconoCuadricula, IconoInicio, IconoWhatsApp } from "./iconos";

/** Barra inferior fija para moviles (navegacion con el pulgar). */
export function NavegacionMovil() {
  const ruta = usePathname();
  const { unidades, listo } = useCarrito();
  if (ruta.startsWith("/admin")) return null;
  const item = "flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[10px] font-medium tracking-wide";
  const activo = (r: string) => (ruta === r ? "text-oro-300" : "text-crema/70");
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-cafe-950/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
      aria-label="Navegación móvil"
    >
      <div className="flex h-16">
        <Link href="/" className={`${item} ${activo("/")}`}>
          <IconoInicio className="h-[22px] w-[22px]" />
          Inicio
        </Link>
        <Link href="/catalogo/" className={`${item} ${activo("/catalogo/")}`}>
          <IconoCuadricula className="h-[22px] w-[22px]" />
          Catálogo
        </Link>
        <Link href="/catalogo/?buscar=1" className={`${item} text-crema/70`}>
          <IconoBuscar className="h-[22px] w-[22px]" />
          Buscar
        </Link>
        <Link href="/carrito/" className={`${item} relative ${activo("/carrito/")}`}>
          <span className="relative">
            <IconoBolsa className="h-[22px] w-[22px]" />
            {listo && unidades > 0 && (
              <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-oro-400 px-1 text-[9px] font-bold text-cafe-950">
                {unidades}
              </span>
            )}
          </span>
          Carrito
        </Link>
        <a href={enlaceWhatsApp("Hola, vengo de la página de IBARRA STORE y quiero información.")} target="_blank" rel="noopener noreferrer" className={`${item} text-[#4fd47a]`}>
          <IconoWhatsApp className="h-[22px] w-[22px]" />
          WhatsApp
        </a>
      </div>
    </nav>
  );
}
