import type { Metadata } from "next";
import type { ReactElement } from "react";

import { ComponentGalleryIsland } from "@/components/islands";
import { PageHeader } from "@/components/ui/page-header";
import { COMPONENT_GROUPS, TOTAL_COMPONENT_DEMOS } from "@/content/components";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Componentes",
  description:
    "Galería viva de más de 25 componentes Ionic 9 con React 19: controles, estructura, superposiciones y navegación.",
  path: "/componentes",
});

export default function ComponentesPage(): ReactElement {
  return (
    <>
      <PageHeader
        eyebrow="Galería viva"
        title="Componentes que se pueden tocar."
        description="Más de 25 componentes Ionic reales con estado de React, eventos tipados y estilos que responden al tema claro u oscuro. Usa los filtros para recorrer los cuatro grupos."
        crumbs={[{ label: "Inicio", href: "/" }, { label: "Componentes" }]}
        meta={
          <>
            <span className="tag tag-primary">{TOTAL_COMPONENT_DEMOS} demos</span>
            <span className="tag">{COMPONENT_GROUPS.length} grupos</span>
            <span className="tag tag-mint">Islas cliente + SSG</span>
          </>
        }
      />
      <ComponentGalleryIsland />
    </>
  );
}
