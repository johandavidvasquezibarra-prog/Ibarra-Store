"use client";

import { useState } from "react";
import { IconoBolsa, IconoMas, IconoMenos, IconoWhatsApp } from "@/components/iconos";
import { Precio } from "@/components/Precio";
import { getProductoPorId, nombreCategoria, tallasDe, tallasSonGenericas, textoDisponibilidad } from "@/lib/catalogo";
import { MAX_CANTIDAD, useCarrito } from "@/lib/carrito";
import { enlaceWhatsApp, mensajeConsulta } from "@/lib/whatsapp";

export function Compra({ id }: { id: string }) {
  const p = getProductoPorId(id)!;
  const { agregar } = useCarrito();
  const tallas = tallasDe(p);
  const [talla, setTalla] = useState<string>("");
  const [cantidad, setCantidad] = useState(1);
  const [error, setError] = useState(false);
  const agotado = p.disponibilidad === "agotado";

  const onAgregar = () => {
    if (!talla) {
      setError(true);
      document.getElementById("tallas")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    agregar(p.id, talla, cantidad);
    setCantidad(1);
  };

  const puntoDisp = p.disponibilidad === "disponible" ? "bg-emerald-400" : agotado ? "bg-red-400" : "bg-amber-300";

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-oro-400">
          {p.marca} · {nombreCategoria(p.categoria)}
        </p>
        <h1 className="mt-2 font-display text-[28px] leading-tight tracking-wide sm:text-4xl">{p.nombre}</h1>
        <p className="mt-1 text-crema-muted">{p.color}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
          <Precio valor={p.precio} anterior={p.precioAnterior} className="text-2xl" />
        </div>
        <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm">
          <div className="flex gap-1.5">
            <dt className="text-crema-muted">Referencia:</dt>
            <dd className="font-semibold">{p.referencia}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <dt className="sr-only">Disponibilidad</dt>
            <span className={`h-2 w-2 rounded-full ${puntoDisp}`} aria-hidden />
            <dd>{textoDisponibilidad(p.disponibilidad)}</dd>
          </div>
        </dl>
      </div>

      {p.descripcion && <p className="leading-relaxed text-crema/80">{p.descripcion}</p>}

      <div className="linea-oro" />

      {/* Tallas */}
      <fieldset id="tallas" className="scroll-mt-28">
        <legend className="mb-3 flex w-full items-center justify-between text-sm">
          <span className="font-semibold">
            Talla {talla && <span className="font-normal text-oro-300">· {talla}</span>}
          </span>
        </legend>
        <div className="grid grid-cols-5 gap-2 sm:grid-cols-6">
          {tallas.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                setTalla(t);
                setError(false);
              }}
              aria-pressed={talla === t}
              className={`h-12 rounded-lg border text-[15px] font-semibold transition ${
                talla === t ? "border-oro-400 bg-oro-400 text-cafe-950" : "border-white/12 bg-cafe-900 hover:border-oro-500/60"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        {error && <p className="mt-2 text-sm text-red-300" role="alert">Selecciona una talla para continuar.</p>}
        {tallasSonGenericas(p) && <p className="mt-2 text-xs text-crema-muted">La disponibilidad de cada talla se confirma por WhatsApp al hacer tu pedido.</p>}
      </fieldset>

      {/* Cantidad */}
      <div className="flex items-center gap-4">
        <span className="text-sm font-semibold">Cantidad</span>
        <div className="flex h-12 items-center rounded-full border border-white/12 bg-cafe-900">
          <button type="button" onClick={() => setCantidad((c) => Math.max(1, c - 1))} className="flex h-12 w-12 items-center justify-center disabled:opacity-30" disabled={cantidad <= 1} aria-label="Restar uno">
            <IconoMenos className="h-4 w-4" />
          </button>
          <span className="w-8 text-center font-semibold tabular-nums" aria-live="polite">{cantidad}</span>
          <button type="button" onClick={() => setCantidad((c) => Math.min(MAX_CANTIDAD, c + 1))} className="flex h-12 w-12 items-center justify-center disabled:opacity-30" disabled={cantidad >= MAX_CANTIDAD} aria-label="Sumar uno">
            <IconoMas className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Acciones */}
      <div className="flex flex-col gap-3">
        <button type="button" onClick={onAgregar} disabled={agotado} className="boton-oro inline-flex h-14 items-center justify-center gap-2 rounded-full text-[14px] font-bold uppercase tracking-[0.16em]">
          <IconoBolsa className="h-5 w-5" /> {agotado ? "Agotado" : "Añadir al carrito"}
        </button>
        <a
          href={enlaceWhatsApp(mensajeConsulta(p, talla || undefined))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-[#25d366]/60 text-[14px] font-semibold text-[#5be08a] transition hover:bg-[#25d366]/10"
        >
          <IconoWhatsApp className="h-5 w-5" /> Consultar por WhatsApp
        </a>
      </div>
    </div>
  );
}
