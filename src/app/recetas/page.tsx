import type { Metadata } from "next";
import type { ReactElement } from "react";

import { RecipesViewIsland } from "@/components/islands";
import { PageHeader } from "@/components/ui/page-header";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Recetas",
  description:
    "Tres patrones interactivos con Ionic y React: lista de equipaje con swipe y reordenado, explorador con búsqueda y modal, y panel de ajustes con confirmación.",
  path: "/recetas",
});

export default function RecetasPage(): ReactElement {
  return (
    <>
      <PageHeader
        eyebrow="Patrones de interfaz"
        title="Recetas completas, no piezas sueltas."
        description="Tres patrones de app móvil resueltos de principio a fin: estado local, eventos de Ionic, formularios controlados y overlays de confirmación. Cada receta incluye su código TSX desplegable."
        crumbs={[{ label: "Inicio", href: "/" }, { label: "Recetas" }]}
        meta={
          <>
            <span className="tag tag-primary">3 recetas</span>
            <span className="tag">Código TSX incluido</span>
            <span className="tag tag-mint">Estado local</span>
          </>
        }
      />
      <RecipesViewIsland />
    </>
  );
}
