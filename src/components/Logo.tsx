import Link from "next/link";

/** Logotipo tipografico (nitido en cualquier tamano). El logo original esta en imagenes/marca/. */
export function Logo({ tamano = "md", enlace = true }: { tamano?: "sm" | "md" | "lg"; enlace?: boolean }) {
  const t = {
    sm: { a: "text-[19px]", b: "text-[8px] tracking-[0.62em]", r: "text-[7px]" },
    md: { a: "text-[24px]", b: "text-[9px] tracking-[0.7em]", r: "text-[8px]" },
    lg: { a: "text-5xl sm:text-7xl", b: "text-sm sm:text-lg tracking-[0.75em]", r: "text-xs sm:text-base" },
  }[tamano];
  const contenido = (
    <span className="inline-flex flex-col items-center leading-none select-none" aria-label="IBARRA STORE">
      <span className={`font-display font-semibold texto-oro ${t.a}`}>
        IBARRA<sup className={`${t.r} ml-[0.15em] font-sans`}>®</sup>
      </span>
      <span className={`font-display texto-oro ${t.b} mt-[0.35em] pl-[0.7em]`}>STORE</span>
    </span>
  );
  return enlace ? (
    <Link href="/" className="inline-flex" aria-label="IBARRA STORE - Inicio">
      {contenido}
    </Link>
  ) : (
    contenido
  );
}
