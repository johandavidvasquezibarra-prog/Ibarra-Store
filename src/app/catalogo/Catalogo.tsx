"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { IconoBuscar, IconoCerrar } from "@/components/iconos";
import { TarjetaProducto } from "@/components/TarjetaProducto";
import { categoriaVacia, categoriasConProductos, coincideBusqueda, esDeGenero, generos, nombreCategoria, productos } from "@/lib/catalogo";

const POR_PAGINA = 24;
type Orden = "destacados" | "precio-asc" | "precio-desc" | "nombre";

const marcas = [...new Set(productos.map((p) => p.marca))].sort((a, b) => a.localeCompare(b, "es"));

export function Catalogo() {
  const params = useSearchParams();
  const router = useRouter();
  const ruta = usePathname();
  const inputRef = useRef<HTMLInputElement>(null);

  const [q, setQ] = useState(params.get("q") ?? "");
  const categoria = params.get("categoria") ?? "";
  const marca = params.get("marca") ?? "";
  const genero = params.get("genero") ?? "";
  const orden = (params.get("orden") as Orden) || "destacados";
  const soloDisponibles = params.get("disponibles") === "1";
  const qDiferida = useDeferredValue(q);
  const [limite, setLimite] = useState(POR_PAGINA);
  const centinela = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (params.get("buscar") === "1") inputRef.current?.focus();
  }, [params]);

  const actualizar = (cambios: Record<string, string>) => {
    const sp = new URLSearchParams(params.toString());
    sp.delete("buscar");
    for (const [k, v] of Object.entries(cambios)) {
      if (v) sp.set(k, v);
      else sp.delete(k);
    }
    const s = sp.toString();
    router.replace(s ? `${ruta}?${s}` : ruta, { scroll: false });
    setLimite(POR_PAGINA);
  };

  // Sincroniza la busqueda con la URL (sin recargar)
  useEffect(() => {
    const t = setTimeout(() => {
      if ((params.get("q") ?? "") !== q) actualizar({ q });
    }, 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const resultado = useMemo(() => {
    let lista = productos.filter(
      (p) =>
        (!categoria || p.categoria === categoria) &&
        esDeGenero(p, genero) &&
        (!marca || p.marca === marca) &&
        (!soloDisponibles || p.disponibilidad !== "agotado") &&
        coincideBusqueda(p, qDiferida),
    );
    const sinPrecio = (v: number | null, dir: 1 | -1) => (v && v > 0 ? v * dir : Number.MAX_SAFE_INTEGER);
    if (orden === "precio-asc") lista = [...lista].sort((a, b) => sinPrecio(a.precio, 1) - sinPrecio(b.precio, 1));
    if (orden === "precio-desc") lista = [...lista].sort((a, b) => sinPrecio(a.precio, -1) - sinPrecio(b.precio, -1));
    if (orden === "nombre") lista = [...lista].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
    if (orden === "destacados") lista = [...lista].sort((a, b) => Number(b.destacado) - Number(a.destacado));
    return lista;
  }, [categoria, genero, marca, soloDisponibles, qDiferida, orden]);

  // Carga progresiva al hacer scroll
  useEffect(() => {
    const el = centinela.current;
    if (!el) return;
    const io = new IntersectionObserver((e) => e[0].isIntersecting && setLimite((l) => l + POR_PAGINA), { rootMargin: "800px" });
    io.observe(el);
    return () => io.disconnect();
  }, [resultado.length]);

  const visibles = resultado.slice(0, limite);
  const hayFiltros = Boolean(categoria || genero || marca || q || soloDisponibles);
  const chip = (activo: boolean) =>
    `shrink-0 rounded-full border px-4 py-2 text-[13px] font-medium transition ${
      activo ? "border-oro-400 bg-oro-400 text-cafe-950" : "border-white/10 text-crema/85 hover:border-oro-500/50"
    }`;

  return (
    <div>
      {/* Buscador */}
      <div className="sticky top-16 z-30 -mx-4 bg-cafe-950/90 px-4 pb-3 pt-2 backdrop-blur-xl sm:top-[72px] sm:-mx-6 sm:px-6">
        <label className="relative block">
          <span className="sr-only">Buscar por nombre, referencia, marca o color</span>
          <IconoBuscar className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-crema-muted" />
          <input
            ref={inputRef}
            type="search"
            inputMode="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar por referencia, modelo, marca o color…"
            className="h-12 w-full rounded-full border border-white/10 bg-cafe-900 pl-12 pr-11 text-[15px] text-crema placeholder:text-crema-muted/70 focus:border-oro-400/70 focus:outline-none"
          />
          {q && (
            <button type="button" onClick={() => setQ("")} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2 text-crema-muted" aria-label="Borrar búsqueda">
              <IconoCerrar className="h-4 w-4" />
            </button>
          )}
        </label>
        {/* Dama / Hombre */}
        <div className="mt-3 grid grid-cols-3 rounded-full border border-white/10 bg-cafe-900 p-1 sm:inline-grid sm:w-auto" role="group" aria-label="Para quién">
          {[{ id: "", nombre: "Todos" }, ...generos].map((g) => (
            <button
              key={g.id || "todos"}
              type="button"
              aria-pressed={genero === g.id}
              onClick={() => actualizar({ genero: g.id })}
              className={`rounded-full px-5 py-2 text-[13px] font-semibold uppercase tracking-[0.14em] transition ${
                genero === g.id ? "bg-oro-400 text-cafe-950 shadow" : "text-crema/80 hover:text-crema"
              }`}
            >
              {g.nombre}
            </button>
          ))}
        </div>
        <div className="scroll-oculto -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="group" aria-label="Categorías">
          <button type="button" className={chip(!categoria)} onClick={() => actualizar({ categoria: "" })}>
            Todo
          </button>
          {categoriasConProductos.map((c) => (
            <button key={c.id} type="button" className={chip(categoria === c.id)} onClick={() => actualizar({ categoria: categoria === c.id ? "" : c.id })} aria-pressed={categoria === c.id}>
              {c.nombre}
            </button>
          ))}
        </div>
      </div>

      {/* Filtros secundarios */}
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
        <select
          value={marca}
          onChange={(e) => actualizar({ marca: e.target.value })}
          className="h-10 rounded-full border border-white/10 bg-cafe-900 px-4 text-[13px] text-crema focus:border-oro-400/70 focus:outline-none"
          aria-label="Filtrar por marca"
        >
          <option value="">Todas las marcas</option>
          {marcas.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        <select
          value={orden}
          onChange={(e) => actualizar({ orden: e.target.value === "destacados" ? "" : e.target.value })}
          className="h-10 rounded-full border border-white/10 bg-cafe-900 px-4 text-[13px] text-crema focus:border-oro-400/70 focus:outline-none"
          aria-label="Ordenar"
        >
          <option value="destacados">Destacados primero</option>
          <option value="precio-asc">Precio: menor a mayor</option>
          <option value="precio-desc">Precio: mayor a menor</option>
          <option value="nombre">Nombre A–Z</option>
        </select>
        <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-white/10 px-4 text-[13px]">
          <input type="checkbox" checked={soloDisponibles} onChange={(e) => actualizar({ disponibles: e.target.checked ? "1" : "" })} className="accent-oro-400" />
          Ocultar agotados
        </label>
        <p className="ml-auto text-[13px] text-crema-muted" aria-live="polite">
          {resultado.length} {resultado.length === 1 ? "producto" : "productos"}
        </p>
      </div>

      {/* Resultados */}
      {resultado.length === 0 ? (
        <div className="py-24 text-center">
          {categoria && categoriaVacia(categoria) ? (
            <>
              <p className="font-display text-xl">{nombreCategoria(categoria)}: próximamente</p>
              <p className="mt-2 text-sm text-crema-muted">Muy pronto subiremos nuevas referencias en esta sección.</p>
            </>
          ) : (
            <>
              <p className="font-display text-xl">Sin resultados</p>
              <p className="mt-2 text-sm text-crema-muted">Prueba con otra referencia, marca o color.</p>
            </>
          )}
          {hayFiltros && (
            <button
              type="button"
              onClick={() => {
                setQ("");
                router.replace(ruta, { scroll: false });
              }}
              className="mt-6 rounded-full border border-oro-500/50 px-6 py-2.5 text-sm text-oro-300"
            >
              Limpiar filtros
            </button>
          )}
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {visibles.map((p, i) => (
            <TarjetaProducto key={p.id} p={p} prioridad={i < 4} />
          ))}
        </div>
      )}
      {limite < resultado.length && (
        <div ref={centinela} className="flex justify-center py-10">
          <button type="button" onClick={() => setLimite((l) => l + POR_PAGINA)} className="rounded-full border border-white/15 px-6 py-2.5 text-sm">
            Cargar más
          </button>
        </div>
      )}
    </div>
  );
}
