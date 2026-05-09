## Mejoras de SEO propuestas para Chill AI

Tras revisar `index.html`, `robots.txt`, `Index.tsx` y componentes, ya tienes una base sólida (title, meta description, Open Graph, Twitter Card, JSON-LD de ProfessionalService y FAQPage, lang="es", canonical). Estas son las mejoras pendientes, ordenadas por impacto:

### 1. Indexación y descubrimiento
- **Crear `public/sitemap.xml`** con la home y las páginas legales (`/privacidad.html`, `/aviso-legal.html`, `/cookies.html`).
- **Mejorar `public/robots.txt`** añadiendo la línea `Sitemap: https://www.chillai.digital/sitemap.xml` y consolidando reglas (un solo bloque `User-agent: *`).
- **Añadir `public/site.webmanifest`** + iconos (`apple-touch-icon`, favicons 192/512) para PWA básica y mejor presentación en móvil.

### 2. Metadatos adicionales en `<head>`
- `<meta name="robots" content="index, follow, max-image-preview:large">` para permitir miniaturas grandes en Google Discover.
- `<meta name="theme-color" content="#051C3E">` (color de marca).
- `<meta name="geo.region">` y `keywords` semánticas (uso moderado).
- `hreflang="es"` self-referencing y `og:locale:alternate` si en el futuro hay otros idiomas.

### 3. Datos estructurados extra (JSON-LD)
- **Organization** con `sameAs` (LinkedIn, Instagram, etc.) y `contactPoint` (email, idiomas).
- **WebSite** con `potentialAction` SearchAction (si aplica) y `inLanguage`.
- **BreadcrumbList** para la home.
- **Service** individual por cada producto (Chill Chat, Chill Call, Pack) con `provider`, `areaServed`, `offers`.
- **AggregateRating / Review** si tienes testimonios reales (requiere datos verídicos).

### 4. Contenido y semántica HTML (`Index.tsx`)
- Verificar **un único `<h1>`** y jerarquía correcta `<h2>` → `<h3>` por sección (Servicios, FAQ, Contacto).
- Convertir secciones en `<section aria-labelledby="...">` con `id` para anclas internas.
- Añadir **FAQ visible** que coincida 1:1 con el JSON-LD FAQPage (Google penaliza FAQs que no aparecen en pantalla).
- Texto enriquecido con palabras clave long-tail: "chatbot WhatsApp pymes", "agente de voz IA español", "automatización atención al cliente 24/7".

### 5. Imágenes y rendimiento (Core Web Vitals)
- Auditar todas las `<img>`: `alt` descriptivo con keyword, `width`/`height` explícitos para evitar CLS, `loading="lazy"` excepto la imagen LCP, `decoding="async"`.
- Servir imágenes desde dominios optimizados o convertir el logo de `i.postimg.cc` a un asset local en WebP/AVIF.
- **Preload del LCP** (logo o imagen hero): `<link rel="preload" as="image" href="...">`.
- **Preconnect** a dominios externos: `googletagmanager.com`, `i.postimg.cc`, webhook n8n.
- Cargar GTM/GA con `defer` o tras interacción para mejorar TBT.

### 6. Accesibilidad (impacto SEO indirecto)
- `aria-label` en todos los CTA y botones flotantes (chat, contacto).
- Contraste AA en textos sobre `#051C3E` y acentos `#FFD700`.
- `<a>` legales con texto descriptivo (ya OK) y `rel="noopener"` (ya OK).

### 7. Footer / enlaces internos
- Añadir enlaces internos a anclas (`#servicios`, `#faq`, `#contacto`) en el footer para reforzar arquitectura.
- Microdato `Organization` también dentro del footer (opcional con `itemscope`).

### 8. Verificación y monitorización (acción del usuario)
- Dar de alta el sitio en **Google Search Console** y **Bing Webmaster** (subir sitemap).
- Añadir `<meta name="google-site-verification" content="...">` cuando tengas el código.

---

### Detalles técnicos de implementación

Archivos a tocar:
- `public/sitemap.xml` (nuevo)
- `public/robots.txt` (editar)
- `public/site.webmanifest` (nuevo, opcional)
- `index.html` (meta extra, preconnect, preload, JSON-LD Organization/WebSite/Breadcrumb/Service)
- `src/pages/Index.tsx` (jerarquía heading, `<section>` semánticas, FAQ visible, alt/aria)
- `src/components/Footer.tsx` (enlaces internos)
- `src/components/FloatingChatButton.tsx` y `ContactPopup.tsx` (aria-label)

### Pregunta antes de implementar
¿Quieres que aplique **todo el paquete** o prefieres priorizar un subconjunto? Sugerencia de fases:
- **Fase 1 (alto impacto, rápido):** sitemap.xml, robots.txt, JSON-LD Organization/WebSite, preconnect, alt/aria, FAQ visible.
- **Fase 2:** webmanifest, Service JSON-LD por producto, optimización de imágenes y LCP.
- **Fase 3:** verificación Search Console y datos de reviews reales.
