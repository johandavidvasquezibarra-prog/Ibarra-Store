"use client";

import { useEffect, useState } from "react";
import { IconoCerrar } from "@/components/iconos";
import { ImagenProducto } from "@/components/ImagenProducto";
import { urlImagen } from "@/lib/catalogo";

/** Imagen principal + miniaturas (solo si existen varias) + vista ampliada al tocar. */
export function Galeria({ imagenes, alt }: { imagenes: string[]; alt: string }) {
  const [actual, setActual] = useState(0);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    if (!zoom) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setZoom(false);
    document.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [zoom]);

  return (
    <div className="md:sticky md:top-24 md:self-start">
      <button type="button" onClick={() => setZoom(true)} className="block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/5" aria-label="Ampliar imagen">
        <ImagenProducto archivo={imagenes[actual]} alt={alt} prioridad sizes="(min-width: 768px) 50vw, 100vw" />
      </button>
      {imagenes.length > 1 && (
        <div className="mt-3 flex gap-2">
          {imagenes.map((img, i) => (
            <button
              key={img}
              type="button"
              onClick={() => setActual(i)}
              className={`w-20 overflow-hidden rounded-lg border-2 ${i === actual ? "border-oro-400" : "border-transparent opacity-70"}`}
              aria-label={`Ver imagen ${i + 1}`}
            >
              <ImagenProducto archivo={img} alt="" sizes="80px" />
            </button>
          ))}
        </div>
      )}
      {zoom && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-2" role="dialog" aria-modal="true" aria-label="Imagen ampliada" onClick={() => setZoom(false)}>
          <img src={urlImagen(imagenes[actual], 2000)} alt={alt} className="max-h-full max-w-full object-contain" />
          <button type="button" className="absolute right-4 top-4 rounded-full bg-white/10 p-3" aria-label="Cerrar">
            <IconoCerrar className="h-6 w-6" />
          </button>
        </div>
      )}
    </div>
  );
}
