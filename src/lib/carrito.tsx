"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProductoPorId, type Producto } from "./catalogo";

const CLAVE = "ibarra-store-carrito-v1";

export interface ItemGuardado {
  id: string;
  talla: string;
  cantidad: number;
}

export interface LineaCarrito extends ItemGuardado {
  producto: Producto;
  /** null si el producto aun no tiene precio */
  subtotal: number | null;
}

interface CarritoCtx {
  listo: boolean;
  lineas: LineaCarrito[];
  unidades: number;
  /** Suma de las lineas con precio */
  total: number;
  /** true si alguna linea no tiene precio definido */
  hayPreciosPendientes: boolean;
  agregar: (id: string, talla: string, cantidad: number) => void;
  cambiarCantidad: (id: string, talla: string, cantidad: number) => void;
  eliminar: (id: string, talla: string) => void;
  vaciar: () => void;
  aviso: { texto: string; n: number } | null;
}

const Ctx = createContext<CarritoCtx | null>(null);
export const MAX_CANTIDAD = 20;

function leer(): ItemGuardado[] {
  try {
    const v = JSON.parse(localStorage.getItem(CLAVE) || "[]");
    if (!Array.isArray(v)) return [];
    return v
      .filter((i) => i && typeof i.id === "string" && typeof i.talla === "string")
      .map((i) => ({ id: i.id, talla: i.talla, cantidad: Math.min(MAX_CANTIDAD, Math.max(1, Math.floor(Number(i.cantidad)) || 1)) }));
  } catch {
    return [];
  }
}

export function CarritoProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ItemGuardado[]>([]);
  const [listo, setListo] = useState(false);
  const [aviso, setAviso] = useState<CarritoCtx["aviso"]>(null);

  useEffect(() => {
    // Carga inicial desde el navegador (no existe en el prerender estatico)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(leer());
    setListo(true);
    const sync = (e: StorageEvent) => e.key === CLAVE && setItems(leer());
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (listo) localStorage.setItem(CLAVE, JSON.stringify(items));
  }, [items, listo]);

  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setAviso(null), 2600);
    return () => clearTimeout(t);
  }, [aviso]);

  const agregar = useCallback((id: string, talla: string, cantidad: number) => {
    setItems((prev) => {
      const i = prev.findIndex((x) => x.id === id && x.talla === talla);
      if (i >= 0) {
        const copia = [...prev];
        copia[i] = { ...copia[i], cantidad: Math.min(MAX_CANTIDAD, copia[i].cantidad + cantidad) };
        return copia;
      }
      return [...prev, { id, talla, cantidad: Math.min(MAX_CANTIDAD, Math.max(1, cantidad)) }];
    });
    const p = getProductoPorId(id);
    setAviso((a) => ({ texto: `${p?.nombre ?? "Producto"} · Talla ${talla}`, n: (a?.n ?? 0) + 1 }));
  }, []);

  const cambiarCantidad = useCallback((id: string, talla: string, cantidad: number) => {
    setItems((prev) =>
      prev.map((x) => (x.id === id && x.talla === talla ? { ...x, cantidad: Math.min(MAX_CANTIDAD, Math.max(1, Math.floor(cantidad) || 1)) } : x)),
    );
  }, []);

  const eliminar = useCallback((id: string, talla: string) => {
    setItems((prev) => prev.filter((x) => !(x.id === id && x.talla === talla)));
  }, []);

  const vaciar = useCallback(() => setItems([]), []);

  const valor = useMemo<CarritoCtx>(() => {
    const lineas: LineaCarrito[] = [];
    for (const it of items) {
      const producto = getProductoPorId(it.id);
      if (!producto) continue; // producto retirado del catalogo
      const subtotal = producto.precio && producto.precio > 0 ? producto.precio * it.cantidad : null;
      lineas.push({ ...it, producto, subtotal });
    }
    return {
      listo,
      lineas,
      unidades: lineas.reduce((s, l) => s + l.cantidad, 0),
      total: lineas.reduce((s, l) => s + (l.subtotal ?? 0), 0),
      hayPreciosPendientes: lineas.some((l) => l.subtotal === null),
      agregar,
      cambiarCantidad,
      eliminar,
      vaciar,
      aviso,
    };
  }, [items, listo, agregar, cambiarCantidad, eliminar, vaciar, aviso]);

  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}

export function useCarrito() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCarrito debe usarse dentro de <CarritoProvider>");
  return c;
}
