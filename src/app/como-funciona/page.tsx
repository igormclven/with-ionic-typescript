import type { Metadata } from "next";
import type { ReactElement } from "react";

import { CodeBlock } from "@/components/ui/code-block";
import { PageHeader } from "@/components/ui/page-header";
import { GUIDE_SECTIONS, GUIDE_SNIPPETS, QUALITY_ITEMS } from "@/content/guide";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Cómo funciona",
  description:
    "Guía de integración de Next.js 16 App Router con Ionic 9: inicialización, tema claro/oscuro, SSR, iconos inline, gotchas y calidad.",
  path: "/como-funciona",
});

export default function ComoFuncionaPage(): ReactElement {
  return (
    <>
      <PageHeader
        eyebrow="Guía de integración"
        title="Lo que aprendimos integrando Ionic con Next.js."
        description="Esta no es la documentación oficial: es el mapa de decisiones reales, incluidos los errores que aparecieron al combinar Next.js 16 App Router, React 19 e Ionic 9."
        crumbs={[{ label: "Inicio", href: "/" }, { label: "Cómo funciona" }]}
        meta={
          <>
            <span className="tag tag-primary">Next.js 16.5</span>
            <span className="tag">Ionic 9.1</span>
            <span className="tag tag-mint">SSG + islas cliente</span>
          </>
        }
      />

      <section className="section-tight" aria-label="Guía de integración">
        <div className="container-page guide-layout">
          <nav className="guide-toc" aria-label="Contenido de la guía">
            <p className="guide-toc-title">En esta página</p>
            <ul>
              {GUIDE_SECTIONS.map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>
                    {String(index + 1).padStart(2, "0")} · {section.toc}
                  </a>
                </li>
              ))}
              <li>
                <a href="#snippets">07 · Código de integración</a>
              </li>
            </ul>
          </nav>

          <div>
            {GUIDE_SECTIONS.map((section) => (
              <section key={section.id} id={section.id} className="guide-section">
                <p className="eyebrow">{section.eyebrow}</p>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
                {section.id === "calidad" ? (
                  <div className="quality-grid">
                    {QUALITY_ITEMS.map((item) => (
                      <div key={item.label} className="quality-item">
                        <span>{item.label}</span>
                        <strong>{item.value}</strong>
                      </div>
                    ))}
                  </div>
                ) : null}
              </section>
            ))}

            <section id="snippets" className="guide-section">
              <p className="eyebrow">07 · Código</p>
              <h2>Los archivos que hacen la integración</h2>
              <p>
                Estos fragmentos son el corazón del ejemplo. Se pueden copiar directamente con el
                botón de cada bloque; el código completo vive en <code>src/</code>.
              </p>
              <div className="guide-snippets">
                {GUIDE_SNIPPETS.map((snippet) => (
                  <CodeBlock key={snippet.id} code={snippet.code} label={snippet.title} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
