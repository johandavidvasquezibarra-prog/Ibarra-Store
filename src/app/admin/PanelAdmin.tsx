"use client";

/**
 * Panel de revision y edicion del catalogo (local, sin base de datos).
 * Los cambios se guardan como borrador en este navegador y se exportan con
 * "Descargar productos.json" -> reemplazar data/productos.json en el proyecto -> publicar.
 */
import { useEffect, useMemo, useState } from "react";
import { categorias, coincideBusqueda, formatoPrecio, metaImagen, todosLosProductos, type Producto } from "@/lib/catalogo";

const CLAVE = "ibarra-admin-borrador-v1";
type Filtro = "todos" | "pendientes" | "sin-precio" | "baja-media" | "sin-imagen";

const columnasCsv = ["id", "referencia", "nombre", "marca", "color", "categoria", "genero", "precio", "precioAnterior", "tallas", "disponibilidad", "destacado", "publicado", "imagenes", "confianza", "estado", "fuente", "nombreCatalogoOriginal", "notas"];

function aCsv(lista: Producto[]) {
  const esc = (v: unknown) => {
    const s = v === null || v === undefined ? "" : String(v);
    return /[",;\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const filas = lista.map((p) =>
    [p.id, p.referencia, p.nombre, p.marca, p.color, p.categoria, p.genero, p.precio ?? "", p.precioAnterior ?? "", p.tallas.join(" "), p.disponibilidad, p.destacado ? "si" : "no", p.publicado ? "si" : "no", p.imagenes.join(" "), p.identificacion.confianza, p.identificacion.estado, p.identificacion.fuente ?? "", p.identificacion.nombreCatalogoOriginal ?? "", p.identificacion.notas]
      .map(esc)
      .join(","),
  );
  return "﻿" + [columnasCsv.join(","), ...filas].join("\n");
}

function descargar(nombre: string, contenido: string, tipo: string) {
  const url = URL.createObjectURL(new Blob([contenido], { type: tipo }));
  const a = document.createElement("a");
  a.href = url;
  a.download = nombre;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function PanelAdmin() {
  const [lista, setLista] = useState<Producto[]>(todosLosProductos);
  const [cargado, setCargado] = useState(false);
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const [q, setQ] = useState("");

  useEffect(() => {
    try {
      const b = localStorage.getItem(CLAVE);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (b) setLista(JSON.parse(b));
    } catch {}
    setCargado(true);
  }, []);
  useEffect(() => {
    if (cargado) localStorage.setItem(CLAVE, JSON.stringify(lista));
  }, [lista, cargado]);

  const cambiar = (id: string, cambio: Partial<Producto> | ((p: Producto) => Producto)) =>
    setLista((l) => l.map((p) => (p.id === id ? (typeof cambio === "function" ? cambio(p) : { ...p, ...cambio }) : p)));

  const cambios = useMemo(() => JSON.stringify(lista) !== JSON.stringify(todosLosProductos), [lista]);

  const visibles = lista.filter((p) => {
    if (!coincideBusqueda(p, q)) return false;
    if (filtro === "pendientes") return p.identificacion.estado === "pendiente";
    if (filtro === "sin-precio") return !p.precio;
    if (filtro === "baja-media") return p.identificacion.confianza !== "alta";
    if (filtro === "sin-imagen") return p.imagenes.length === 0;
    return true;
  });

  const cuenta = {
    total: lista.length,
    publicados: lista.filter((p) => p.publicado && p.imagenes.length).length,
    pendientes: lista.filter((p) => p.identificacion.estado === "pendiente").length,
    sinPrecio: lista.filter((p) => !p.precio).length,
  };

  const campo = "h-10 w-full rounded-md border border-white/10 bg-cafe-950 px-2.5 text-sm focus:border-oro-400/70 focus:outline-none";
  const confColor = { alta: "bg-emerald-500/20 text-emerald-300", media: "bg-amber-500/20 text-amber-200", baja: "bg-red-500/20 text-red-300" };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-6 sm:px-6">
      <h1 className="font-display text-2xl tracking-wide sm:text-3xl">Panel de revisión del catálogo</h1>
      <p className="mt-2 max-w-3xl text-sm text-crema-muted">
        Edita precios, nombres, referencias, tallas y disponibilidad. Los cambios se guardan como borrador en este navegador. Para publicarlos, pulsa{" "}
        <b className="text-crema">Descargar productos.json</b> y reemplaza el archivo <code className="text-oro-300">data/productos.json</code> del proyecto (ver GUIA_EDICION.md).
      </p>

      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          ["Productos", cuenta.total],
          ["Publicados", cuenta.publicados],
          ["Por revisar", cuenta.pendientes],
          ["Sin precio", cuenta.sinPrecio],
        ].map(([t, n]) => (
          <div key={t} className="rounded-lg border border-white/5 bg-cafe-900 p-3">
            <p className="text-xs text-crema-muted">{t}</p>
            <p className="text-2xl font-semibold text-oro-300">{n}</p>
          </div>
        ))}
      </div>

      <div className="sticky top-16 z-20 -mx-4 mt-5 flex flex-wrap items-center gap-2 bg-cafe-950/95 px-4 py-3 backdrop-blur sm:top-[72px] sm:-mx-6 sm:px-6">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar referencia o nombre…" className={`${campo} max-w-xs`} />
        <select value={filtro} onChange={(e) => setFiltro(e.target.value as Filtro)} className={`${campo} w-auto`}>
          <option value="todos">Todos</option>
          <option value="pendientes">Pendientes de revisión</option>
          <option value="sin-precio">Sin precio</option>
          <option value="baja-media">Confianza media / baja</option>
          <option value="sin-imagen">Sin imagen final</option>
        </select>
        <div className="ml-auto flex flex-wrap gap-2">
          <button type="button" onClick={() => descargar("productos.json", JSON.stringify(lista, null, 2) + "\n", "application/json")} className="boton-oro h-10 rounded-full px-4 text-sm font-bold">
            Descargar productos.json
          </button>
          <button type="button" onClick={() => descargar("catalogo-revision.csv", aCsv(lista), "text/csv;charset=utf-8")} className="h-10 rounded-full border border-white/15 px-4 text-sm">
            Descargar CSV
          </button>
          {cambios && (
            <button type="button" onClick={() => confirm("¿Descartar todos los cambios del borrador?") && setLista(todosLosProductos)} className="h-10 rounded-full px-3 text-sm text-red-300">
              Descartar cambios
            </button>
          )}
        </div>
      </div>
      {cambios && <p className="mb-2 text-xs text-amber-200">Tienes cambios sin exportar en este navegador.</p>}

      <ul className="mt-2 space-y-3">
        {visibles.map((p) => {
          const img = p.imagenes[0] && metaImagen(p.imagenes[0]);
          const tieneRef = Boolean(p.identificacion.fuente);
          return (
            <li key={p.id} className="rounded-xl border border-white/5 bg-cafe-900 p-3 sm:p-4">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono font-semibold text-oro-300">{p.id}</span>
                <span className={`rounded-full px-2 py-0.5 ${confColor[p.identificacion.confianza]}`}>Confianza {p.identificacion.confianza}</span>
                <span className={`rounded-full px-2 py-0.5 ${p.identificacion.estado === "aprobado" ? "bg-emerald-500/20 text-emerald-300" : "bg-white/10 text-crema/80"}`}>
                  {p.identificacion.estado === "aprobado" ? "Aprobado" : "Pendiente"}
                </span>
                {!p.imagenes.length && <span className="rounded-full bg-white/10 px-2 py-0.5">Sin imagen final (no se publica)</span>}
                <span className="ml-auto text-crema-muted">{formatoPrecio(p.precio) ?? "Sin precio"}</span>
              </div>
              <div className="mt-3 grid gap-4 lg:grid-cols-[minmax(0,300px)_1fr]">
                <div className="grid grid-cols-2 gap-2">
                  <figure>
                    {img ? <img src={`/img/productos/${img.stem}-480.webp`} alt="" className="aspect-square w-full rounded-md object-cover" loading="lazy" /> : <div className="flex aspect-square items-center justify-center rounded-md bg-black/30 text-[11px] text-crema-muted">Sin imagen final</div>}
                    <figcaption className="mt-1 text-[10px] text-crema-muted">Imagen final (web)</figcaption>
                  </figure>
                  <figure>
                    {tieneRef ? <img src={`/revision/${p.id}.webp`} alt="" className="aspect-square w-full rounded-md bg-white object-contain" loading="lazy" /> : <div className="flex aspect-square items-center justify-center rounded-md bg-black/30 p-2 text-center text-[11px] text-crema-muted">No aparece en el catálogo original</div>}
                    <figcaption className="mt-1 text-[10px] text-crema-muted">Catálogo original</figcaption>
                  </figure>
                </div>
                <div className="space-y-3">
                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    <label className="text-xs text-crema-muted">Nombre<input className={campo} value={p.nombre} onChange={(e) => cambiar(p.id, { nombre: e.target.value })} /></label>
                    <label className="text-xs text-crema-muted">Referencia<input className={campo} value={p.referencia} onChange={(e) => cambiar(p.id, { referencia: e.target.value })} /></label>
                    <label className="text-xs text-crema-muted">Color<input className={campo} value={p.color} onChange={(e) => cambiar(p.id, { color: e.target.value })} /></label>
                    <label className="text-xs text-crema-muted">
                      Precio (COP, sin puntos)
                      <input
                        className={campo}
                        inputMode="numeric"
                        placeholder="Pendiente"
                        value={p.precio ?? ""}
                        onChange={(e) => {
                          const n = parseInt(e.target.value.replace(/\D/g, ""), 10);
                          cambiar(p.id, { precio: Number.isFinite(n) && n > 0 ? n : null });
                        }}
                      />
                    </label>
                    <label className="text-xs text-crema-muted">
                      Precio anterior (opcional)
                      <input
                        className={campo}
                        inputMode="numeric"
                        value={p.precioAnterior ?? ""}
                        onChange={(e) => {
                          const n = parseInt(e.target.value.replace(/\D/g, ""), 10);
                          cambiar(p.id, { precioAnterior: Number.isFinite(n) && n > 0 ? n : null });
                        }}
                      />
                    </label>
                    <label className="text-xs text-crema-muted">
                      Categoría
                      <select className={campo} value={p.categoria} onChange={(e) => cambiar(p.id, { categoria: e.target.value })}>
                        {categorias.map((c) => (
                          <option key={c.id} value={c.id}>{c.nombre}</option>
                        ))}
                      </select>
                    </label>
                    <label className="text-xs text-crema-muted">
                      Para
                      <select className={campo} value={p.genero} onChange={(e) => cambiar(p.id, { genero: e.target.value as Producto["genero"] })}>
                        <option value="dama">Dama</option>
                        <option value="hombre">Hombre</option>
                        <option value="unisex">Unisex</option>
                      </select>
                    </label>
                    <label className="text-xs text-crema-muted">
                      Tallas (separadas por espacio; vacío = por defecto)
                      <input className={campo} defaultValue={p.tallas.join(" ")} onBlur={(e) => cambiar(p.id, { tallas: e.target.value.split(/[\s,;]+/).filter(Boolean) })} placeholder="Por defecto de la categoría" />
                    </label>
                    <label className="text-xs text-crema-muted">
                      Disponibilidad
                      <select className={campo} value={p.disponibilidad} onChange={(e) => cambiar(p.id, { disponibilidad: e.target.value as Producto["disponibilidad"] })}>
                        <option value="disponible">Disponible</option>
                        <option value="consultar">Confirmar disponibilidad</option>
                        <option value="agotado">Agotado</option>
                      </select>
                    </label>
                    <label className="text-xs text-crema-muted">
                      Imágenes (archivos en imagenes/productos)
                      <input className={campo} defaultValue={p.imagenes.join(" ")} onBlur={(e) => cambiar(p.id, { imagenes: e.target.value.split(/\s+/).filter(Boolean) })} />
                    </label>
                  </div>
                  <label className="block text-xs text-crema-muted">
                    Descripción (opcional)
                    <textarea className={`${campo} h-auto py-2`} rows={2} value={p.descripcion} onChange={(e) => cambiar(p.id, { descripcion: e.target.value })} />
                  </label>
                  <div className="flex flex-wrap items-center gap-4 text-sm">
                    <label className="inline-flex items-center gap-2"><input type="checkbox" className="accent-oro-400" checked={p.publicado} onChange={(e) => cambiar(p.id, { publicado: e.target.checked })} /> Publicado</label>
                    <label className="inline-flex items-center gap-2"><input type="checkbox" className="accent-oro-400" checked={p.destacado} onChange={(e) => cambiar(p.id, { destacado: e.target.checked })} /> Destacado</label>
                    <button
                      type="button"
                      onClick={() => cambiar(p.id, (x) => ({ ...x, identificacion: { ...x.identificacion, estado: x.identificacion.estado === "aprobado" ? "pendiente" : "aprobado" } }))}
                      className={`ml-auto h-10 rounded-full px-4 text-sm font-semibold ${p.identificacion.estado === "aprobado" ? "border border-white/15 text-crema/80" : "bg-emerald-500 text-cafe-950"}`}
                    >
                      {p.identificacion.estado === "aprobado" ? "Marcar pendiente" : "Aprobar"}
                    </button>
                  </div>
                  <div className="rounded-md bg-black/25 p-2.5 text-[11px] leading-relaxed text-crema-muted">
                    <p><b className="text-crema/80">Catálogo original:</b> {p.identificacion.nombreCatalogoOriginal ?? "—"}</p>
                    <p><b className="text-crema/80">Fuente:</b> {p.identificacion.fuente ?? "—"} {p.identificacion.imagenFinalOriginal && <>· <b className="text-crema/80">Imagen recibida:</b> {p.identificacion.imagenFinalOriginal}</>}</p>
                    {p.identificacion.notas && <p><b className="text-crema/80">Notas:</b> {p.identificacion.notas}</p>}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
