import { formatoPrecio, TEXTO_PRECIO_PENDIENTE } from "@/lib/catalogo";

export function Precio({ valor, anterior, className = "" }: { valor: number | null; anterior?: number | null; className?: string }) {
  const p = formatoPrecio(valor);
  const a = formatoPrecio(anterior);
  if (!p) return <span className={`text-crema-muted italic ${className}`}>{TEXTO_PRECIO_PENDIENTE}</span>;
  return (
    <span className={`inline-flex items-baseline gap-2 ${className}`}>
      <span className="font-semibold text-oro-300">{p}</span>
      {a && <s className="text-[0.8em] text-crema-muted">{a}</s>}
    </span>
  );
}
