import Link from "next/link";

export default function NoEncontrado() {
  return (
    <div className="mx-auto max-w-md px-6 py-28 text-center">
      <p className="font-display text-6xl texto-oro">404</p>
      <h1 className="mt-4 font-display text-2xl">Página no encontrada</h1>
      <p className="mt-2 text-sm text-crema-muted">Es posible que el producto ya no esté disponible.</p>
      <Link href="/catalogo/" className="boton-oro mt-8 inline-flex h-12 items-center rounded-full px-8 text-[13px] font-bold uppercase tracking-[0.18em]">
        Ver catálogo
      </Link>
    </div>
  );
}
