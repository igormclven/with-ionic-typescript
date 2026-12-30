import Link from "next/link";
import type { ReactElement } from "react";

import { DeviceFrame } from "@/components/device/device-frame";
import { HomeDevicePreviewIsland } from "@/components/islands";
import { Glyph } from "@/components/ui/glyph";
import { HOME_STATS } from "@/content/home";

export function HomeHero(): ReactElement {
  return (
    <section className="home-hero">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-page hero-layout">
        <div className="max-w-2xl">
          <p className="eyebrow">Next.js 16 · Ionic 9 · TypeScript estricto</p>
          <h1 className="display-title mt-5">
            Interfaz táctil, <span className="hero-title-accent">base sólida.</span>
          </h1>
          <p className="hero-lead">
            Un ejemplo vivo de cómo combinar Next.js App Router con Ionic 9: componentes reales,
            recetas interactivas, tema claro/oscuro y una guía con los detalles que importan cuando
            pasas del prototipo a producción.
          </p>
          <div className="hero-actions">
            <Link href="/componentes" className="btn btn-primary">
              Explorar componentes
              <Glyph name="arrowForward" size={16} />
            </Link>
            <Link href="/laboratorio" className="btn btn-secondary">
              Abrir laboratorio
              <Glyph name="palette" size={16} />
            </Link>
          </div>
          <ul className="hero-points">
            <li>{HOME_STATS[0]?.value} componentes vivos</li>
            <li>Ionicons inline · sin SVG copiados</li>
            <li>SSG · 0 peticiones externas</li>
          </ul>
        </div>

        <div className="hero-visual">
          <div className="hero-device-stack">
            <DeviceFrame home>
              <HomeDevicePreviewIsland />
            </DeviceFrame>
            <div className="hero-device-note">
              <span className="hero-device-note-icon">
                <Glyph name="check" size={14} />
              </span>
              <span>Hidratación sin errores</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
