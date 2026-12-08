# Tu Bakery — guía para Claude Code

Web de una sola página para **Tu Bakery** (café de especialidad y panadería artesanal en Lima).
Sitio estático, sin build ni dependencias: HTML + CSS + JS vanilla. Se publica con **GitHub Pages** desde la rama `main` (carpeta raíz).

## Estructura
| Archivo | Qué contiene |
|---|---|
| `index.html` | Estructura y secciones: hero, historia, carta, del horno, quiz, espacio, encargos, galería, visítanos, footer, modal, drawer de pedido, lightbox |
| `data.js` | **Todo el contenido editable**: marca, WhatsApp, dirección, horarios, categorías, carta (productos/precios/fotos), horneadas, galería, fotos de ambiente (`scenes`), FAQ |
| `app.js` | Lógica: carga de imágenes, estado abierto/cerrado (hora de Lima), carta con filtros y búsqueda, carrito (localStorage), pedido y cotización por WhatsApp, quiz, galería con lightbox, contadores, parallax |
| `styles.css` | Estilos. Variables de marca en `:root` (colores, tipografías Instrument Serif + DM Sans) |
| `assets/img/` | Fotos propias del cliente (opcional) |

## Reglas
- El contenido se cambia en `data.js`, no en el HTML.
- Fotos: cada item tiene `fb` (id de Unsplash). Para una foto propia, súbela a `assets/img/` y añade `img: 'assets/img/archivo.jpg'` al item (tiene prioridad).
- Mantener sin dependencias ni paso de build. Nada de frameworks.
- Todo texto visible en español (Perú). Precios en soles `S/` con IGV.
- Respetar `prefers-reduced-motion` y accesibilidad (aria-labels, foco visible).
- Probar en móvil (≤900px) y escritorio. Verificar consola sin errores.
- Después de cambiar algo: `git add -A && git commit -m "..." && git push` → GitHub Pages se actualiza en ~1 min.

## Datos pendientes del cliente (marcados `[Supuesto]` en data.js)
- `brand.whatsapp` (número real con 51…), `brand.address`, `brand.mapsQuery`, `brand.instagram`
- Horarios reales, carta y precios reales, fotos propias del local

## Previsualizar en local
```bash
python3 -m http.server 8000   # abrir http://localhost:8000
```

## Ideas de siguientes pasos
- Fotos propias del local en `assets/img/` (mejor rendimiento y autenticidad)
- Dominio propio (CNAME) para GitHub Pages
- Pasarela de pago (Culqi / Mercado Pago) o integración con Shopify
- Google Analytics / Meta Pixel para medir pedidos por WhatsApp
- Versión en inglés para turistas
