# Instrucciones para Claude — IBARRA STORE

## Idioma
SIEMPRE responde al dueño en español, en todos los mensajes, sin excepción.

## Propósito de este chat
Este chat es exclusivamente para el catálogo/tienda web IBARRA STORE: optimizarlo, mejorarlo, cambiarlo,
perfeccionarlo, agregar o quitar referencias, ajustar diseño, precios, tallas, publicación, etc.
Todo lo que el dueño pida aquí se entiende en el contexto de esta tienda.

## Regla principal: mensajes que empiezan con "PAGINA"
Cuando el dueño escriba **PAGINA** seguido de un cambio (ej. "PAGINA precio del IBS-017 a 189000",
"PAGINA quita la sandalia Prada", "PAGINA cambia el eslogan por ..."), hazlo de inmediato y de principio a fin,
**sin pedir confirmación ni hacer preguntas**. El dueño ya autorizó de forma permanente editar, compilar,
hacer commit y push a `main` de este repositorio, y publicar en Vercel si el proyecto está enlazado.

Flujo obligatorio:
1. Interpreta el cambio y aplícalo en el lugar correcto (ver "Dónde está cada cosa"). Si algo es ambiguo,
   elige la interpretación más razonable y sigue; no preguntes.
2. `npm ci` si falta `node_modules`, luego `npm run build` (incluye optimizar imágenes y validar el catálogo).
   Si falla, corrige y vuelve a compilar.
3. No subas `src/generated/imagenes.json` si solo cambió por fechas de archivo (`git checkout -- src/generated/imagenes.json`).
4. Commit en español describiendo el cambio y `git push origin main` (reintenta hasta 4 veces si falla la red).
5. Si existe `.vercel/project.json` o el proyecto está conectado a Vercel por GitHub, el push publica solo;
   si está enlazado solo por CLI, ejecuta `vercel deploy --prod --yes`.
6. Responde en 1–3 líneas, en español sencillo: qué cambiaste y que ya está subido/publicado. Nada más.

Nunca inventes precios, referencias ni nombres comerciales que el dueño no haya dado.

## Dónde está cada cosa
- `data/productos.json` — productos: precio (entero en COP sin puntos, `null` = "Precio por confirmar"),
  precioAnterior, tallas, disponibilidad (`disponible` | `consultar` | `agotado`), destacado, publicado,
  nombre, color, categoria, imagenes, referencia. Se busca por `id` (IBS-xxx) o por nombre.
- `data/tienda.json` — número de WhatsApp, eslogan, descripción, beneficios, "sobre nosotros",
  categorías, tallas por defecto, `urlSitio`.
- `imagenes/productos/` — imágenes finales con marca (se optimizan solas al compilar).
- `src/` — diseño y código (Next.js 16 + Tailwind 4, exportación estática). Antes de cambiar APIs de Next.js
  lee la guía correspondiente en `node_modules/next/dist/docs/`.
- `GUIA_EDICION.md`, `REVISION_PENDIENTE.md` — mantenlos al día si el cambio los afecta.
