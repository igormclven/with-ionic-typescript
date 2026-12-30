import Link from "next/link";
import type { Route } from "next";
import type { ReactElement } from "react";

import { BrandMark } from "@/components/ui/brand-mark";
import { Glyph } from "@/components/ui/glyph";
import { NAV_LINKS, SITE } from "@/content/site";

const STACK_LINKS = [
  { label: "Next.js", href: "https://nextjs.org", icon: "react" as const },
  { label: "Ionic Framework", href: "https://ionicframework.com", icon: "flash" as const },
  { label: "Repositorio", href: SITE.repositoryUrl, icon: "github" as const },
];

export function SiteFooter(): ReactElement {
  return (
    <footer className="site-footer">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.3fr_0.8fr_0.9fr] md:gap-12 md:py-16">
        <div>
          <BrandMark />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--footer-muted)]">
            Laboratorio de interfaz móvil con Next.js, React, Ionic y TypeScript estricto.
            Componentes vivos, recetas interactivas y una guía con los detalles reales de la
            integración.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="tag border-[rgba(168,182,205,0.24)] bg-transparent text-[var(--footer-muted)]">
              Next.js 16.5
            </span>
            <span className="tag border-[rgba(168,182,205,0.24)] bg-transparent text-[var(--footer-muted)]">
              Ionic 9.1
            </span>
            <span className="tag border-[rgba(168,182,205,0.24)] bg-transparent text-[var(--footer-muted)]">
              React 19.3
            </span>
          </div>
        </div>

        <div>
          <h2 className="footer-title">Explorar</h2>
          <ul className="grid gap-2.5">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href as Route} className="footer-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="footer-title">Referencias</h2>
          <ul className="grid gap-2.5">
            {STACK_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="footer-link inline-flex items-center gap-1.5"
                >
                  <Glyph name={item.icon} size={15} />
                  {item.label}
                  <Glyph name="open" size={12} />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-xs text-xs leading-relaxed text-[var(--footer-muted)]">
            Sin cookies, analítica ni peticiones a terceros. Las fuentes y los estilos se sirven
            desde este mismo sitio.
          </p>
        </div>
      </div>

      <div className="border-t border-[var(--footer-line)]">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-[var(--footer-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>{SITE.credit}</p>
          <p className="font-mono text-[0.64rem] tracking-wide">Hecho con TypeScript estricto</p>
        </div>
      </div>
    </footer>
  );
}
