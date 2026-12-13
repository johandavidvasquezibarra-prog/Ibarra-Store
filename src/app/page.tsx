import Link from "next/link";
import { IconoChat, IconoEscudo, IconoEstrella, IconoFlecha, IconoRayo, IconoRegla, IconoWhatsApp } from "@/components/iconos";
import { ImagenProducto } from "@/components/ImagenProducto";
import { TarjetaProducto } from "@/components/TarjetaProducto";
import { categoriasConProductos, esDeGenero, generos, getProductoPorId, productos, tienda } from "@/lib/catalogo";
import { enlaceWhatsApp } from "@/lib/whatsapp";

const ICONOS_BENEFICIOS = [IconoChat, IconoRayo, IconoRegla, IconoEstrella];

export default function Inicio() {
  const destacados = (productos.some((p) => p.destacado) ? productos.filter((p) => p.destacado) : productos).slice(0, 8);
  const vitrina = destacados.slice(0, 6);

  return (
    <>
      {/* HERO: banner del logo a pantalla completa (cubre tambien la zona del encabezado) */}
      <section className="relative isolate -mt-16 flex h-[100svh] max-h-[1100px] min-h-[600px] flex-col justify-end overflow-hidden sm:-mt-[72px] sm:h-[94svh]">
        <h1 className="sr-only">
          {tienda.nombre} {tienda.firma} — {tienda.eslogan}
        </h1>
        <picture>
          <source media="(min-aspect-ratio: 1/1)" srcSet="/marca/hero-1600.webp 1600w, /marca/hero-2560.webp 2560w, /marca/hero-3840.webp 3840w" sizes="100vw" />
          <img
            src="/marca/hero-movil-1080.webp"
            srcSet="/marca/hero-movil-720.webp 720w, /marca/hero-movil-1080.webp 1080w"
            sizes="100vw"
            alt={`${tienda.nombre} ${tienda.firma}`}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 -z-20 h-full w-full bg-[#4a3f33] object-cover object-center"
          />
        </picture>
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-28 bg-gradient-to-b from-cafe-950/70 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[42%] bg-gradient-to-t from-cafe-950 via-cafe-950/60 to-transparent" />
        <div className="relative mx-auto flex w-full max-w-7xl flex-col items-center px-5 pb-28 text-center sm:pb-16">
          <p className="mb-6 max-w-md animate-aparecer text-[15px] leading-relaxed text-crema/90 drop-shadow sm:text-lg">{tienda.eslogan}</p>
          <div className="flex w-full max-w-md animate-aparecer flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/catalogo/" className="boton-oro inline-flex h-12 items-center justify-center gap-2 rounded-full px-8 text-[13px] font-bold uppercase tracking-[0.18em]">
              Explorar catálogo <IconoFlecha className="h-4 w-4" />
            </Link>
            <a
              href={enlaceWhatsApp("Hola, vengo de la página de IBARRA STORE y quiero asesoría.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-crema/25 bg-cafe-950/30 px-7 text-[13px] font-semibold uppercase tracking-[0.14em] backdrop-blur-sm transition hover:border-oro-400/70"
            >
              <IconoWhatsApp className="h-[18px] w-[18px] text-[#4fd47a]" /> Asesoría
            </a>
          </div>
        </div>
      </section>

      {/* VITRINA DESLIZABLE */}
      <section aria-label="Vitrina" className="mx-auto max-w-7xl">
        <div className="scroll-oculto flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:px-6 lg:grid lg:grid-cols-6 lg:overflow-visible">
          {vitrina.map((p, i) => (
            <Link key={p.id} href={`/producto/${p.slug}/`} className="w-[46%] shrink-0 snap-start overflow-hidden rounded-xl border border-white/5 sm:w-[30%] lg:w-auto">
              <ImagenProducto archivo={p.imagenes[0]} alt={p.nombre} sizes="(min-width: 1024px) 16vw, 46vw" prioridad={i < 2} />
            </Link>
          ))}
        </div>
      </section>

      {/* DAMA / HOMBRE */}
      <section className="mx-auto max-w-7xl px-5 pt-16 sm:px-6 sm:pt-24">
        <Encabezado titulo="Compra por" subtitulo="Para ella y para él" />
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          {generos.map((g) => {
            const lista = productos.filter((p) => esDeGenero(p, g.id));
            const portada = getProductoPorId(g.id === "dama" ? "IBS-010" : "IBS-035") ?? lista[0];
            return (
              <Link key={g.id} href={`/catalogo/?genero=${g.id}`} className="group relative overflow-hidden rounded-2xl border border-white/5">
                {portada && <ImagenProducto archivo={portada.imagenes[0]} alt={g.nombre} sizes="(min-width: 1280px) 640px, 50vw" className="transition duration-700 group-hover:scale-105" />}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-1 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-7">
                  <div>
                    <h3 className="font-display text-2xl tracking-wider text-crema sm:text-4xl">{g.nombre}</h3>
                    <p className="text-[11px] text-crema/75 sm:text-sm">{lista.length} referencias</p>
                  </div>
                  <span className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-oro-300 sm:text-[13px]">
                    Ver todo <IconoFlecha className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* CATEGORIAS */}
      <section className="mx-auto max-w-7xl px-5 pt-16 sm:px-6 sm:pt-24">
        <Encabezado titulo="Categorías" subtitulo="Encuentra tu estilo" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {categoriasConProductos.map((c) => {
            const lista = productos.filter((p) => p.categoria === c.id);
            const portada = lista.find((p) => p.destacado) ?? lista[0];
            return (
              <Link key={c.id} href={`/catalogo/?categoria=${c.id}`} className="group relative overflow-hidden rounded-xl border border-white/5">
                {portada ? (
                  <ImagenProducto archivo={portada.imagenes[0]} alt={c.nombre} sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw" className="transition duration-500 group-hover:scale-105" />
                ) : (
                  <div className="flex aspect-square w-full items-center justify-center bg-[radial-gradient(ellipse_at_top,#3a2a1d_0%,#140d08_75%)]">
                    <span className="rounded-full border border-oro-400/40 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-oro-300 sm:text-[11px]">Próximamente</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                  <h3 className="font-display text-lg tracking-wider text-crema sm:text-2xl">{c.nombre}</h3>
                  <p className="text-[11px] text-crema/70 sm:text-sm">
                    {lista.length === 0 ? c.descripcion : `${lista.length} ${lista.length === 1 ? "referencia" : "referencias"}`}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* DESTACADOS */}
      <section className="mx-auto max-w-7xl px-5 pt-16 sm:px-6 sm:pt-24">
        <Encabezado titulo="Destacados" subtitulo="Lo más buscado" />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {destacados.map((p) => (
            <TarjetaProducto key={p.id} p={p} />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Link href="/catalogo/" className="inline-flex h-12 items-center gap-2 rounded-full border border-oro-500/50 px-8 text-[13px] font-semibold uppercase tracking-[0.18em] text-oro-300 transition hover:bg-oro-400/10">
            Ver todo el catálogo ({productos.length}) <IconoFlecha className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* COMO COMPRAR */}
      <section id="como-comprar" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-16 sm:px-6 sm:pt-24">
        <Encabezado titulo="Cómo comprar" subtitulo="Simple y personal" />
        <ol className="grid gap-4 sm:grid-cols-3">
          {[
            ["Elige tus productos", "Explora el catálogo, selecciona talla y cantidad y añádelos al carrito."],
            ["Revisa tu pedido", "Confirma referencias, tallas y cantidades en el resumen final."],
            ["Envíalo por WhatsApp", "Tu pedido llega completo a nuestro chat y te confirmamos disponibilidad y pago."],
          ].map(([t, d], i) => (
            <li key={t} className="relative rounded-xl border border-white/5 bg-cafe-900 p-6">
              <span className="font-display text-4xl text-oro-400/40">0{i + 1}</span>
              <h3 className="mt-2 text-lg font-semibold">{t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-crema-muted">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* BENEFICIOS */}
      <section className="mx-auto max-w-7xl px-5 pt-16 sm:px-6 sm:pt-24">
        <Encabezado titulo="Por qué IBARRA STORE" subtitulo="Nuestro compromiso" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tienda.beneficios.map((b, i) => {
            const Icono = ICONOS_BENEFICIOS[i % ICONOS_BENEFICIOS.length] ?? IconoEscudo;
            return (
              <div key={b.titulo} className="flex gap-4 rounded-xl border border-white/5 bg-gradient-to-b from-cafe-850 to-cafe-900 p-5 sm:flex-col">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-oro-500/40 text-oro-300">
                  <Icono className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold">{b.titulo}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-crema-muted">{b.texto}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* NOSOTROS */}
      <section id="nosotros" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-16 sm:px-6 sm:pt-24">
        <div className="grid items-center overflow-hidden rounded-2xl border border-white/5 bg-cafe-900 md:grid-cols-2">
          <img src="/marca/logo-640.webp" alt={`Logo ${tienda.nombre}`} loading="lazy" width={640} height={640} className="aspect-[4/3] w-full object-cover md:aspect-square" />
          <div className="p-7 sm:p-12">
            <p className="text-xs uppercase tracking-[0.3em] text-oro-400">Sobre nosotros</p>
            <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
              {tienda.nombre} <span className="texto-oro">{tienda.firma}</span>
            </h2>
            <p className="mt-5 leading-relaxed text-crema/80">{tienda.sobreNosotros}</p>
            <a
              href={enlaceWhatsApp("Hola, quiero conocer más sobre IBARRA STORE.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-[#25d366] px-7 text-sm font-semibold text-white transition hover:brightness-110"
            >
              <IconoWhatsApp className="h-5 w-5" /> Escríbenos por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function Encabezado({ titulo, subtitulo }: { titulo: string; subtitulo: string }) {
  return (
    <div className="mb-7 text-center sm:mb-10">
      <p className="text-[11px] uppercase tracking-[0.35em] text-oro-400/90">{subtitulo}</p>
      <h2 className="mt-2 font-display text-[28px] tracking-wide sm:text-4xl">{titulo}</h2>
      <div className="linea-oro mx-auto mt-4 w-24" />
    </div>
  );
}
