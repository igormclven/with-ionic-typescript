"use client";

import Link from "next/link";
import type { ReactElement } from "react";

import { Glyph } from "@/components/ui/glyph";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}): ReactElement {
  return (
    <section className="state-page">
      <div className="container-page">
        <p className="state-code">Algo no salió como esperábamos</p>
        <h1 className="page-title mt-4">La demo tropezó.</h1>
        <p className="lead-text mx-auto mt-4 max-w-lg">
          Ocurrió un error al renderizar esta vista. Puedes intentar de nuevo o volver al inicio del
          laboratorio.
        </p>
        {error.digest ? (
          <p className="mt-3 font-mono text-xs text-[var(--text-muted)]">
            Referencia: {error.digest}
          </p>
        ) : null}
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button type="button" className="btn btn-primary" onClick={reset}>
            Reintentar
            <Glyph name="refresh" size={16} />
          </button>
          <Link href="/" className="btn btn-secondary">
            Volver al inicio
          </Link>
        </div>
      </div>
    </section>
  );
}
