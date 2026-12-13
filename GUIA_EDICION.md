# Cómo editar precios y productos

Todo está en **un solo archivo**: `data/productos.json`. El diseño y el código no se tocan.

## Opción 1 — Editar el archivo directamente (la más rápida)
Busca la referencia (Ctrl+F → `IBS-017`) y cambia solo los valores:

```json
{
  "id": "IBS-017",
  "referencia": "IBS-017",
  "nombre": "Louis Vuitton Trainer",
  "color": "Blanco / Verde",
  "categoria": "tenis",
  "genero": "hombre",
  "precio": 189000,            ← precio en pesos, SIN puntos ni $. null = "Precio por confirmar"
  "precioAnterior": null,      ← opcional: precio tachado (ej. 250000)
  "tallas": ["38", "39", "40"],← vacío [] = tallas por defecto de la categoría
  "disponibilidad": "disponible", ← "disponible" | "consultar" | "agotado"
  "destacado": true,           ← aparece en "Destacados" del inicio
  "publicado": true,           ← false = oculto en la web
  "imagenes": ["louis-vuitton-trainer-blanco-verde.jpg"]
}
```
Reglas: respeta las comillas y las comas. `npm run validar` (o el propio `npm run build`) avisa de cualquier error.

Desde el celular: abre el archivo en github.com → icono del lápiz → edita → **Commit changes**. Vercel publica solo.

## Opción 2 — Panel de revisión (`/admin/`)
1. Abre `https://TU-SITIO/admin/` (o `http://localhost:3000/admin/`).
2. Filtra por "Sin precio" o "Pendientes de revisión", escribe precios, tallas, disponibilidad; pulsa **Aprobar** en cada producto revisado. Compara la imagen final con la del catálogo original.
3. Pulsa **Descargar productos.json** y reemplaza `data/productos.json` en el proyecto / en GitHub.
Los cambios del panel se guardan como borrador solo en tu navegador hasta que descargues el archivo.

## Opción 3 — Excel / Google Sheets
1. `npm run csv:exportar` (o **Descargar CSV** en el panel) → `catalogo-revision.csv`.
2. Edita las columnas `precio`, `tallas` (separadas por espacio), `disponibilidad`, `destacado`/`publicado` (si/no), `estado` (aprobado/pendiente).
3. Guarda como CSV en la carpeta del proyecto y ejecuta `npm run csv:importar`.

## Añadir un producto nuevo
1. Copia la imagen final con marca en `imagenes/productos/` (nombre en minúsculas con guiones, ej. `nike-dunk-negro.jpg`).
2. Duplica un bloque en `data/productos.json` y cambia `id` (ej. `IBS-042`), `referencia`, `slug` (único, ej. `nike-dunk-negro`), `nombre`, `color`, `categoria`, `genero` (`dama`, `hombre` o `unisex`), `imagenes`.
3. `npm run build` (local) o sube los cambios a GitHub.

Las 19 referencias del catálogo original que todavía no tienen imagen final con marca ya están en el archivo con `"imagenes": []`: cuando tengas su imagen, cópiala en `imagenes/productos/` y escribe su nombre en `imagenes`. Se publican solas.

## Otros textos
`data/tienda.json`: número de WhatsApp, eslogan, textos de "Sobre nosotros" y beneficios, categorías y tallas por defecto.
