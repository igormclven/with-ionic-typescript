import Link from "next/link";
import type { ReactElement } from "react";

import { CodeBlock } from "@/components/ui/code-block";
import { Glyph } from "@/components/ui/glyph";
import { GUIDE_SNIPPETS } from "@/content/guide";
import { HOME_HIGHLIGHTS, STACK_ITEMS } from "@/content/home";

const initSnippet = GUIDE_SNIPPETS.find((snippet) => snippet.id === "ionic-init")?.code ?? "";

export function HomeHighlights(): ReactElement {
  return (
    <section
      className="section bg-[var(--surface-2)] border-y border-[var(--line)]"
      aria-labelledby="capas-titulo"
    >
      <div className="container-page home-split">
        <div>
          <p className="eyebrow">Bajo el capó</p>
          <h2 id="capas-titulo" className="section-title mt-4">
            Next.js manda. Ionic pone el tacto.
          </h2>
          <p className="lead-text mt-5 max-w-xl">
            Next conserva el enrutado, el SSG y la metadata. Ionic aporta componentes y overlays.
            Estas son las decisiones que hacen que la mezcla funcione sin sorpresas:
          </p>
          <ol className="highlight-list mt-7">
            {HOME_HIGHLIGHTS.map((highlight, index) => (
              <li key={highlight}>
                <span className="highlight-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ol>
          <div className="mt-7">
            <Link href="/como-funciona" className="btn btn-secondary">
              Leer la guía completa
              <Glyph name="arrowForward" size={16} />
            </Link>
          </div>
        </div>

        <div className="home-highlight-panel">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[0.64rem] font-semibold tracking-[0.12em] text-[var(--text-muted)] uppercase">
              Stack verificado
            </p>
            <span className="tag tag-mint">npm audit 0</span>
          </div>
          <div className="stack-grid">
            {STACK_ITEMS.map((item) => (
              <div key={item.label} className="stack-item">
                <strong>{item.label}</strong>
                <span>{item.detail}</span>
              </div>
            ))}
          </div>
          <div className="mt-5">
            <CodeBlock code={initSnippet} label="ionic-init.ts" />
          </div>
        </div>
      </div>
    </section>
  );
}
