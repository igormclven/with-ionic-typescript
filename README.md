# Ionic UI Lab

Ejemplo interactivo y mantenible de **Next.js 16 + React 19 + Ionic 9 + TypeScript**. El repositorio original (2022) era el ejemplo mínimo `with-ionic-typescript` de Vercel: una sola página con ocho tarjetas repetidas de un gato, Ionic 5, `copy-webpack-plugin` para copiar 1.357 SVG de Ionicons y un README de plantilla.

Esta versión lo reconstruye como un laboratorio de interfaz móvil con identidad propia (**«Estación táctil»**), cinco rutas en español, componentes Ionic vivos, tres recetas interactivas, un estudio de tema con CSS copiable y una guía de integración con los problemas reales de combinar Ionic con el App Router.

## Stack

- **Next.js 16.5.3** — App Router, Turbopack, SSG para todas las rutas y `output: "standalone"`.
- **React 19.3.1** y **React DOM 19.3.1**.
- **TypeScript 7.1.2** estricto (`strict`, `noUncheckedIndexedAccess`, `noUnusedLocals`, `noUnusedParameters`).
- **Ionic 9.1.2** — `@ionic/react`, `@ionic/core` e `ionicons` 8.1.1 (iconos SVG inline desde `ionicons/icons`; sin `@ionic/react-router`, sin `copy-webpack-plugin`, sin `ionic.d.ts`, sin `public/svg`).
- **Tailwind CSS 4.3.5** CSS-first con tokens semánticos para tema claro y oscuro; sin Bootstrap, jQuery ni Sass.
- **next-themes 0.4.6** — claro por defecto, oscuro y sistema; clave `ionic-lab-theme`; script anti-FOUC.
- **clsx 2.1.1** + **tailwind-merge 3.7.3**.
- **Fuentes locales** con `next/font/local` y licencias OFL en `src/fonts/licenses/`: **Plus Jakarta Sans** (variable 200–800) y **JetBrains Mono** (variable 100–800). Sin Google Fonts.
- **Calidad:** Oxlint 1.100.0, Oxfmt 0.85.0, Vitest 5.1.2, Testing Library, Playwright 1.66.1, `@axe-core/playwright` 4.14.1 y `sharp` 0.35.6.
- **Node.js 26.15.1** y **npm 12.2.3** (`package-lock.json` versionado).
- **Sin backend, base de datos, CMS, cookies, analítica ni peticiones externas.** Tampoco usa `@ionic/react-router`, `copy-webpack-plugin`, `ionic.d.ts`, Bootstrap, jQuery, Sass, `public/svg` ni archivos SVG de Ionicons copiados.

## Rutas

| Ruta                  | Descripción                                                                                                                                                                                                                                                                                                                                                                                                  |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/`                   | Home editorial con hero, marco de dispositivo con demo viva (segmento Hoy/Ruta/Ajustes, progreso, checkboxes, toast), cifras, tarjetas a las cuatro secciones, bloque «Bajo el capó» con el stack y snippet de `ionic-init.ts`, y CTA final.                                                                                                                                                                 |
| `/componentes`        | Galería de **27 demos** en cuatro grupos filtrables: Controles (botones, campos, buscador, toggles, checkbox, radio, rango, selector, chips, progreso y spinner), Estructura (tarjetas, listas, acordeón, avatares, insignias, miniaturas, cuadrícula, esqueletos), Superposiciones (toast, alerta, action sheet, modal, popover, loading) y Navegación (segmento, botones de pestaña, migas, enlaces Next). |
| `/recetas`            | Tres patrones completos con marco de dispositivo, explicación, viñetas y código TSX desplegable: **Lista de equipaje** (añadir, marcar, eliminar, deshacer, reordenar, restablecer), **Explorar** (buscador, segmento, chips, estado vacío, modal de detalle) y **Ajustes** (toggles, checkbox, select, rango, radio, alerta de confirmación y toast).                                                       |
| `/laboratorio`        | Estudio de tema: cuatro paletas (Cobalto, Mandarina, Menta, Uva), radio de 8 a 24 px, densidad cómoda/compacta, apariencia claro/oscuro/sistema, vista previa en marco de dispositivo, CSS generado con la rampa primaria de Ionic para claro y oscuro, copiar, restablecer y persistencia en `ionic-lab-settings`.                                                                                          |
| `/como-funciona`      | Guía de integración en seis secciones: arquitectura de islas, inicialización y SSR, tema y tokens, shell y scroll, gotchas, calidad; más siete fragmentos de código copiables.                                                                                                                                                                                                                               |
| `not-found` / `error` | 404 y error de marca con navegación de regreso.                                                                                                                                                                                                                                                                                                                                                              |
| Metadata routes       | `robots.txt`, `sitemap.xml` (5 rutas), `manifest.webmanifest`, `icon.svg`, `apple-icon.png`, `favicon.ico`, `og-image.png` 1200×630.                                                                                                                                                                                                                                                                         |

### Redirecciones y rutas

No hay redirecciones: las rutas antiguas de Pages Router no existían en el ejemplo original (solo `/`). Cualquier ruta desconocida responde 404.

## Inicio rápido

Requisitos: Node.js 26.15.1 y npm 12.2.3.

```bash
npm ci
npm run dev
```

Abre `http://localhost:3000`.

### Scripts

```bash
npm run dev            # desarrollo con Turbopack
npm run build          # build de producción (SSG)
npm run start          # servir el build en local (ver nota de standalone)
npm run typecheck      # next typegen && tsc --noEmit
npm run lint           # Oxlint
npm run format         # Oxfmt --write
npm run format:check   # Oxfmt --check
npm run test           # Vitest: 45 pruebas en 9 archivos
npm run test:watch     # Vitest en modo watch
npm run test:e2e       # Playwright: 50 casos en Chromium, Firefox y WebKit
npm run audit          # npm audit --audit-level=moderate
npm run check          # formato + lint + tipos + tests + build
```

> El `playwright.config.ts` usa el puerto `3105` y `http://127.0.0.1:3105` para no chocar con otros servidores locales. En esta máquina WebKit necesita `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1`:
>
> ```bash
> PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1 npm run test:e2e
> ```

## Arquitectura

```text
src/
├── app/
│   ├── layout.tsx                 # fuentes, CSS de Ionic + globals, metadata, JSON-LD, ThemeProvider, SiteShell
│   ├── page.tsx                   # home
│   ├── globals.css                # Tailwind 4, tokens claro/oscuro, variables Ionic, componentes y utilidades
│   ├── componentes/page.tsx · recetas/page.tsx · laboratorio/page.tsx · como-funciona/page.tsx
│   ├── not-found.tsx · error.tsx
│   ├── robots.ts · sitemap.ts · manifest.ts
│   └── icon.svg · apple-icon.png
├── components/
│   ├── ionic-init.ts              # initialize({mode:'md'}) + clase ion-ce como efecto lateral
│   ├── ionic.ts                   # barrel: import './ionic-init'; export * from '@ionic/react'
│   ├── islands.tsx                # islas cliente (next/dynamic ssr:false) para las demos Ionic
│   ├── providers/                 # ThemeProvider, SiteShell (IonApp tras hidratar)
│   ├── layout/                    # SiteHeader con drawer <dialog>, SiteFooter, ThemeToggle
│   ├── device/                    # DeviceFrame
│   ├── home/                      # HomeHero, HomeDevicePreview, StatsStrip, ExploreGrid, HomeHighlights, HomeCta
│   ├── catalog/                   # ComponentGallery + demos de controles, estructura, overlays y navegación
│   ├── recipes/                   # RecipesView, PackingList, ExploreDemo, SettingsDemo
│   ├── lab/                       # LabStudio
│   └── ui/                        # BrandMark, Glyph, PageHeader, Breadcrumbs, CodeBlock
├── content/                       # site, home, components, demos, recipes, guide, lab, types
├── lib/                           # site, seo, routes, collection, utils
└── fonts/                         # Plus Jakarta Sans + JetBrains Mono WOFF2 + licencias OFL
public/
├── brand/                         # mark.svg, logo.svg, logo-light.svg
├── icons/                         # icon-192.png, icon-512.png
├── favicon.ico · og-image.png     # 1200×630
scripts/
└── generate-brand-assets.mjs      # regenera logos, iconos, favicon y OG
tests/ · e2e/ · docs/DEPLOYMENT.md · Dockerfile · vercel.json · .github/workflows/ci.yml
```

### Integración de Ionic con Next.js: decisiones clave

1. **Islas cliente para Ionic.** Stencil modifica el DOM anfitrión al actualizar custom elements (añade clases `md`/`hydrated`, roles e incluso inputs ocultos en formularios). Si esos elementos vienen del HTML de SSR, React 19 detecta el cambio antes de hidratar y falla la hidratación. Las demos Ionic se montan con `next/dynamic(..., { ssr: false })` desde `src/components/islands.tsx`; el resto de la página (header, hero, textos, footer, metadata) sigue siendo HTML estático.
2. **`IonApp` tras la hidratación.** `SiteShell` monta `IonApp` solo después de `useEffect`, para que los overlays (`useIonToast`, `useIonAlert`, `IonModal`, etc.) tengan su contenedor sin afectar al HTML inicial.
3. **Inicialización antes de montar.** `src/components/ionic-init.ts` llama `initialize({ mode: "md" })` y añade `ion-ce`; el barrel `@/components/ionic` lo importa antes de reexportar `@ionic/react`. Sin ese orden, Stencil crea hojas de estilo vacías en los shadow roots (0 reglas) y los componentes se ven sin estilos. Los tests E2E verifican que `ion-button` tenga decenas de reglas y `ion-card` al menos 4.
4. **Variables de tema claras y oscuras.** Ionic 9 no define `--ion-background-color` ni `--ion-text-color` para tema claro en `core.css`. `globals.css` declara la paleta completa, la rampa de color primario y los pasos `--ion-text-color-step-*`/`--ion-background-color-step-*` para que los componentes Ionic usen el tema propio.
5. **Scroll del documento.** Ionic fija el `body` y asigna el scroll a `IonContent`. Aquí se devuelve el scroll al documento (`body` estático, `ion-app` estático con `!important`) y las demos de app usan `IonPage` + `IonHeader` + `IonContent` dentro de un marco de altura fija con scroll interno.
6. **Iconos inline.** `Glyph` convierte los SVG de `ionicons/icons` en SVG React accesibles (`aria-hidden`), sin copiar 1.357 archivos ni usar `copy-webpack-plugin`.
7. **Sin `@ionic/react-router`.** Next.js gestiona las URLs; las demos de navegación usan estado local. `IonTabBar` accede a `window` y a `NavContext` durante el SSR, por lo que la demo de pestañas usa `IonTabButton` en un contenedor local y se documenta la limitación.
8. **Modo `md` fijo.** Cambiar a `ios` en caliente con `@ionic/react` no es fiable (los wrappers conservan la clase `md`); para usar iOS se cambia el modo en `ionic-init.ts` y se reconstruye.
9. **Tailwind sin preflight.** El preflight de Tailwind 4 aplica `margin: 0; padding: 0; border: 0` a todos los elementos, incluidos los custom elements de Ionic, y anula los paddings internos de `ion-chip`, `ion-card-header`, `ion-item`, `ion-thumbnail`, etc. `globals.css` importa solo `tailwindcss/theme.css` y `tailwindcss/utilities.css` y aplica un reset base selectivo con `:where(...)` que no toca etiquetas `ion-*`.

### Contenido editable

- `src/content/site.ts`: nombre, título, descripción, crédito, claves de almacenamiento y navegación.
- `src/content/home.ts`, `components.ts`, `demos.ts`, `recipes.ts`, `guide.ts`, `lab.ts`: textos, catálogo de demos, datos de ejemplo, recetas, guía y paletas.
- La lógica del laboratorio (`parseLabSettings`, `normalizeRadius`, `buildRamp`, `generateThemeCss`, etc.) vive en `src/content/lab.ts`.
- `src/content/recipes.ts` incluye el código TSX mostrado en cada receta; si cambias el componente, actualiza el snippet.
- Los activos de marca se regeneran con `node scripts/generate-brand-assets.mjs` (requiere las fuentes locales y los paquetes `sharp` y `playwright`).

### Decisiones de contenido y datos

- **Tema:** claro por defecto con oscuro y sistema disponibles; `next-themes` con `data-theme` y clave `ionic-lab-theme`.
- **Laboratorio:** paletas Cobalto, Mandarina, Menta y Uva; radio 8–24 px; densidad cómoda (factor 1) o compacta (0,82); CSS generado con rampas claro/oscuro; persistencia en `ionic-lab-settings`; botón de copiar con confirmación visual.
- **Accesibilidad:** `lang="es-CO"`, skip link, un solo `<h1>` por página, foco visible, drawer móvil con `<dialog>` (Escape, backdrop, restauración de foco), filtros con `aria-pressed`, contadores con `aria-live`, contraste AA en claro y oscuro, `prefers-reduced-motion`.
- **SEO:** metadata por ruta con canonical, Open Graph y Twitter; OG 1200×630; `manifest.webmanifest`; `robots.txt`; `sitemap.xml` con 5 URLs; JSON-LD `WebSite` + `WebApplication` en todas las rutas.
- **Sin cookies, analítica, iframes, fuentes remotas ni peticiones a terceros.** Los únicos enlaces salientes son referencias a Next.js, Ionic y el repositorio.
- **Créditos:** `© 2026 Ionic UI Lab · Next.js + Ionic · Desarrollado por iGor`. No se añadió `LICENSE` nuevo porque el repositorio original no lo tenía; las licencias OFL de las fuentes están en `src/fonts/licenses/`.
- **Ionic y Next.js son marcas de sus respectivos titulares**; este es un ejemplo comunitario sin afiliación.

### Dependencias y overrides

`@ionic/react@9.1.2` depende de `@stencil/react-output-target@1.9.0` → `html-react-parser@5.2.17` → `html-dom-parser@5.1.8` → `htmlparser2@10.1.0` → `domutils@3.2.2`. `domutils@3.2.2` tiene avisos de seguridad (CPU/call stack con documentos anidados); el `package.json` incluye:

```json
"overrides": {
  "domutils": "4.1.2"
}
```

Con el override, `npm audit --audit-level=moderate` queda en **0 vulnerabilidades**. Si una futura versión de `@ionic/react` actualiza la cadena, revisa si el override sigue siendo necesario.

## Accesibilidad, SEO y rendimiento

- **Accesibilidad:** axe **0 violaciones** en las 5 rutas + 404, en tema claro y oscuro (12 análisis), y también con el modal abierto (13 análisis por navegador). Verificado en Chromium, Firefox y WebKit.
- **SEO:** títulos y descripciones únicos, canonical con `NEXT_PUBLIC_SITE_URL`, Open Graph/Twitter, OG 1200×630, `manifest`, `robots`, `sitemap` y JSON-LD.
- **Cabeceras de seguridad:** `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options` y HSTS en producción; `poweredByHeader: false`.
- **Presupuesto medido** en build de producción (móvil 390×844, Chromium, `transferSize` real): home **527 KB** en 27 peticiones (0 externas), por debajo del objetivo de 650 KB. El mínimo de Ionic React ronda 388 KB; el resto es CSS propio, fuentes y la isla de la demo. `public/` pesa **88 KB** y `.next/static` ~2,2 MB en total para todas las rutas.
- **Pruebas unitarias:** Vitest 45 pruebas en 9 archivos (contenido, laboratorio y generador CSS, utilidades, UI base, CodeBlock, cabecera/drawer, recetas con mocks de Ionic, islas y persistencia).
- **Pruebas E2E:** Playwright 50 casos × 3 navegadores = 150 ejecuciones, con **148 superadas y 2 omitidas** intencionales (presupuesto solo en Chromium). Cubren metadata y JSON-LD de las 5 rutas, 404, sitemap/robots/manifest/assets/cabeceras, navegación activa, skip link, drawer móvil, tema y persistencia, estilos Ionic inicializados y scroll de documento, filtros de componentes, cada grupo de demos, overlays, recetas, laboratorio (paleta/radio/densidad/tema/copiar/persistencia/reset), guía, overflow en 360/390/768/1440, cero peticiones externas, presupuesto móvil y axe en claro/oscuro y con modal abierto.
- **CI:** `.github/workflows/ci.yml` ejecuta Node 26, `npm ci`, `npm run check` y Playwright en Chromium. Los tres navegadores se validan en local.

## Variables de entorno y despliegue

```bash
NEXT_PUBLIC_SITE_URL=https://tu-dominio.example
```

Se evalúa **en build** porque todas las páginas son estáticas; si no se define, se usa `https://with-ionic-typescript.vercel.app` como placeholder configurable. No hay secretos ni otras variables.

El proyecto incluye `Dockerfile` multi-stage con Node 26 y salida standalone (acepta `--build-arg NEXT_PUBLIC_SITE_URL=...`), `.dockerignore`, `vercel.json` y `docs/DEPLOYMENT.md` con instrucciones para Vercel, Docker, Azure Container Apps, servidor standalone local y comprobaciones posteriores al despliegue.

## Pendientes y notas

- El ejemplo no tiene backend ni persistencia remota: las recetas y el laboratorio guardan estado en el navegador.
- `npm audit` = 0 con el override de `domutils`; revisar al actualizar `@ionic/react`.
- No se añadió `LICENSE` nuevo; si quieres publicar el ejemplo como plantilla reutilizable, añade MIT o la licencia que prefieras.
