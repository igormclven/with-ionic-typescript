import Link from "next/link";
import type { ReactElement } from "react";

import { Glyph } from "@/components/ui/glyph";
import { EXPLORE_CARDS } from "@/content/home";

export function ExploreGrid(): ReactElement {
  return (
    <section className="section" aria-labelledby="explora-titulo">
      <div className="container-page">
        <div className="section-head">
          <div>
            <p className="eyebrow">Explora el laboratorio</p>
            <h2 id="explora-titulo" className="section-title mt-4 max-w-xl">
              Cuatro formas de verlo por dentro.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
            Todo es navegable, accesible con teclado y estático. Elige por dónde empezar.
          </p>
        </div>

        <div className="explore-grid">
          {EXPLORE_CARDS.map((card) => (
            <Link key={card.href} href={card.href} className="explore-card">
              <span className="explore-index">{card.index}</span>
              <h3 className="text-xl font-extrabold tracking-[-0.03em] text-[var(--text)]">
                {card.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-soft)]">{card.description}</p>
              <div className="explore-meta">
                <span>{card.meta}</span>
                <span className="explore-arrow" aria-hidden="true">
                  <Glyph name="arrowForward" size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
