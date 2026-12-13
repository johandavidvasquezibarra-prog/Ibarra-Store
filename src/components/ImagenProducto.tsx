import { metaImagen, urlImagen } from "@/lib/catalogo";

/** Imagen optimizada: webp con srcset (480/960/1600), carga diferida y miniatura borrosa mientras carga. */
export function ImagenProducto({
  archivo,
  alt,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw",
  prioridad = false,
  className = "",
}: {
  archivo: string;
  alt: string;
  sizes?: string;
  prioridad?: boolean;
  className?: string;
}) {
  const m = metaImagen(archivo);
  if (!m) {
    return (
      <div className={`flex aspect-square items-center justify-center bg-cafe-800 text-xs text-crema-muted ${className}`}>
        Imagen pendiente
      </div>
    );
  }
  const srcSet = m.anchos.map((a) => `/img/productos/${m.stem}-${a}.webp ${a}w`).join(", ");
  return (
    <img
      src={urlImagen(archivo, 960)}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={m.w}
      height={m.h}
      loading={prioridad ? "eager" : "lazy"}
      fetchPriority={prioridad ? "high" : "auto"}
      decoding="async"
      className={`block h-auto w-full ${className}`}
      style={{ backgroundColor: m.color, backgroundImage: `url(${m.blur})`, backgroundSize: "cover" }}
    />
  );
}
