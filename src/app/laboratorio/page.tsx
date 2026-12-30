import type { Metadata } from "next";
import type { ReactElement } from "react";

import { LabStudioIsland } from "@/components/islands";
import { PageHeader } from "@/components/ui/page-header";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Laboratorio",
  description:
    "Estudio de tema para Ionic: cuatro paletas, tema claro/oscuro/sistema, radio y densidad con vista previa en dispositivo y CSS listo para copiar.",
  path: "/laboratorio",
});

export default function LaboratorioPage(): ReactElement {
  return (
    <>
      <PageHeader
        eyebrow="Estudio de tema"
        title="Tu paleta, en vivo y en tu portapapeles."
        description="Elige una paleta, ajusta el radio y la densidad y observa cómo responden los componentes Ionic dentro de un marco de dispositivo. El código CSS se genera al instante y la configuración queda guardada en este navegador."
        crumbs={[{ label: "Inicio", href: "/" }, { label: "Laboratorio" }]}
        meta={
          <>
            <span className="tag tag-primary">4 paletas</span>
            <span className="tag">Claro · oscuro · sistema</span>
            <span className="tag tag-mint">CSS copiable</span>
          </>
        }
      />
      <LabStudioIsland />
    </>
  );
}
