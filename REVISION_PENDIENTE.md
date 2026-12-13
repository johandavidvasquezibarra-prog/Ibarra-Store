# Referencias que necesitan revisión

Generado a partir de `data/productos.json`. Ningún precio fue asignado: todos están como **Precio por confirmar**.

Tallas por defecto (mientras no se confirmen las reales): tenis, sneakers y chanclas 36–44; sandalias 36–42 y 44; tacones 36–40 y 44 (se quitó la 35 y se agregó la 44 por pedido del dueño). La sección **Sneakers** está creada y sale como "Próximamente" hasta que se le asignen referencias (`"categoria": "sneakers"`).

## 1. Imágenes sin referencia en el catálogo original (confianza baja)

Producto con marca visible pero que no aparece en las capturas: confirmar nombre comercial, referencia y precio.

- **IBS-039** · Dior Sandalia de Velcro · Marfil — imagen recibida `producto_08.jpg`
- **IBS-040** · Prada Sandalia Plataforma de Tiras · Negro — imagen recibida `producto_10.jpg`
- **IBS-041** · Chanel Sandalia Acolchada de Velcro · Negro — imagen recibida `producto_20.jpg`

## 2. Coincidencias con un dato por confirmar (confianza media)

- **IBS-005** · Balenciaga Track · Negro / Blanco — Track totalmente negro con cordones de borde blanco; el catalogo original lo lista como 'negro blanco'. Confirmar color.
- **IBS-023** · Gucci Sandalias Maxi GG Canvas · Beige / Azul marino — El catalogo original la llama 'Maxi GG'; en la imagen final el estampado GG se ve de tamano estandar. Confirmar.
- **IBS-042** · Chanel CC Runner · Verde oliva / Plomo / Vino — imagen recibida `producto_41.jpg`. Mismo modelo que IBS-004 (CC Runner plata/blanco) pero en un color que no aparece en el catálogo original. Confirmar referencia y color.

## 3. Coincidencias claras (confianza alta) — solo falta precio y aprobar

- **IBS-008** · Gucci Sandalias GG Supreme Canvas · Beige / Ébano ← Gucci GG Supreme canvas sandalias beige ebano (`IMG_9384.png#1`)
- **IBS-011** · Gucci Rhyton · Blanco ← Gucci Rhyton blanco (`IMG_9383.png#0`)
- **IBS-013** · Louis Vuitton Pool Pillow Comfort · Ébano / Dorado ← Louis Vuitton Pool Pillow Comfort ebano dorado (`IMG_9383.png#2`)
- **IBS-015** · Saint Laurent Tacón Cassandra · Negro ← Saint Laurent Tacon Cassandra negro (`IMG_9382.png#0`)
- **IBS-017** · Louis Vuitton Trainer · Blanco / Verde ← Louis Vuitton Trainer blanco verde (`IMG_9382.png#2`)
- **IBS-018** · Gucci Rhyton · Arena / Rojo / Verde ← Gucci Rhyton arena rojo verde (`IMG_9382.png#3`)
- **IBS-021** · Louis Vuitton Trainer · Blanco / Rojo ← Louis Vuitton Trainer blanco rojo (`IMG_9381.png#2`)
- **IBS-024** · Balenciaga Track · Blanco / Naranja / Gris ← Balenciaga Track blanco naranja gris (`IMG_9380.png#1`)
- **IBS-025** · Balenciaga Track · Blanco ← Balenciaga Track blanco (`IMG_9380.png#2`)
- **IBS-026** · Gucci Sandalias Double G · Arena / Ébano ← Gucci Double G sandalias arena ebano (`IMG_9380.png#3`)
- **IBS-029** · Louis Vuitton Trainer · Blanco / Negro ← Louis Vuitton Trainer blanco negro (`IMG_9379.png#2`)
- **IBS-032** · Gucci Re-Web · Azul / Beige ← Gucci Re-Web azul beige (`IMG_9378.png#1`)
- **IBS-034** · Gucci Slide GG Supreme Angry Cat · Beige / Ébano ← Gucci GG Supreme Angry Cat slide beige ebano (`IMG_9378.png#3`)
- **IBS-037** · Louis Vuitton Skate · Beige / Blanco ← Louis Vuitton Skate beige blanco (`IMG_9377.png#2`)

## 4. Referencias del catálogo original sin imagen final con marca (no publicadas)

Se publicarán al agregar su imagen en `imagenes/productos/`.

- **IBS-001** · Gucci Sandalia Plataforma Angelina · Negro / Blanco
- **IBS-002** · Louis Vuitton Trainer · Negro / Blanco
- **IBS-003** · Off-White Out of Office · Negro / Blanco charol
- **IBS-004** · Chanel CC Runner · Plata / Blanco
- **IBS-006** · Saint Laurent Tacón Opyum · Negro
- **IBS-007** · Gucci Re-Web · Azul / Marfil
- **IBS-009** · Gucci Re-Web · Rojo / Burdeos
- **IBS-010** · Balenciaga Track · Rosa
- **IBS-012** · Louis Vuitton Trainer · Blanco / Azul marino
- **IBS-014** · Gucci Sandalias Maxi GG Canvas · Arena / Ébano
- **IBS-016** · Louis Vuitton Skate · Negro black crystal
- **IBS-019** · Louis Vuitton Skate · Azul
- **IBS-020** · Louis Vuitton Mule plano Lily · Azul
- **IBS-022** · Gucci Sandalias GG Slide · Arena / Ébano
- **IBS-027** · Gucci Slide Web · Negro / Rojo / Verde
- **IBS-028** · Gucci Sandalias GG · Arena / Ébano
- **IBS-030** · Gucci Slide Web · Blanco / Rojo / Verde
- **IBS-031** · Louis Vuitton Trainer · Azul / Blanco
- **IBS-033** · Louis Vuitton Pool Pillow Comfort · Azul / Blanco
- **IBS-035** · Off-White Out of Office · Negro / Blanco
- **IBS-036** · Louis Vuitton Trainer · Negro
- **IBS-038** · Off-White Out of Office · Blanco / Negro

## Para todos los productos

- Precio: pendiente en los 41.
- Tallas: se muestran las tallas por defecto de la categoría (`data/tienda.json`) con el aviso de que la disponibilidad se confirma por WhatsApp. Escribe las tallas reales de cada referencia cuando las tengas.
- Disponibilidad: "Confirmar disponibilidad" en todos. Cámbiala a `disponible` o `agotado`.
- Las referencias `IBS-xxx` son identificadores internos: el catálogo original no muestra códigos de referencia. Puedes reemplazarlas por tus propios códigos en el campo `referencia`.
