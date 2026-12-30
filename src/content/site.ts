import type { Route } from "next";

export interface NavItem {
  href: Route;
  label: string;
  description: string;
}

export const SITE = {
  name: "Ionic UI Lab",
  shortName: "Ionic Lab",
  title: "Ionic UI Lab — Next.js 16 + Ionic 9 + TypeScript",
  tagline: "Interfaz táctil, base sólida.",
  description:
    "Ejemplo interactivo de Next.js 16, React 19, Ionic 9 y TypeScript estricto: componentes vivos, recetas, laboratorio de tema y guía de integración con SSR.",
  locale: "es-CO",
  language: "es",
  author: "iGor",
  credit: "© 2026 Ionic UI Lab · Next.js + Ionic · Desarrollado por iGor",
  themeStorageKey: "ionic-lab-theme",
  settingsStorageKey: "ionic-lab-settings",
  repositoryUrl: "https://github.com/igormclven/with-ionic-typescript",
  keywords: [
    "Next.js",
    "React",
    "Ionic",
    "TypeScript",
    "Tailwind CSS",
    "componentes",
    "SSR",
    "ejemplo",
  ],
} as const;

export const NAV_LINKS: readonly NavItem[] = [
  {
    href: "/",
    label: "Inicio",
    description: "Presentación del laboratorio y demo viva.",
  },
  {
    href: "/componentes",
    label: "Componentes",
    description: "Galería de más de 25 componentes Ionic con estado real.",
  },
  {
    href: "/recetas",
    label: "Recetas",
    description: "Tres patrones de interfaz móvil explicados paso a paso.",
  },
  {
    href: "/laboratorio",
    label: "Laboratorio",
    description: "Estudio de tema con paletas, radios y CSS generado.",
  },
  {
    href: "/como-funciona",
    label: "Cómo funciona",
    description: "Integración de Ionic 9 con Next.js 16 y sus gotchas.",
  },
];

export const FOOTER_LINKS: readonly NavItem[] = NAV_LINKS;
