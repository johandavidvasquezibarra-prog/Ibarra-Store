import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalogo } from "./Catalogo";

export const metadata: Metadata = {
  title: "Catálogo",
  description: "Catálogo completo de IBARRA STORE: tenis, sandalias, chanclas y tacones. Busca por referencia, filtra por categoría y pide por WhatsApp.",
  alternates: { canonical: "/catalogo/" },
};

export default function PaginaCatalogo() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 sm:pt-12">
      <div className="mb-6 text-center sm:mb-10">
        <p className="text-[11px] uppercase tracking-[0.35em] text-oro-400/90">Colección</p>
        <h1 className="mt-2 font-display text-3xl tracking-wide sm:text-5xl">Catálogo</h1>
        <div className="linea-oro mx-auto mt-4 w-24" />
      </div>
      <Suspense fallback={<div className="h-96" />}>
        <Catalogo />
      </Suspense>
    </div>
  );
}
