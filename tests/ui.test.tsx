import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { BrandMark } from "@/components/ui/brand-mark";
import { Glyph } from "@/components/ui/glyph";
import { PageHeader } from "@/components/ui/page-header";

describe("componentes UI base", () => {
  it("renderiza glifos SVG decorativos con tamaño configurable", () => {
    const { container } = render(<Glyph name="menu" size={24} />);
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveAttribute("width", "24");
    expect(svg?.innerHTML.length).toBeGreaterThan(10);
  });

  it("dibuja la marca con enlace a inicio cuando se solicita", () => {
    render(<BrandMark href />);
    const link = screen.getByRole("link", { name: /Ionic UI Lab/i });
    expect(link).toHaveAttribute("href", "/");
    expect(screen.getByText("Ionic UI Lab")).toBeInTheDocument();
    expect(screen.getByText("Next.js + Ionic")).toBeInTheDocument();
  });

  it("dibuja la marca compacta sin wordmark", () => {
    render(<BrandMark compact />);
    expect(screen.queryByText("Ionic UI Lab")).not.toBeInTheDocument();
    expect(document.querySelector(".brand-mark")).not.toBeNull();
  });

  it("renderiza migas de pan con enlaces y página actual", () => {
    render(
      <Breadcrumbs
        items={[
          { label: "Inicio", href: "/" },
          { label: "Componentes", href: "/componentes" },
          { label: "Controles" },
        ]}
      />,
    );
    const nav = screen.getByRole("navigation", { name: "Migas de pan" });
    expect(nav).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Inicio" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Componentes" })).toHaveAttribute(
      "href",
      "/componentes",
    );
    expect(screen.getByText("Controles")).toHaveAttribute("aria-current", "page");
  });

  it("renderiza el encabezado de página con un único h1 y metadatos", () => {
    render(
      <PageHeader
        eyebrow="Galería viva"
        title="Título de prueba"
        description="Descripción de prueba"
        crumbs={[{ label: "Inicio", href: "/" }, { label: "Prueba" }]}
        meta={<span className="tag">27 demos</span>}
      />,
    );
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1, name: "Título de prueba" })).toBeInTheDocument();
    expect(screen.getByText("Galería viva")).toBeInTheDocument();
    expect(screen.getByText("27 demos")).toBeInTheDocument();
  });

  it("omite el bloque de metadatos cuando no se pasa", () => {
    const { container } = render(
      <PageHeader
        eyebrow="Eyebrow"
        title="Solo título"
        description="Solo descripción"
        crumbs={[{ label: "Inicio", href: "/" }, { label: "Actual" }]}
      />,
    );
    expect(container.querySelector(".tag")).toBeNull();
  });
});
