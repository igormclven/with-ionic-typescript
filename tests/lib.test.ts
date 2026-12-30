import { describe, expect, it } from "vitest";

import { SITE } from "@/content/site";
import { insertAt, moveItem } from "@/lib/collection";
import { ROUTES, toRoute } from "@/lib/routes";
import { buildHomeJsonLd, createPageMetadata } from "@/lib/seo";
import { absoluteUrl, SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

describe("utilidades de aplicación", () => {
  it("combina clases con clsx y tailwind-merge", () => {
    expect(cn("px-2", "py-1")).toBe("px-2 py-1");
    const hidden: string | undefined = undefined;
    expect(cn("px-2", hidden, "px-4")).toBe("px-4");
  });

  it("mueve e inserta elementos sin mutar el arreglo original", () => {
    const source = ["a", "b", "c", "d"];
    expect(moveItem(source, 0, 2)).toEqual(["b", "c", "a", "d"]);
    expect(moveItem(source, 3, 1)).toEqual(["a", "d", "b", "c"]);
    expect(moveItem(source, 1, 1)).toEqual(source);
    expect(moveItem(source, -1, 2)).toEqual(source);
    expect(moveItem(source, 0, 99)).toEqual(source);
    expect(source).toEqual(["a", "b", "c", "d"]);
    expect(insertAt(source, 2, "x")).toEqual(["a", "b", "x", "c", "d"]);
    expect(insertAt(source, 99, "z")).toEqual(["a", "b", "c", "d", "z"]);
    expect(insertAt(source, -5, "z")).toEqual(["z", "a", "b", "c", "d"]);
  });

  it("normaliza la URL base y resuelve rutas absolutas", () => {
    expect(SITE_URL.startsWith("https://")).toBe(true);
    expect(SITE_URL.endsWith("/")).toBe(false);
    expect(absoluteUrl("/componentes")).toBe(`${SITE_URL}/componentes`);
    expect(absoluteUrl("componentes")).toBe(`${SITE_URL}/componentes`);
    expect(absoluteUrl("https://ejemplo.test/x")).toBe("https://ejemplo.test/x");
  });

  it("define las rutas principales y permite convertirlas a Route", () => {
    expect(ROUTES).toEqual({
      home: "/",
      components: "/componentes",
      recipes: "/recetas",
      lab: "/laboratorio",
      guide: "/como-funciona",
    });
    expect(toRoute("/recetas")).toBe("/recetas");
  });

  it("genera metadata por página con canonical, Open Graph y Twitter", () => {
    const metadata = createPageMetadata({
      title: "Componentes",
      description: "Descripción de prueba",
      path: "/componentes",
    });
    expect(metadata.title).toBe("Componentes");
    expect(metadata.description).toBe("Descripción de prueba");
    expect(metadata.alternates?.canonical).toBe("/componentes");
    expect(metadata.openGraph?.title).toBe("Componentes · Ionic UI Lab");
    expect(metadata.openGraph?.url).toBe(`${SITE_URL}/componentes`);
    const images = metadata.openGraph?.images;
    expect(Array.isArray(images)).toBe(true);
    expect(metadata.twitter).toMatchObject({ card: "summary_large_image" });
  });

  it("construye el JSON-LD de la home con WebSite y WebApplication", () => {
    const jsonLd = buildHomeJsonLd();
    expect(jsonLd["@context"]).toBe("https://schema.org");
    const graph = jsonLd["@graph"] as Array<Record<string, unknown>>;
    expect(graph).toHaveLength(2);
    expect(graph[0]?.["@type"]).toBe("WebSite");
    expect(graph[1]?.["@type"]).toBe("WebApplication");
    expect(graph[1]?.name).toBe(SITE.name);
    expect(graph[1]?.applicationCategory).toBe("DeveloperApplication");
    expect(((graph[1]?.offers ?? {}) as Record<string, unknown>).price).toBe("0");
  });

  it("incluye el idioma y la descripción del sitio en el JSON-LD", () => {
    const graph = buildHomeJsonLd()["@graph"] as Array<Record<string, unknown>>;
    expect(graph[0]?.inLanguage).toBe("es-CO");
    expect(graph[0]?.description).toBe(SITE.description);
  });
});
