import { formatoPrecio, tienda, TEXTO_PRECIO_PENDIENTE, type Producto } from "./catalogo";
import type { LineaCarrito } from "./carrito";

export function enlaceWhatsApp(mensaje?: string) {
  const base = `https://wa.me/${tienda.whatsapp}`;
  return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base;
}

export interface DatosCliente {
  nombre?: string;
  ciudad?: string;
  nota?: string;
}

export function mensajePedido(lineas: LineaCarrito[], total: number, hayPendientes: boolean, cliente: DatosCliente = {}) {
  const partes: string[] = ["Hola, quiero realizar el siguiente pedido:", ""];
  lineas.forEach((l, i) => {
    const p = l.producto;
    partes.push(
      `${i + 1}. Producto: ${p.nombre}`,
      `Referencia: ${p.referencia}`,
      `Color: ${p.color}`,
      `Talla: ${l.talla}`,
      `Cantidad: ${l.cantidad}`,
      `Precio unitario: ${formatoPrecio(p.precio) ?? TEXTO_PRECIO_PENDIENTE}`,
      `Subtotal: ${formatoPrecio(l.subtotal) ?? TEXTO_PRECIO_PENDIENTE}`,
      "",
    );
  });
  const unidades = lineas.reduce((s, l) => s + l.cantidad, 0);
  partes.push(`Total de unidades: ${unidades}`);
  if (hayPendientes) {
    partes.push(
      total > 0
        ? `TOTAL DEL PEDIDO: ${formatoPrecio(total)} + productos con precio por confirmar`
        : `TOTAL DEL PEDIDO: ${TEXTO_PRECIO_PENDIENTE}`,
    );
  } else {
    partes.push(`TOTAL DEL PEDIDO: ${formatoPrecio(total)}`);
  }
  const datos = [
    cliente.nombre?.trim() && `Nombre: ${cliente.nombre.trim()}`,
    cliente.ciudad?.trim() && `Ciudad: ${cliente.ciudad.trim()}`,
    cliente.nota?.trim() && `Nota: ${cliente.nota.trim()}`,
  ].filter(Boolean) as string[];
  if (datos.length) partes.push("", ...datos);
  partes.push("", "¿Me confirmas disponibilidad y cómo puedo realizar el pedido?");
  return partes.join("\n");
}

export function mensajeConsulta(p: Producto, talla?: string) {
  return [
    `Hola, quiero información sobre este producto de ${tienda.nombre}:`,
    "",
    `Producto: ${p.nombre}`,
    `Referencia: ${p.referencia}`,
    `Color: ${p.color}`,
    talla ? `Talla: ${talla}` : null,
    `Precio: ${formatoPrecio(p.precio) ?? TEXTO_PRECIO_PENDIENTE}`,
    "",
    "¿Está disponible?",
  ]
    .filter((x) => x !== null)
    .join("\n");
}
