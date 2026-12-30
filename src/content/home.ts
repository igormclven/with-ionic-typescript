export interface HomeStat {
  value: string;
  label: string;
}

export const HOME_STATS: readonly HomeStat[] = [
  { value: "25+", label: "componentes Ionic vivos" },
  { value: "5", label: "rutas estáticas" },
  { value: "0", label: "peticiones externas" },
  { value: "100%", label: "TypeScript estricto" },
] as const;

export interface ExploreCard {
  href: "/componentes" | "/recetas" | "/laboratorio" | "/como-funciona";
  index: string;
  title: string;
  description: string;
  meta: string;
}

export const EXPLORE_CARDS: readonly ExploreCard[] = [
  {
    href: "/componentes",
    index: "01",
    title: "Galería de componentes",
    description:
      "Botones, campos, listas, acordeones, modales y más de 25 componentes Ionic con estado real y eventos tipados.",
    meta: "4 grupos · 27 demos",
  },
  {
    href: "/recetas",
    index: "02",
    title: "Recetas interactivas",
    description:
      "Tres patrones de app móvil resueltos: lista de equipaje, explorador con búsqueda y panel de ajustes.",
    meta: "3 recetas · código TSX",
  },
  {
    href: "/laboratorio",
    index: "03",
    title: "Laboratorio de tema",
    description:
      "Cambia paleta, radio y densidad, observa el resultado en un marco de dispositivo y copia las variables CSS.",
    meta: "4 paletas · CSS copiable",
  },
  {
    href: "/como-funciona",
    index: "04",
    title: "Cómo funciona",
    description:
      "La integración de Next.js 16 con Ionic 9 explicada con código real, decisiones y los errores que conviene evitar.",
    meta: "Guía · gotchas de SSR",
  },
] as const;

export interface StackItem {
  label: string;
  detail: string;
}

export const STACK_ITEMS: readonly StackItem[] = [
  { label: "Next.js 16.5", detail: "App Router · Turbopack · SSG" },
  { label: "React 19.3", detail: "Server + Client Components" },
  { label: "Ionic 9.1", detail: "@ionic/react + @ionic/core" },
  { label: "TypeScript 7.1", detail: "strict + noUncheckedIndexedAccess" },
  { label: "Tailwind CSS 4.3", detail: "Tokens CSS-first" },
  { label: "Node 26.15", detail: "npm 12.2 · standalone" },
] as const;

export const HOME_HIGHLIGHTS: readonly string[] = [
  "Islas cliente para Ionic: el HTML de la página es estático y los componentes táctiles se montan sin mismatches de hidratación.",
  "Inicialización de Ionic antes de montar los primeros elementos para que los estilos de sus shadow roots no queden vacíos.",
  "Variables de tema claro y oscuro propias, mapeadas a los tokens de Ionic y verificadas con axe.",
  "Iconos desde ionicons/icons incrustados en el HTML: sin copiar 1.357 SVG ni configurar webpack.",
  "Marco de dispositivo con IonContent aislado para que el sitio mantenga scroll, SEO y navegación Next.",
] as const;
