import type { Route } from "next";

export const ROUTES = {
  home: "/",
  components: "/componentes",
  recipes: "/recetas",
  lab: "/laboratorio",
  guide: "/como-funciona",
} as const;

export function toRoute(href: string): Route {
  return href as Route;
}
