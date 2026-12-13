// Exporta data/productos.json a catalogo-revision.csv (abre en Excel / Google Sheets). Uso: npm run csv:exportar
import fs from "node:fs";
import path from "node:path";

const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const productos = JSON.parse(fs.readFileSync(path.join(RAIZ, "data", "productos.json"), "utf8"));
const cols = ["id", "referencia", "nombre", "marca", "color", "categoria", "genero", "precio", "precioAnterior", "tallas", "disponibilidad", "destacado", "publicado", "imagenes", "confianza", "estado", "fuente", "nombreCatalogoOriginal", "notas"];
const esc = (v) => {
  const s = v === null || v === undefined ? "" : String(v);
  return /[",;\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const filas = productos.map((p) =>
  [p.id, p.referencia, p.nombre, p.marca, p.color, p.categoria, p.genero, p.precio ?? "", p.precioAnterior ?? "", p.tallas.join(" "), p.disponibilidad, p.destacado ? "si" : "no", p.publicado ? "si" : "no", p.imagenes.join(" "), p.identificacion.confianza, p.identificacion.estado, p.identificacion.fuente ?? "", p.identificacion.nombreCatalogoOriginal ?? "", p.identificacion.notas].map(esc).join(","),
);
fs.writeFileSync(path.join(RAIZ, "catalogo-revision.csv"), "﻿" + [cols.join(","), ...filas].join("\n") + "\n");
console.log(`catalogo-revision.csv generado (${productos.length} filas)`);
