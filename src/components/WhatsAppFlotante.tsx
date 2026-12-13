import { enlaceWhatsApp } from "@/lib/whatsapp";
import { IconoWhatsApp } from "./iconos";

/** Boton flotante de WhatsApp (en movil se usa la barra inferior). */
export function WhatsAppFlotante() {
  return (
    <a
      href={enlaceWhatsApp("Hola, vengo de la página de IBARRA STORE y quiero información.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.7)] transition hover:scale-105 md:flex"
    >
      <IconoWhatsApp className="h-7 w-7" />
    </a>
  );
}
