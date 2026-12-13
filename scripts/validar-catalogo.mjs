// Valida data/productos.json antes de publicar. Uso: npm run validar
import fs from "node:fs";
import path from "node:path";

const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const productos = JSON.parse(fs.readFileSync(path.join(RAIZ, "data", "productos.json"), "utf8"));
const tienda = JSON.parse(fs.readFileSync(path.join(RAIZ, "data", "tienda.json"), "utf8"));
const cats = new Set(tienda.categorias.map((c) => c.id));
const errores = [];
const avisos = [];
const vistos = { id: new Map(), slug: new Map(), referencia: new Map(), imagen: new Map() };

for (const p of productos) {
  const n = p.id || "(sin id)";
  for (const k of ["id", "referencia", "slug", "nombre", "categoria"]) if (!p[k]) errores.push(`${n}: falta "${k}"`);
  if (p.slug && !/^[a-z0-9-]+$/.test(p.slug)) errores.push(`${n}: slug invalido "${p.slug}" (solo minusculas, numeros y guiones)`);
  if (!["dama", "hombre", "unisex"].includes(p.genero)) errores.push(`${n}: genero debe ser dama, hombre o unisex`);
  if (p.categoria && !cats.has(p.categoria)) errores.push(`${n}: categoria "${p.categoria}" no existe en data/tienda.json`);
  if (p.precio !== null && !(Number.isInteger(p.precio) && p.precio > 0)) errores.push(`${n}: precio debe ser un numero entero sin puntos (ej. 189000) o null`);
  if (!["disponible", "agotado", "consultar"].includes(p.disponibilidad)) errores.push(`${n}: disponibilidad invalida "${p.disponibilidad}"`);
  if (!Array.isArray(p.tallas) || !Array.isArray(p.imagenes)) errores.push(`${n}: "tallas" e "imagenes" deben ser listas`);
  for (const img of p.imagenes || []) {
    if (!fs.existsSync(path.join(RAIZ, "imagenes", "productos", img))) errores.push(`${n}: no existe imagenes/productos/${img}`);
    if (p.publicado && vistos.imagen.has(img)) avisos.push(`${n}: usa la misma imagen que ${vistos.imagen.get(img)} (posible duplicado)`);
    vistos.imagen.set(img, n);
  }
  for (const k of ["id", "slug"]) {
    if (vistos[k].has(p[k])) errores.push(`${n}: ${k} duplicado con ${vistos[k].get(p[k])}`);
    vistos[k].set(p[k], n);
  }
  if (p.referencia && vistos.referencia.has(p.referencia)) avisos.push(`${n}: referencia "${p.referencia}" repetida con ${vistos.referencia.get(p.referencia)}`);
  vistos.referencia.set(p.referencia, n);
  if (p.publicado && !p.imagenes?.length) avisos.push(`${n}: marcado como publicado pero sin imagen (no se mostrara)`);
}

const pub = productos.filter((p) => p.publicado && p.imagenes.length);
console.log(`Catalogo: ${productos.length} productos, ${pub.length} publicados, ${pub.filter((p) => !p.precio).length} publicados sin precio, ${productos.filter((p) => p.identificacion?.estado !== "aprobado").length} pendientes de revision.`);
avisos.forEach((a) => console.warn("AVISO:", a));
if (errores.length) {
  errores.forEach((e) => console.error("ERROR:", e));
  process.exit(1);
}
