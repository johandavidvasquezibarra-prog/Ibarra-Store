import type { Metadata } from "next";
import { Carrito } from "./Carrito";

export const metadata: Metadata = {
  title: "Carrito",
  robots: { index: false },
};

export default function PaginaCarrito() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-10 pt-8 sm:px-6 sm:pt-12">
      <h1 className="mb-8 text-center font-display text-3xl tracking-wide sm:text-4xl">Tu carrito</h1>
      <Carrito />
    </div>
  );
}
