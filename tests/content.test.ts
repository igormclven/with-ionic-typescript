import { describe, expect, it } from "vitest";

import { COMPONENT_GROUPS, TOTAL_COMPONENT_DEMOS, getGroupBySlug } from "@/content/components";
import { DESTINATIONS, INITIAL_PACKING, INITIAL_PREFERENCES } from "@/content/demos";
import { QUALITY_ITEMS, GUIDE_SECTIONS, GUIDE_SNIPPETS } from "@/content/guide";
import { EXPLORE_CARDS, HOME_HIGHLIGHTS, HOME_STATS, STACK_ITEMS } from "@/content/home";
import { PALETTES } from "@/content/lab";
import { RECIPES } from "@/content/recipes";
import { FOOTER_LINKS, NAV_LINKS, SITE } from "@/content/site";

describe("contenido del sitio", () => {
  it("define la identidad y el crédito esperados", () => {
    expect(SITE.name).toBe("Ionic UI Lab");
    expect(SITE.locale).toBe("es-CO");
    expect(SITE.themeStorageKey).toBe("ionic-lab-theme");
    expect(SITE.settingsStorageKey).toBe("ionic-lab-settings");
    expect(SITE.credit).toContain("Ionic UI Lab");
    expect(SITE.credit).toContain("Desarrollado por iGor");
  });

  it("declara las cinco rutas de navegación sin duplicados", () => {
    expect(NAV_LINKS).toHaveLength(5);
    const hrefs = NAV_LINKS.map((item) => item.href);
    expect(new Set(hrefs).size).toBe(5);
    expect(hrefs).toEqual(["/", "/componentes", "/recetas", "/laboratorio", "/como-funciona"]);
    expect(FOOTER_LINKS).toEqual(NAV_LINKS);
  });

  it("expone las tarjetas de exploración y cifras de la home", () => {
    expect(EXPLORE_CARDS).toHaveLength(4);
    expect(EXPLORE_CARDS.map((card) => card.href)).toEqual([
      "/componentes",
      "/recetas",
      "/laboratorio",
      "/como-funciona",
    ]);
    expect(HOME_STATS).toHaveLength(4);
    expect(HOME_STATS[0]?.value).toBe("25+");
    expect(STACK_ITEMS.length).toBeGreaterThanOrEqual(6);
    expect(HOME_HIGHLIGHTS.length).toBeGreaterThanOrEqual(4);
  });

  it("agrupa los componentes en cuatro grupos y supera las 25 demos", () => {
    expect(COMPONENT_GROUPS).toHaveLength(4);
    expect(COMPONENT_GROUPS.map((group) => group.id)).toEqual([
      "controles",
      "estructura",
      "superposiciones",
      "navegacion",
    ]);
    expect(TOTAL_COMPONENT_DEMOS).toBeGreaterThanOrEqual(25);
    expect(TOTAL_COMPONENT_DEMOS).toBe(27);
    for (const group of COMPONENT_GROUPS) {
      expect(group.items.length).toBeGreaterThanOrEqual(4);
      for (const item of group.items) {
        expect(item.name.length).toBeGreaterThan(2);
        expect(item.detail.length).toBeGreaterThan(15);
      }
    }
    expect(getGroupBySlug("superposiciones")?.label).toBe("Superposiciones");
    expect(getGroupBySlug("inexistente" as never)).toBeUndefined();
  });

  it("define tres recetas completas con código y viñetas", () => {
    expect(RECIPES).toHaveLength(3);
    expect(RECIPES.map((recipe) => recipe.id)).toEqual(["equipaje", "explorar", "ajustes"]);
    for (const recipe of RECIPES) {
      expect(recipe.title.length).toBeGreaterThan(15);
      expect(recipe.bullets.length).toBeGreaterThanOrEqual(4);
      expect(recipe.code).toContain("@/components/ionic");
      expect(recipe.code.length).toBeGreaterThan(400);
      expect(recipe.codeLabel).toMatch(/\.tsx$/);
    }
  });

  it("incluye datos de ejemplo consistentes para las recetas", () => {
    expect(INITIAL_PACKING.length).toBeGreaterThanOrEqual(6);
    expect(new Set(INITIAL_PACKING.map((item) => item.id)).size).toBe(INITIAL_PACKING.length);
    expect(INITIAL_PACKING.some((item) => item.packed)).toBe(true);
    expect(INITIAL_PACKING.some((item) => !item.packed)).toBe(true);
    expect(DESTINATIONS.length).toBeGreaterThanOrEqual(6);
    expect(DESTINATIONS.some((place) => place.category === "Playa")).toBe(true);
    expect(DESTINATIONS.some((place) => place.category === "Naturaleza")).toBe(true);
    expect(DESTINATIONS.some((place) => place.category === "Montaña")).toBe(true);
    expect(INITIAL_PREFERENCES.language).toBe("es");
    expect(INITIAL_PREFERENCES.textScale).toBe(16);
  });

  it("mantiene la guía y sus fragmentos de código completos", () => {
    expect(GUIDE_SECTIONS.length).toBe(6);
    expect(GUIDE_SNIPPETS.length).toBeGreaterThanOrEqual(6);
    expect(GUIDE_SECTIONS.map((section) => section.id)).toContain("gotchas");
    for (const section of GUIDE_SECTIONS) {
      expect(section.toc.length).toBeGreaterThan(3);
      expect(section.paragraphs.length).toBeGreaterThanOrEqual(2);
    }
    const snippetIds = GUIDE_SNIPPETS.map((snippet) => snippet.id);
    expect(snippetIds).toContain("ionic-init");
    expect(snippetIds).toContain("islands");
    expect(snippetIds).toContain("tokens");
    expect(QUALITY_ITEMS.length).toBe(6);
  });

  it("no conserva textos de la plantilla original ni del ejemplo de Vercel", () => {
    const corpus = JSON.stringify([
      SITE,
      NAV_LINKS,
      COMPONENT_GROUPS,
      RECIPES,
      GUIDE_SECTIONS,
      GUIDE_SNIPPETS,
      PALETTES,
      HOME_HIGHLIGHTS,
    ]).toLowerCase();
    for (const banned of [
      "lorem ipsum",
      "madison, wi",
      "avrax",
      "themesflat",
      "picture of the author",
    ]) {
      expect(corpus).not.toContain(banned);
    }
  });
});
