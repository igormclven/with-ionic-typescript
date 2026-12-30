import Link from "next/link";
import type { ReactElement } from "react";

import { Glyph } from "@/components/ui/glyph";

export function HomeCta(): ReactElement {
  return (
    <section className="section-tight">
      <div className="container-page">
        <div className="cta-banner">
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="eyebrow">Siguiente paso</p>
              <h2 className="mt-4 text-[clamp(1.7rem,3.2vw,2.5rem)] leading-[1.05] font-extrabold tracking-[-0.04em]">
                Toca algo. Mira cómo responde.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#c5d1e4]">
                Prueba los overlays, el reordenado de la lista de equipaje o genera tu propia paleta
                en el laboratorio.
              </p>
            </div>
            <div className="relative z-10 flex flex-wrap gap-3">
              <Link href="/componentes" className="btn btn-primary">
                Ver componentes
                <Glyph name="arrowForward" size={16} />
              </Link>
              <Link
                href="/recetas"
                className="btn border-white/25 bg-white/10 text-white hover:border-white/45 hover:bg-white/15"
              >
                Probar una receta
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
