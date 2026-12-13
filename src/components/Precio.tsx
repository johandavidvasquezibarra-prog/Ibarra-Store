import { formatoPrecio, TEXTO_PRECIO_PENDIENTE } from "@/lib/catalogo";

export function Precio({ valor, anterior, className = "" }: { valor: number | null; anterior?: number | null; className?: string }) {
  const p = formatoPrecio(valor);
  const a = formatoPrecio(anterior);
  if (!p) return <span className={`text-crema-muted italic ${className}`}>{TEXTO_PRECIO_PENDIENTE}</span>;
  return (
    <span className={`inline-flex flex-wrap items-baseline gap-x-2 gap-y-0.5 ${className}`}>
      <span className="whitespace-nowrap font-semibold text-oro-300">{p}</span>
      {a && <s className="whitespace-nowrap text-[0.8em] text-crema-muted">{a}</s>}
      {a && valor && anterior && anterior > valor && (
        <span className="whitespace-nowrap rounded-sm bg-oro-300/15 px-1.5 py-0.5 text-[0.7em] font-semibold text-oro-300">
          -{Math.round((1 - valor / anterior) * 100)}%
        </span>
      )}
    </span>
  );
}
