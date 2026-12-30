import type { Metadata } from "next";
import Link from "next/link";
import type { ReactElement } from "react";

import { Glyph } from "@/components/ui/glyph";

export const metadata: Metadata = {
  title: "Página no encontrada",
};

export default function NotFound(): ReactElement {
  return (
    <section className="state-page">
      <div className="container-page">
        <p className="state-code">Error 404</p>
        <h1 className="page-title mt-4">Esta pantalla no existe.</h1>
        <p className="lead-text mx-auto mt-4 max-w-lg">
          La ruta que buscas no forma parte del laboratorio. Puedes volver al inicio o seguir
          explorando los componentes y las recetas.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            Volver al inicio
            <Glyph name="arrowBack" size={16} />
          </Link>
          <Link href="/componentes" className="btn btn-secondary">
            Ver componentes
          </Link>
        </div>
      </div>
    </section>
  );
}
