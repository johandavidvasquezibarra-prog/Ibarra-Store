// Actualiza data/productos.json con los cambios hechos en catalogo-revision.csv (Excel / Google Sheets).
// Solo modifica: referencia, nombre, marca, color, categoria, genero, precio, precioAnterior, tallas, disponibilidad,
// destacado, publicado, imagenes y estado. Uso: npm run csv:importar [archivo.csv]
import fs from "node:fs";
import path from "node:path";

const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const archivo = process.argv[2] || path.join(RAIZ, "catalogo-revision.csv");
const texto = fs.readFileSync(archivo, "utf8").replace(/^﻿/, "");
const sep = (texto.split("\n")[0].match(/;/g) || []).length > (texto.split("\n")[0].match(/,/g) || []).length ? ";" : ",";

function parse(t) {
  const filas = [];
  let fila = [], campo = "", comillas = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (comillas) {
      if (c === '"' && t[i + 1] === '"') { campo += '"'; i++; }
      else if (c === '"') comillas = false;
      else campo += c;
    } else if (c === '"') comillas = true;
    else if (c === sep) { fila.push(campo); campo = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && t[i + 1] === "\n") i++;
      fila.push(campo); campo = "";
      if (fila.some((x) => x !== "")) filas.push(fila);
      fila = [];
    } else campo += c;
  }
  if (campo || fila.length) { fila.push(campo); filas.push(fila); }
  return filas;
}

const [cab, ...filas] = parse(texto);
const idx = Object.fromEntries(cab.map((c, i) => [c.trim(), i]));
const ruta = path.join(RAIZ, "data", "productos.json");
const productos = JSON.parse(fs.readFileSync(ruta, "utf8"));
const porId = new Map(productos.map((p) => [p.id, p]));
const siNo = (v) => /^(si|sí|true|1|x)$/i.test(String(v).trim());
const num = (v) => {
  const n = parseInt(String(v).replace(/[^\d]/g, ""), 10);
  return Number.isFinite(n) && n > 0 ? n : null;
};
let actualizados = 0;
for (const f of filas) {
  const g = (k) => (idx[k] === undefined ? undefined : (f[idx[k]] ?? "").trim());
  const p = porId.get(g("id"));
  if (!p) { console.warn("AVISO: id no encontrado, fila ignorada:", g("id")); continue; }
  const antes = JSON.stringify(p);
  for (const k of ["referencia", "nombre", "marca", "color", "categoria", "genero", "disponibilidad"]) if (g(k)) p[k] = g(k);
  if (g("precio") !== undefined) p.precio = num(g("precio"));
  if (g("precioAnterior") !== undefined) p.precioAnterior = num(g("precioAnterior"));
  if (g("tallas") !== undefined) p.tallas = g("tallas").split(/[\s,;]+/).filter(Boolean);
  if (g("imagenes") !== undefined) p.imagenes = g("imagenes").split(/\s+/).filter(Boolean);
  if (g("destacado") !== undefined) p.destacado = siNo(g("destacado"));
  if (g("publicado") !== undefined) p.publicado = siNo(g("publicado"));
  if (g("estado")) p.identificacion.estado = g("estado") === "aprobado" ? "aprobado" : "pendiente";
  if (JSON.stringify(p) !== antes) actualizados++;
}
fs.writeFileSync(ruta, JSON.stringify(productos, null, 2) + "\n");
console.log(`${actualizados} productos actualizados en data/productos.json`);
