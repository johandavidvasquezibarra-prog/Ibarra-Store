# IBARRA STORE — Catálogo web

Tienda web premium (catálogo + carrito + pedido por WhatsApp) de **IBARRA STORE by Johan**.
Next.js 16 · React 19 · TypeScript · Tailwind CSS 4. Sitio 100 % estático: no necesita servidor, base de datos ni pagos.

## Funcionalidades
- Inicio premium: logo, hero, vitrina deslizable, categorías, destacados, cómo comprar, beneficios, sobre nosotros, WhatsApp.
- Catálogo: búsqueda por referencia, nombre, marca o color; filtros por categoría y marca; ordenar por precio o nombre; ocultar agotados; carga progresiva (24 en 24).
- Ficha de producto: imagen ampliable, galería (si hay varias imágenes), referencia, precio, tallas, cantidad, disponibilidad, añadir al carrito, consultar por WhatsApp, productos relacionados.
- Carrito guardado en el navegador: varias referencias y tallas, cambiar cantidades, eliminar, subtotales y total.
- Finalizar pedido: resumen para confirmar → abre WhatsApp (573127827133) con el pedido completo ya escrito.
- Mobile-first: barra inferior fija (Inicio, Catálogo, Buscar, Carrito, WhatsApp).
- SEO: metadatos por página, Open Graph, datos estructurados de producto, `sitemap.xml`, `robots.txt`, URLs amigables (`/producto/louis-vuitton-trainer-blanco-verde/`).
- Imágenes optimizadas automáticamente (WebP 480/960/1600 px, carga diferida y miniatura borrosa).
- Panel de revisión en `/admin/` (no enlazado y no indexado).

## Estructura
```
data/productos.json      ← TODOS los productos (precios, tallas, nombres…). Única fuente de datos.
data/tienda.json         ← WhatsApp, textos, categorías y tallas por defecto.
imagenes/productos/      ← Imágenes finales con marca (máxima calidad). Se optimizan solas.
imagenes/marca/          ← Logo original.
catalogo-revision.csv    ← Catálogo para Excel / Google Sheets.
REVISION_PENDIENTE.md    ← Referencias que necesitan revisión.
GUIA_EDICION.md          ← Cómo editar precios y productos.
scripts/                 ← Optimizar imágenes, validar, exportar/importar CSV.
src/                     ← Código de la web.
```

## Ejecutar en local
Requiere Node.js 20 o superior.
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # genera la carpeta out/ (lo que se publica)
npm start          # sirve out/ en http://localhost:3000
```
Otros comandos: `npm run validar`, `npm run imagenes`, `npm run csv:exportar`, `npm run csv:importar`.

## Publicar gratis en Vercel
1. Crea una cuenta en GitHub y sube esta carpeta como repositorio (en github.com: **New repository** → **uploading an existing file** → arrastra el contenido de la carpeta, sin `node_modules`, `.next` ni `out`).
2. Entra en vercel.com con tu cuenta de GitHub → **Add New… → Project** → elige el repositorio → **Deploy**. No hay que cambiar ninguna opción (Vercel detecta Next.js).
3. En 1–2 minutos tendrás un enlace del tipo `https://ibarra-store.vercel.app` para compartir con tus clientes.
4. Pon tu dirección definitiva en `data/tienda.json` → `urlSitio` (o la variable de entorno `NEXT_PUBLIC_SITE_URL` en Vercel) para el sitemap y las vistas previas al compartir.
5. Cada vez que cambies un archivo en GitHub (por ejemplo un precio en `data/productos.json`), Vercel vuelve a publicar la web automáticamente.

Dominio propio: Vercel → proyecto → **Settings → Domains**.

Alternativa sin GitHub: `npm run build` y sube la carpeta `out/` a Netlify Drop (app.netlify.com/drop) o a cualquier hosting estático.
