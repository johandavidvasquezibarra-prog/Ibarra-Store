// Optimiza las imagenes de productos para la web.
// Entrada:  imagenes/productos/*.{jpg,jpeg,png,webp}  (imagenes finales con marca, en maxima calidad)
// Salida:   public/img/productos/<nombre>-<ancho>.webp  (480, 960 y 1600 px, nunca mas grande que el original)
//           src/generated/imagenes.json                 (tamanos, color dominante y miniatura borrosa para carga progresiva)
// Uso: npm run imagenes   (se ejecuta automaticamente antes de `npm run dev` y `npm run build`)
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const ENTRADA = path.join(RAIZ, "imagenes", "productos");
const SALIDA = path.join(RAIZ, "public", "img", "productos");
const META = path.join(RAIZ, "src", "generated", "imagenes.json");
const ANCHOS = [480, 960, 1600];

fs.mkdirSync(SALIDA, { recursive: true });
fs.mkdirSync(path.dirname(META), { recursive: true });

const previo = fs.existsSync(META) ? JSON.parse(fs.readFileSync(META, "utf8")) : {};
const meta = {};
const archivos = fs.readdirSync(ENTRADA).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();
let nuevos = 0;

for (const archivo of archivos) {
  const stem = archivo.replace(/\.[^.]+$/, "");
  const origen = path.join(ENTRADA, archivo);
  const mtime = fs.statSync(origen).mtimeMs;
  const img = sharp(origen, { failOn: "none" }).rotate();
  const { width, height } = await img.metadata();
  const anchos = ANCHOS.filter((a) => a < width);
  if (!anchos.length || anchos[anchos.length - 1] < width) anchos.push(Math.min(width, 2000));
  const salidas = anchos.map((a) => path.join(SALIDA, `${stem}-${a}.webp`));
  const vigente = previo[stem] && previo[stem].mtime === mtime && salidas.every((s) => fs.existsSync(s));
  if (vigente) {
    meta[stem] = previo[stem];
    continue;
  }
  for (const [i, a] of anchos.entries()) {
    await sharp(origen).rotate().resize({ width: a, withoutEnlargement: true }).webp({ quality: a <= 480 ? 78 : 84, effort: 5 }).toFile(salidas[i]);
  }
  const { dominant } = await sharp(origen).stats();
  const blur = await sharp(origen).resize(16).blur(1).webp({ quality: 40 }).toBuffer();
  meta[stem] = {
    w: width,
    h: height,
    anchos,
    color: `rgb(${dominant.r},${dominant.g},${dominant.b})`,
    blur: `data:image/webp;base64,${blur.toString("base64")}`,
    mtime,
  };
  nuevos++;
}

// Elimina variantes de imagenes que ya no existen
for (const f of fs.readdirSync(SALIDA)) {
  const stem = f.replace(/-\d+\.webp$/, "");
  if (!meta[stem]) fs.unlinkSync(path.join(SALIDA, f));
}

fs.writeFileSync(META, JSON.stringify(meta, null, 1) + "\n");
console.log(`Imagenes: ${archivos.length} encontradas, ${nuevos} procesadas, ${archivos.length - nuevos} sin cambios.`);
