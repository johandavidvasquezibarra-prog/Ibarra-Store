"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { IconoBasura, IconoBolsa, IconoCerrar, IconoMas, IconoMenos, IconoWhatsApp } from "@/components/iconos";
import { ImagenProducto } from "@/components/ImagenProducto";
import { Precio } from "@/components/Precio";
import { formatoPrecio, TEXTO_PRECIO_PENDIENTE } from "@/lib/catalogo";
import { MAX_CANTIDAD, useCarrito } from "@/lib/carrito";
import { enlaceWhatsApp, mensajePedido, type DatosCliente } from "@/lib/whatsapp";

export function Carrito() {
  const { listo, lineas, unidades, total, hayPreciosPendientes, cambiarCantidad, eliminar, vaciar } = useCarrito();
  const [resumen, setResumen] = useState(false);
  const [cliente, setCliente] = useState<DatosCliente>({ nombre: "", ciudad: "", nota: "" });

  useEffect(() => {
    document.body.style.overflow = resumen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [resumen]);

  if (!listo) return <div className="h-64" />;

  if (lineas.length === 0) {
    return (
      <div className="py-16 text-center">
        <IconoBolsa className="mx-auto h-14 w-14 text-oro-400/60" />
        <p className="mt-4 font-display text-xl">Tu carrito está vacío</p>
        <p className="mt-1 text-sm text-crema-muted">Explora el catálogo y añade tus referencias favoritas.</p>
        <Link href="/catalogo/" className="boton-oro mt-8 inline-flex h-12 items-center rounded-full px-8 text-[13px] font-bold uppercase tracking-[0.18em]">
          Ir al catálogo
        </Link>
      </div>
    );
  }

  const totalTexto = hayPreciosPendientes
    ? total > 0
      ? `${formatoPrecio(total)} + por confirmar`
      : TEXTO_PRECIO_PENDIENTE
    : formatoPrecio(total);

  const mensaje = mensajePedido(lineas, total, hayPreciosPendientes, cliente);

  const enviar = () => {
    window.open(enlaceWhatsApp(mensaje), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <ul className="space-y-3">
        {lineas.map((l) => (
          <li key={`${l.id}-${l.talla}`} className="flex gap-3 rounded-xl border border-white/5 bg-cafe-900 p-3 sm:gap-4">
            <Link href={`/producto/${l.producto.slug}/`} className="w-24 shrink-0 overflow-hidden rounded-lg sm:w-28">
              <ImagenProducto archivo={l.producto.imagenes[0]} alt={l.producto.nombre} sizes="112px" />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <Link href={`/producto/${l.producto.slug}/`} className="line-clamp-2 font-semibold leading-snug hover:text-oro-300">
                    {l.producto.nombre}
                  </Link>
                  <p className="text-xs text-crema-muted">{l.producto.color}</p>
                  <p className="mt-0.5 text-xs text-crema-muted">
                    Ref. {l.producto.referencia} · <span className="font-semibold text-crema">Talla {l.talla}</span>
                  </p>
                </div>
                <button type="button" onClick={() => eliminar(l.id, l.talla)} className="-mr-1 -mt-1 rounded-full p-2 text-crema-muted hover:text-red-300" aria-label={`Eliminar ${l.producto.nombre} talla ${l.talla}`}>
                  <IconoBasura className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-auto flex items-end justify-between gap-2 pt-2">
                <div className="flex h-10 items-center rounded-full border border-white/12">
                  <button type="button" onClick={() => cambiarCantidad(l.id, l.talla, l.cantidad - 1)} disabled={l.cantidad <= 1} className="flex h-10 w-10 items-center justify-center disabled:opacity-30" aria-label="Restar uno">
                    <IconoMenos className="h-4 w-4" />
                  </button>
                  <span className="w-6 text-center text-sm font-semibold tabular-nums">{l.cantidad}</span>
                  <button type="button" onClick={() => cambiarCantidad(l.id, l.talla, l.cantidad + 1)} disabled={l.cantidad >= MAX_CANTIDAD} className="flex h-10 w-10 items-center justify-center disabled:opacity-30" aria-label="Sumar uno">
                    <IconoMas className="h-4 w-4" />
                  </button>
                </div>
                <div className="text-right text-sm">
                  <Precio valor={l.subtotal} />
                  {l.cantidad > 1 && formatoPrecio(l.producto.precio) && <p className="text-[11px] text-crema-muted">{formatoPrecio(l.producto.precio)} c/u</p>}
                </div>
              </div>
            </div>
          </li>
        ))}
        <li className="flex justify-between pt-1 text-sm">
          <Link href="/catalogo/" className="text-oro-300 hover:underline">
            ← Seguir comprando
          </Link>
          <button type="button" onClick={() => confirm("¿Vaciar el carrito?") && vaciar()} className="text-crema-muted hover:text-red-300">
            Vaciar carrito
          </button>
        </li>
      </ul>

      <aside className="h-fit rounded-2xl border border-oro-500/20 bg-gradient-to-b from-cafe-850 to-cafe-900 p-5 lg:sticky lg:top-24">
        <h2 className="font-display text-lg tracking-wider">Resumen</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-crema-muted">Productos</dt>
            <dd>{unidades}</dd>
          </div>
          <div className="linea-oro my-3" />
          <div className="flex items-baseline justify-between gap-3">
            <dt className="font-semibold">Total</dt>
            <dd className="text-right text-xl font-semibold text-oro-300">{totalTexto}</dd>
          </div>
        </dl>
        {hayPreciosPendientes && <p className="mt-3 text-xs text-crema-muted">Algunos productos tienen precio por confirmar. Te lo confirmamos por WhatsApp.</p>}
        <button type="button" onClick={() => setResumen(true)} className="mt-5 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#25d366] text-[14px] font-bold uppercase tracking-[0.12em] text-white transition hover:brightness-110">
          <IconoWhatsApp className="h-5 w-5" /> Finalizar pedido
        </button>
        <p className="mt-3 text-center text-[11px] text-crema-muted">No se realizan pagos en la web. Coordinamos el pago contigo por WhatsApp.</p>
      </aside>

      {resumen && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/75 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby="titulo-resumen">
          <div className="flex max-h-[92dvh] w-full max-w-lg animate-aparecer flex-col rounded-t-2xl border border-white/10 bg-cafe-900 sm:rounded-2xl">
            <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
              <h2 id="titulo-resumen" className="font-display text-lg tracking-wider">Confirma tu pedido</h2>
              <button type="button" onClick={() => setResumen(false)} className="-mr-2 rounded-full p-2" aria-label="Cerrar">
                <IconoCerrar className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
              <ul className="divide-y divide-white/5 text-sm">
                {lineas.map((l) => (
                  <li key={`${l.id}-${l.talla}`} className="flex justify-between gap-3 py-2.5">
                    <div className="min-w-0">
                      <p className="font-semibold">{l.producto.nombre}</p>
                      <p className="text-xs text-crema-muted">
                        {l.producto.color} · Ref. {l.producto.referencia} · Talla {l.talla} · x{l.cantidad}
                      </p>
                    </div>
                    <Precio valor={l.subtotal} className="shrink-0 text-right" />
                  </li>
                ))}
              </ul>
              <div className="flex items-baseline justify-between rounded-lg bg-black/25 px-4 py-3">
                <span className="font-semibold">Total</span>
                <span className="font-semibold text-oro-300">{totalTexto}</span>
              </div>
              <div className="space-y-2">
                <p className="text-xs text-crema-muted">Opcional: agiliza tu pedido</p>
                <input value={cliente.nombre} onChange={(e) => setCliente({ ...cliente, nombre: e.target.value })} placeholder="Tu nombre" autoComplete="name" className="h-11 w-full rounded-lg border border-white/10 bg-cafe-950 px-3 text-[15px] focus:border-oro-400/70 focus:outline-none" />
                <input value={cliente.ciudad} onChange={(e) => setCliente({ ...cliente, ciudad: e.target.value })} placeholder="Ciudad" autoComplete="address-level2" className="h-11 w-full rounded-lg border border-white/10 bg-cafe-950 px-3 text-[15px] focus:border-oro-400/70 focus:outline-none" />
                <textarea value={cliente.nota} onChange={(e) => setCliente({ ...cliente, nota: e.target.value })} placeholder="Nota (opcional)" rows={2} className="w-full rounded-lg border border-white/10 bg-cafe-950 px-3 py-2 text-[15px] focus:border-oro-400/70 focus:outline-none" />
              </div>
              <details className="text-xs text-crema-muted">
                <summary className="cursor-pointer">Ver mensaje que se enviará</summary>
                <pre className="mt-2 whitespace-pre-wrap rounded-lg bg-black/30 p-3 font-sans text-[12px] text-crema/80">{mensaje}</pre>
              </details>
            </div>
            <div className="border-t border-white/5 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <button type="button" onClick={enviar} className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#25d366] text-[14px] font-bold uppercase tracking-[0.12em] text-white transition hover:brightness-110">
                <IconoWhatsApp className="h-5 w-5" /> Enviar pedido por WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
