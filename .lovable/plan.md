## Qué pulir antes de pasar a Fase 3b (blog)

Fase 3a dejó la base montada (3 páginas de servicio, SEO component, sitemap, defer GTM). Antes de invertir tiempo en blog, hay que cerrar estos puntos pendientes que **bloquean indexación o rendimiento real**. Si no, el blog se publicaría sobre una base con fugas.

---

### 1. Favicons reales (bloqueante para PWA / móvil)
- Hoy el `site.webmanifest` apunta a `favicon.jpg` con `sizes: "192x192 512x512"` pero el archivo real probablemente no tiene esas dimensiones.
- Generar `favicon-192.png`, `favicon-512.png`, `apple-touch-icon.png` (180x180) y `favicon.ico`.
- Actualizar `index.html` y `site.webmanifest` con los assets correctos.

### 2. Logo local en WebP (Core Web Vitals + LCP)
- El logo se sirve desde `i.postimg.cc` → dependencia externa, sin control de caché.
- Bajarlo a `src/assets/`, convertir a WebP, importarlo en componentes y en el `og:image`/JSON-LD.
- Eliminar el `preconnect` y `preload` a postimg de `index.html`.

### 3. Imágenes con `width` / `height` y `alt` descriptivo
- Auditar todas las `<img>` en `Index.tsx`, `ServicePageLayout.tsx`, `Footer.tsx` y popups.
- Añadir atributos explícitos (evita CLS).
- `alt` con keywords reales, no genérico.

### 4. Coherencia FAQ visible ↔ FAQPage JSON-LD
- El JSON-LD de `index.html` tiene 6 preguntas hardcoded.
- Verificar que el FAQ que se ve en pantalla coincide al 100% (Google penaliza JSON-LD que no refleja el contenido visible).
- Si difiere, sincronizar.

### 5. SEO de la 404
- `NotFound.tsx` debería devolver `noindex` vía `<SEO noIndex />` para no contaminar el índice.

### 6. Header/nav con enlaces internos a las nuevas páginas de servicio
- Hoy el menú apunta a anclas (`#services`, `#contact`).
- Añadir links reales a `/chatbot-whatsapp`, `/agente-voz-ia`, `/automatizacion-ia-pymes` (mínimo desde el footer ya está, pero el header refuerza arquitectura interna y reparte autoridad).

### 7. Breadcrumbs visibles + JSON-LD en páginas de servicio
- Cada `/servicio/*` debería tener un breadcrumb visual (Inicio › Servicios › Chatbot WhatsApp) y su `BreadcrumbList` JSON-LD.
- Es un rich result que Google muestra directamente en SERP.

### 8. Open Graph image dedicada (1200x630)
- Hoy se usa el logo cuadrado como `og:image`. Para compartir en redes/WhatsApp queda mal.
- Generar una imagen 1200x630 con branding y guardarla local. Usarla como default en `SEO.tsx`.

### 9. Verificación en Search Console (acción del usuario, pero con preparación técnica)
- Añadir placeholder `<meta name="google-site-verification" content="" />` listo para pegar el código cuando lo tengas.
- Confirmar que `sitemap.xml` y `robots.txt` responden bien tras publicar.

### 10. Lighthouse / PageSpeed pre-blog
- Ejecutar audit móvil y dejar resuelto cualquier rojo (LCP, CLS, accesibilidad de contraste, labels en formularios del ContactPopup/ChatPopup).
- Sin esto, sumar páginas de blog solo amplifica problemas existentes.

---

### Orden propuesto de ejecución
1. (1) + (2) Favicons + logo local WebP — base de assets.
2. (3) + (4) Auditoría de `<img>` y FAQ ↔ JSON-LD.
3. (5) + (6) + (7) noindex en 404, links de header, breadcrumbs.
4. (8) OG image 1200x630.
5. (9) + (10) Placeholder Search Console + Lighthouse final.

Tras esto, Fase 3b (blog) parte de una base limpia.

---

### Preguntas antes de implementar

1. ¿Lanzo los **10 puntos** o prefieres priorizar solo los bloqueantes (1, 2, 4, 7, 10)?
2. La OG image 1200x630, ¿la genero yo con IA con tu branding o tienes una preferida?
3. ¿Quieres que el header desktop muestre un **dropdown "Servicios"** con las 3 páginas, o basta con el footer?
