"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { categoriasConProductos } from "@/lib/catalogo";
import { useCarrito } from "@/lib/carrito";
import { IconoBolsa, IconoBuscar, IconoCerrar, IconoMenu } from "./iconos";
import { Logo } from "./Logo";

export function Encabezado() {
  const { unidades, listo } = useCarrito();
  const [abierto, setAbierto] = useState(false);
  const ruta = usePathname();
  const [arriba, setArriba] = useState(true);
  // En la portada el menu es transparente sobre el banner hasta que se hace scroll.
  const transparente = ruta === "/" && arriba && !abierto;

  useEffect(() => {
    const alScroll = () => setArriba(window.scrollY < 24);
    alScroll();
    window.addEventListener("scroll", alScroll, { passive: true });
    return () => window.removeEventListener("scroll", alScroll);
  }, []);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setAbierto(false), [ruta]);
  useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : "";
  }, [abierto]);

  const enlaces = [
    { href: "/", texto: "Inicio" },
    { href: "/catalogo/", texto: "Catálogo" },
    { href: "/catalogo/?genero=dama", texto: "Dama" },
    { href: "/catalogo/?genero=hombre", texto: "Hombre" },
    ...categoriasConProductos.map((c) => ({ href: `/catalogo/?categoria=${c.id}`, texto: c.nombre })),
  ];

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        transparente ? "border-transparent bg-transparent" : "border-white/5 bg-cafe-950/80 backdrop-blur-xl supports-[backdrop-filter]:bg-cafe-950/65"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6">
        <button
          type="button"
          onClick={() => setAbierto(true)}
          className="-ml-2 rounded-full p-2 text-crema xl:hidden"
          aria-label="Abrir menú"
        >
          <IconoMenu className="h-6 w-6" />
        </button>

        <div className={`transition-opacity duration-300 xl:flex-1 ${transparente ? "pointer-events-none opacity-0" : "opacity-100"}`}>
          <Logo tamano="md" />
        </div>

        <nav className="hidden items-center gap-6 xl:flex 2xl:gap-7" aria-label="Principal">
          {enlaces.map((e) => (
            <Link key={e.href} href={e.href} className="text-[13px] font-medium uppercase tracking-[0.16em] text-crema/80 transition hover:text-oro-300">
              {e.texto}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-1 xl:flex-1">
          <Link href="/catalogo/?buscar=1" className="hidden rounded-full p-2.5 text-crema/90 transition hover:text-oro-300 sm:block" aria-label="Buscar">
            <IconoBuscar className="h-5 w-5" />
          </Link>
          <Link href="/carrito/" className="relative -mr-2 rounded-full p-2.5 text-crema transition hover:text-oro-300" aria-label={`Carrito, ${unidades} productos`}>
            <IconoBolsa className="h-6 w-6" />
            {listo && unidades > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-oro-400 px-1 text-[10px] font-bold text-cafe-950">
                {unidades}
              </span>
            )}
          </Link>
        </div>
      </div>

      {abierto && (
        <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true" aria-label="Menú">
          <div className="absolute inset-0 bg-black/70" onClick={() => setAbierto(false)} />
          <div className="absolute inset-y-0 left-0 flex w-[82%] max-w-sm animate-aparecer flex-col bg-cafe-900 shadow-2xl">
            <div className="flex h-16 items-center justify-between border-b border-white/5 px-4">
              <Logo tamano="sm" />
              <button type="button" onClick={() => setAbierto(false)} className="rounded-full p-2" aria-label="Cerrar menú">
                <IconoCerrar className="h-6 w-6" />
              </button>
            </div>
            <nav className="flex flex-col p-2" aria-label="Menú móvil">
              {enlaces.map((e) => (
                <Link key={e.href} href={e.href} className="rounded-lg px-4 py-3.5 font-display text-lg tracking-wide text-crema active:bg-white/5">
                  {e.texto}
                </Link>
              ))}
              <Link href="/carrito/" className="rounded-lg px-4 py-3.5 font-display text-lg tracking-wide text-crema active:bg-white/5">
                Carrito {listo && unidades > 0 ? `(${unidades})` : ""}
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
