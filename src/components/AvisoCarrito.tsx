"use client";

import Link from "next/link";
import { useCarrito } from "@/lib/carrito";
import { IconoCheck } from "./iconos";

export function AvisoCarrito() {
  const { aviso } = useCarrito();
  if (!aviso) return null;
  return (
    <div key={aviso.n} role="status" aria-live="polite" className="fixed inset-x-3 bottom-20 z-50 mx-auto max-w-md animate-aparecer md:bottom-8">
      <div className="flex items-center gap-3 rounded-xl border border-oro-500/30 bg-cafe-800/95 p-3 pl-4 shadow-2xl backdrop-blur">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-oro-400 text-cafe-950">
          <IconoCheck className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">Añadido al carrito</p>
          <p className="truncate text-xs text-crema-muted">{aviso.texto}</p>
        </div>
        <Link href="/carrito/" className="shrink-0 rounded-lg px-3 py-2 text-sm font-semibold text-oro-300 hover:bg-white/5">
          Ver carrito
        </Link>
      </div>
    </div>
  );
}
