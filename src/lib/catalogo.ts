// Fuente unica de datos del catalogo.
// Los productos se editan SOLO en data/productos.json (o desde /admin -> "Descargar productos.json").
import productosJson from "@data/productos.json";
import tiendaJson from "@data/tienda.json";
import imagenesJson from "@/generated/imagenes.json";

export type Disponibilidad = "disponible" | "agotado" | "consultar";
export type Confianza = "alta" | "media" | "baja";
export type EstadoRevision = "aprobado" | "pendiente";
export type Genero = "dama" | "hombre" | "unisex";

export interface Identificacion {
  confianza: Confianza;
  estado: EstadoRevision;
  /** Captura del catalogo original donde aparece la referencia (archivo#posicion). */
  fuente: string | null;
  /** Nombre comercial tal como aparece en el catalogo original. */
  nombreCatalogoOriginal: string | null;
  /** Archivo de la imagen final con marca que entrego el cliente. */
  imagenFinalOriginal: string | null;
  notas: string;
}

export interface Producto {
  id: string;
  referencia: string;
  slug: string;
  marca: string;
  nombre: string;
  color: string;
  categoria: string;
  /** Para quien es: dama, hombre o unisex (unisex aparece en ambos filtros). */
  genero: Genero;
  /** Precio en pesos colombianos (sin puntos). null = pendiente / por confirmar. */
  precio: number | null;
  /** Precio antes de descuento (opcional). */
  precioAnterior: number | null;
  /** Tallas propias. Si esta vacio se usan las tallas por defecto de la categoria (data/tienda.json). */
  tallas: string[];
  disponibilidad: Disponibilidad;
  descripcion: string;
  destacado: boolean;
  publicado: boolean;
  /** Nombres de archivo dentro de imagenes/productos/ (la primera es la principal). */
  imagenes: string[];
  identificacion: Identificacion;
}

export interface Categoria {
  id: string;
  nombre: string;
  descripcion: string;
  /** Mostrar la categoria aunque aun no tenga productos (sale como "Próximamente"). */
  mostrarSiempre?: boolean;
}

export interface ImagenMeta {
  w: number;
  h: number;
  anchos: number[];
  color: string;
  blur: string;
}

export const tienda = tiendaJson;
export const todosLosProductos = productosJson as Producto[];
export const productos = todosLosProductos.filter((p) => p.publicado && p.imagenes.length > 0);
const imagenes = imagenesJson as Record<string, ImagenMeta>;

export const categorias: Categoria[] = tienda.categorias;
export const categoriasConProductos = categorias.filter((c) => c.mostrarSiempre || productos.some((p) => p.categoria === c.id));

export function categoriaVacia(id: string) {
  return !productos.some((p) => p.categoria === id);
}

export const generos = tienda.generos as { id: "dama" | "hombre"; nombre: string }[];

/** true si el producto sirve para el genero pedido ("" = todos). Unisex sale en dama y en hombre. */
export function esDeGenero(p: Producto, genero: string) {
  return !genero || p.genero === genero || p.genero === "unisex";
}

export function nombreGenero(g: Genero) {
  return g === "dama" ? "Dama" : g === "hombre" ? "Hombre" : "Unisex";
}

export function getProducto(slug: string) {
  return productos.find((p) => p.slug === slug);
}

export function getProductoPorId(id: string) {
  return productos.find((p) => p.id === id);
}

export function nombreCategoria(id: string) {
  return categorias.find((c) => c.id === id)?.nombre ?? id;
}

export function tallasDe(p: Producto): string[] {
  if (p.tallas.length) return p.tallas;
  const def = tienda.tallasPorDefecto as Record<string, string[]>;
  return def[p.categoria] ?? [];
}

/** true si las tallas mostradas son las genericas de la categoria (pendientes de confirmar). */
export function tallasSonGenericas(p: Producto) {
  return p.tallas.length === 0;
}

export function stemImagen(archivo: string) {
  return archivo.replace(/\.[^.]+$/, "");
}

export function metaImagen(archivo: string): (ImagenMeta & { stem: string }) | null {
  const stem = stemImagen(archivo);
  const m = imagenes[stem];
  return m ? { ...m, stem } : null;
}

export function urlImagen(archivo: string, ancho?: number) {
  const m = metaImagen(archivo);
  if (!m) return "";
  const w = ancho ? m.anchos.find((a) => a >= ancho) ?? m.anchos[m.anchos.length - 1] : m.anchos[m.anchos.length - 1];
  return `/img/productos/${m.stem}-${w}.webp`;
}

const fmt = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });

export function formatoPrecio(valor: number | null | undefined) {
  if (valor === null || valor === undefined || !Number.isFinite(valor) || valor <= 0) return null;
  return fmt.format(valor).replace(/ /g, " ");
}

export const TEXTO_PRECIO_PENDIENTE = "Precio por confirmar";

export function textoDisponibilidad(d: Disponibilidad) {
  return d === "disponible" ? "Disponible" : d === "agotado" ? "Agotado" : "Confirmar disponibilidad";
}

export function normalizar(t: string) {
  return t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim();
}

export function coincideBusqueda(p: Producto, q: string) {
  const n = normalizar(q);
  if (!n) return true;
  const texto = normalizar([p.referencia, p.id, p.marca, p.nombre, p.color, nombreCategoria(p.categoria), nombreGenero(p.genero)].join(" "));
  return n.split(/\s+/).every((t) => texto.includes(t));
}
