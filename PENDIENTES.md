# Santos3D · 3dsantos.com · Lo que falta

Todo se edita en **assets/js/products.js**. Si cambias `null` por un enlace, el botón aparece solo.

## Enlaces de compra
| Producto | Qué falta | Dónde se pone |
|---|---|---|
| Güiro de Puerto Rico | Enlace de Cults3D (archivo 3MF) | `offers.digital.cults3d` |
| Güiro de Puerto Rico | Enlace de Amazon (solo si lo vendes impreso) | `offers.physical.amazon` |
| Güiro de Panamá | Decidir si es archivo digital, físico o ambos, y su enlace | `types` y `offers` |
| Conga portalatas de Puerto Rico | Enlace de Amazon del producto físico | `offers.physical.amazon` |
| Conga de México | Enlace de Amazon del producto físico | `offers.physical.amazon` |

## Fotos y video (archivos originales: JPG, PNG o MP4)
- **Güiro de Panamá:** de 3 a 4 fotos reales (frente, tres cuartos, lateral y desde arriba) y su video si existe.
- **Conga portalatas de Puerto Rico:** de 3 a 4 fotos reales.
- **Güiro de Puerto Rico:** fotos de la pieza impresa. Ahora solo hay render, medidas y captura del laminador.

## Medidas
- Conga de México, Conga de Puerto Rico y Güiro de Panamá: alto y diámetro reales, en mm. Sin estos datos la ficha no muestra medidas.

## Canales de contacto
Llenar en `SANTOS3D_SITE.contact`:
- `phone`: tu número con código de país, por ejemplo `"+1 718 555 0123"`. Con ese dato aparecen los botones de WhatsApp y de Llamar.
- `whatsapp`: solo si tu WhatsApp es otro número.
- Instagram, TikTok, Facebook, correo y tienda de Amazon.

## Publicar el dominio
1. Subir el contenido de esta carpeta a un hosting estático. Sirven el Webspace de IONOS, Cloudflare Pages o Netlify.
2. En IONOS, apuntar los DNS de 3dsantos.com (registro A o CNAME) al hosting. Hoy apunta a la página de estacionamiento de IONOS (2.57.91.91).
3. Activar SSL (https).
