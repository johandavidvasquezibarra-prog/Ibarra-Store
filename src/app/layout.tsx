import type { Metadata, Viewport } from "next";
import "@fontsource/cinzel/500.css";
import "@fontsource/cinzel/600.css";
import "@fontsource-variable/manrope";
import "./globals.css";
import { AvisoCarrito } from "@/components/AvisoCarrito";
import { Encabezado } from "@/components/Encabezado";
import { NavegacionMovil } from "@/components/NavegacionMovil";
import { PiePagina } from "@/components/PiePagina";
import { WhatsAppFlotante } from "@/components/WhatsAppFlotante";
import { tienda } from "@/lib/catalogo";
import { CarritoProvider } from "@/lib/carrito";

const url = process.env.NEXT_PUBLIC_SITE_URL || tienda.urlSitio;

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: {
    default: `${tienda.nombre} ${tienda.firma} | Calzado premium`,
    template: `%s | ${tienda.nombre}`,
  },
  description: tienda.descripcion,
  applicationName: tienda.nombre,
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: tienda.nombre,
    title: `${tienda.nombre} ${tienda.firma}`,
    description: tienda.descripcion,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: tienda.nombre }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0f0a07",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CO">
      <body className="min-h-dvh">
        <CarritoProvider>
          <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-oro-400 focus:px-3 focus:py-2 focus:text-cafe-950">
            Saltar al contenido
          </a>
          <Encabezado />
          <main id="contenido">{children}</main>
          <PiePagina />
          <NavegacionMovil />
          <WhatsAppFlotante />
          <AvisoCarrito />
        </CarritoProvider>
      </body>
    </html>
  );
}
