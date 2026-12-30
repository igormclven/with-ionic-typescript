export interface GuideSection {
  id: string;
  eyebrow: string;
  title: string;
  toc: string;
  paragraphs: readonly string[];
}

export const GUIDE_SECTIONS: readonly GuideSection[] = [
  {
    id: "arquitectura",
    eyebrow: "01 · Arquitectura",
    title: "Next.js App Router con islas de Ionic",
    toc: "Arquitectura",
    paragraphs: [
      "Ionic 9 se usa como biblioteca de web components con su wrapper oficial de React. Next.js conserva el enrutado, el renderizado estático y la metadata; Ionic aporta los componentes táctiles y los overlays.",
      "No se usa @ionic/react-router: las URLs pertenecen a Next. Las demos que simulan una app viven dentro de un marco de dispositivo con su propio IonPage e IonContent, y las pestañas se resuelven con estado local.",
      "El sitio declara transpilePackages para @ionic/react y @ionic/core y carga los iconos desde ionicons/icons, sin copiar archivos SVG ni usar copy-webpack-plugin.",
    ],
  },
  {
    id: "inicializacion",
    eyebrow: "02 · Inicialización y SSR",
    title: "Por qué Ionic se monta en islas cliente",
    toc: "Inicialización",
    paragraphs: [
      "Ionic registra sus custom elements al importar @ionic/react y Stencil modifica el DOM anfitrión al actualizarlos: añade clases como md e hydrated, roles e incluso inputs ocultos en componentes de formulario. Si esos elementos vienen del HTML de SSR, React detecta el cambio antes de hidratar y rompe la hidratación.",
      "La solución es mantener el HTML estático para la página (header, hero, textos, metadata y footer) y montar las demos Ionic como islas cliente con next/dynamic y ssr:false. IonApp se activa después de la hidratación y los overlays quedan disponibles para las islas.",
      'Aun así, initialize() debe ejecutarse antes de que se monten los primeros componentes Ionic. El módulo ionic-init.ts llama a initialize({ mode: "md" }) y añade la clase ion-ce; el barrel @/components/ionic lo importa antes de reexportar @ionic/react. Sin ese orden, Stencil crea hojas de estilo vacías en los shadow roots.',
      "La galería comprueba que ion-button tenga decenas de reglas en su shadow root; si el orden se rompe, las reglas caen a cero y las pruebas lo detectan.",
    ],
  },
  {
    id: "tema",
    eyebrow: "03 · Tema",
    title: "Tokens propios y variables de Ionic en claro y oscuro",
    toc: "Tema y tokens",
    paragraphs: [
      'Ionic 9 no define --ion-background-color ni --ion-text-color para el tema claro en core.css; solo las paletas oscuras traen valores. El proyecto declara esas variables y toda la rampa de color primario en :root y en [data-theme="dark"].',
      "next-themes controla data-theme con la clave ionic-lab-theme, claro por defecto y sin parpadeo gracias al script anti-FOUC. Las hojas propias de Ionic se importan en layout.tsx y se complementan con globals.css; las variables se aplican en el body para que también las hereden las sombras de Ionic.",
      "El laboratorio permite cambiar la paleta, el radio y la densidad, genera el bloque CSS listo para copiar y guarda la selección en localStorage.",
    ],
  },
  {
    id: "shell",
    eyebrow: "04 · Shell",
    title: "Scroll del documento, marcos de dispositivo y overlays",
    toc: "Shell y scroll",
    paragraphs: [
      "Ionic fija el body y asigna el scroll a IonContent, algo ideal para una app pero incompatible con un sitio con footer, anclas y skip link. En globals.css se devuelve el scroll al documento y se neutraliza la posición absoluta que IonApp recibe como .ion-page.",
      "IonApp sigue en la raíz, montado tras la hidratación, para que useIonToast, IonModal y el resto de overlays tengan su contenedor y respeten el tema. Las demos de app viven dentro de un marco con IonPage e IonContent de altura fija; el resto de la página usa el scroll normal.",
      "Los marcos de dispositivo son decorativos (la barra de estado va con aria-hidden) y su contenido es siempre HTML accesible.",
    ],
  },
  {
    id: "gotchas",
    eyebrow: "05 · Gotchas",
    title: "Siete cosas que conviene saber antes de integrar Ionic con Next",
    toc: "Gotchas",
    paragraphs: [
      "1. Orden de inicialización: initialize() antes de montar los primeros componentes Ionic, o los estilos de los shadow roots quedan vacíos.",
      "2. Variables de tema claro ausentes: hay que declarar --ion-background-color, --ion-text-color y la rampa primaria; sin ellas el fondo queda transparente.",
      "3. SSR e hidratación: Stencil muta clases y DOM ligero al actualizar custom elements. Montar Ionic en islas cliente (ssr: false) y IonApp tras la hidratación evita mismatches; el resto de la página sigue siendo SSG.",
      "4. Modo de plataforma: fijar md; cambiar a ios en caliente con @ionic/react no es fiable porque los wrappers conservan la clase md. Para usar iOS se cambia el modo en el módulo de inicialización y se reconstruye.",
      "5. Peso base: @ionic/react registra todos los componentes en su entrada. El mínimo medido ronda 388 KB transferidos en móvil, así que conviene presupuestar y no añadir dependencias pesadas.",
      "6. Navegación: @ionic/react-router no es necesario con App Router. IonTabBar accede a window/NavContext durante el SSR, así que la demo de pestañas usa IonTabButton en un contenedor local y documenta la limitación.",
      "7. Tailwind sin preflight: el preflight de Tailwind 4 aplica margin: 0 y padding: 0 a todos los elementos, incluidos los custom elements de Ionic, y anula los paddings internos de ion-chip, ion-card-header o ion-item. Importamos solo theme y utilities, con un reset base selectivo que excluye ion-*.",
    ],
  },
  {
    id: "calidad",
    eyebrow: "06 · Calidad",
    title: "Pruebas, accesibilidad y presupuesto",
    toc: "Calidad",
    paragraphs: [
      "La validación combina Vitest para lógica y contenido, Playwright en Chromium, Firefox y WebKit para interacciones reales, axe en claro y oscuro y un presupuesto de transferencia móvil.",
      "Las pruebas comprueban el orden de inicialización (reglas en el shadow root), la persistencia del tema y del laboratorio, el drawer móvil con dialog, las recetas, los overlays y la ausencia de errores de consola.",
      "npm run check ejecuta formato, Oxlint, TypeScript estricto, Vitest y el build de producción; npm run audit debe quedar en cero.",
    ],
  },
] as const;

export interface CodeSnippet {
  id: string;
  title: string;
  language: string;
  code: string;
}

export const GUIDE_SNIPPETS: readonly CodeSnippet[] = [
  {
    id: "next-config",
    title: "next.config.ts",
    language: "ts",
    code: `import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: "standalone",
  transpilePackages: ["@ionic/react", "@ionic/core"],
};

export default nextConfig;`,
  },
  {
    id: "ionic-init",
    title: "src/components/ionic-init.ts",
    language: "ts",
    code: `import { initialize } from "@ionic/core/components";

if (typeof document !== "undefined") {
  document.documentElement.classList.add("ion-ce");
}

initialize({ mode: "md" });

export const IONIC_MODE = "md" as const;`,
  },
  {
    id: "ionic-barrel",
    title: "src/components/ionic.ts",
    language: "ts",
    code: `import "./ionic-init";

export * from "@ionic/react";`,
  },
  {
    id: "islands",
    title: "src/components/islands.tsx (extracto)",
    language: "tsx",
    code: `"use client";

import dynamic from "next/dynamic";

export const ComponentGalleryIsland = dynamic(
  () =>
    import("@/components/catalog/component-gallery").then(
      (mod) => mod.ComponentGallery,
    ),
  { ssr: false, loading: () => <p>Cargando galería…</p> },
);`,
  },
  {
    id: "layout",
    title: "src/app/layout.tsx (extracto)",
    language: "tsx",
    code: `import "@ionic/react/css/core.css";
import "@ionic/react/css/normalize.css";
import "@ionic/react/css/structure.css";
import "@ionic/react/css/typography.css";
import "@ionic/react/css/padding.css";
import "@ionic/react/css/flex-utils.css";
import "@ionic/react/css/display.css";
import "./globals.css";

import { ThemeProvider } from "@/components/providers/theme-provider";
import { SiteShell } from "@/components/providers/site-shell";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO" suppressHydrationWarning>
      <body className={fontVariables}>
        <ThemeProvider>
          <SiteShell>{children}</SiteShell>
        </ThemeProvider>
      </body>
    </html>
  );
}`,
  },
  {
    id: "toast",
    title: "Overlays con hooks",
    language: "tsx",
    code: `"use client";

import { IonButton, useIonToast } from "@/components/ionic";

export function SaveButton() {
  const [presentToast] = useIonToast();

  return (
    <IonButton
      onClick={() =>
        void presentToast({
          message: "Cambios guardados",
          duration: 1800,
          position: "bottom",
        })
      }
    >
      Guardar
    </IonButton>
  );
}`,
  },
  {
    id: "tokens",
    title: "Tema claro y oscuro",
    language: "css",
    code: `:root {
  --ion-background-color: #f7f4ed;
  --ion-background-color-rgb: 247, 244, 237;
  --ion-text-color: #111a2b;
  --ion-text-color-rgb: 17, 26, 43;
  --ion-color-primary: #2447d8;
  --ion-color-primary-rgb: 36, 71, 216;
  --ion-color-primary-contrast: #ffffff;
  --ion-color-primary-shade: #1f3dbe;
  --ion-color-primary-tint: #3a5adc;
}

[data-theme="dark"] {
  --ion-background-color: #0a1120;
  --ion-background-color-rgb: 10, 17, 32;
  --ion-text-color: #f1f5fc;
  --ion-text-color-rgb: 241, 245, 252;
  --ion-color-primary: #8fa6ff;
  --ion-color-primary-contrast: #0a1120;
}`,
  },
] as const;

export interface QualityItem {
  label: string;
  value: string;
}

export const QUALITY_ITEMS: readonly QualityItem[] = [
  { label: "Build", value: "5 rutas SSG + metadata routes, sin errores de consola" },
  {
    label: "Accesibilidad",
    value: "axe 0 en claro y oscuro, skip link, foco visible, reduced motion",
  },
  { label: "Pruebas", value: "Vitest para lógica y Playwright en Chromium, Firefox y WebKit" },
  { label: "Presupuesto", value: "Home móvil ≤ 650 KB, cero peticiones externas" },
  {
    label: "Seguridad",
    value: "Cabeceras nosniff, Referrer-Policy, X-Frame-Options, HSTS en producción",
  },
  { label: "Auditoría", value: "npm audit = 0 vulnerabilidades" },
] as const;
