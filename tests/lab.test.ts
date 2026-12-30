import { describe, expect, it } from "vitest";

import {
  DEFAULT_LAB_SETTINGS,
  PALETTES,
  RADIUS_MAX,
  RADIUS_MIN,
  buildRamp,
  densityFactor,
  generateThemeCss,
  getPalette,
  hexToRgb,
  isDensity,
  isPaletteId,
  normalizeRadius,
  parseLabSettings,
} from "@/content/lab";

describe("laboratorio de tema", () => {
  it("define cuatro paletas con rampas claro y oscuro", () => {
    expect(PALETTES).toHaveLength(4);
    expect(new Set(PALETTES.map((palette) => palette.id)).size).toBe(4);
    for (const palette of PALETTES) {
      expect(palette.light.primary).toMatch(/^#[0-9A-F]{6}$/);
      expect(palette.dark.primary).toMatch(/^#[0-9A-F]{6}$/);
      expect(palette.light.contrast).toMatch(/^#[0-9A-F]{6}$/);
      expect(palette.description.length).toBeGreaterThan(15);
    }
  });

  it("valida identificadores de paleta y densidad", () => {
    expect(isPaletteId("cobalto")).toBe(true);
    expect(isPaletteId("menta")).toBe(true);
    expect(isPaletteId("rosa")).toBe(false);
    expect(isPaletteId(null)).toBe(false);
    expect(isDensity("comoda")).toBe(true);
    expect(isDensity("compacta")).toBe(true);
    expect(isDensity("otra")).toBe(false);
  });

  it("normaliza el radio entre los límites permitidos", () => {
    expect(normalizeRadius(18)).toBe(18);
    expect(normalizeRadius(RADIUS_MIN - 10)).toBe(RADIUS_MIN);
    expect(normalizeRadius(RADIUS_MAX + 10)).toBe(RADIUS_MAX);
    expect(normalizeRadius("20")).toBe(20);
    expect(normalizeRadius("abc")).toBe(DEFAULT_LAB_SETTINGS.radius);
    expect(normalizeRadius(Number.NaN)).toBe(DEFAULT_LAB_SETTINGS.radius);
  });

  it("parsea ajustes crudos y cae a los valores por defecto", () => {
    expect(parseLabSettings(null)).toEqual(DEFAULT_LAB_SETTINGS);
    expect(parseLabSettings("no-es-objeto")).toEqual(DEFAULT_LAB_SETTINGS);
    expect(parseLabSettings({ palette: "uva", radius: 12, density: "compacta" })).toEqual({
      palette: "uva",
      radius: 12,
      density: "compacta",
    });
    expect(parseLabSettings({ palette: "x", radius: 999, density: "y" })).toEqual({
      palette: DEFAULT_LAB_SETTINGS.palette,
      radius: RADIUS_MAX,
      density: DEFAULT_LAB_SETTINGS.density,
    });
  });

  it("convierte hex a rgb y construye la rampa primaria", () => {
    expect(hexToRgb("#2447D8")).toEqual([36, 71, 216]);
    expect(hexToRgb("FFFFFF")).toEqual([255, 255, 255]);
    expect(hexToRgb("#GGG")).toEqual([0, 0, 0]);
    const ramp = buildRamp({ primary: "#2447d8", contrast: "#ffffff" });
    expect(ramp.primary).toBe("#2447D8");
    expect(ramp.rgb).toBe("36, 71, 216");
    expect(ramp.contrastRgb).toBe("255, 255, 255");
    expect(ramp.shade).toMatch(/^#[0-9A-F]{6}$/);
    expect(ramp.tint).toMatch(/^#[0-9A-F]{6}$/);
    expect(ramp.shade).not.toBe(ramp.primary);
    expect(ramp.tint).not.toBe(ramp.primary);
  });

  it("devuelve la paleta solicitada y usa cobalto como respaldo", () => {
    expect(getPalette("mandarina").name).toBe("Mandarina");
    expect(getPalette("desconocida" as never).id).toBe("cobalto");
  });

  it("calcula el factor de densidad", () => {
    expect(densityFactor("comoda")).toBe(1);
    expect(densityFactor("compacta")).toBeLessThan(1);
    expect(densityFactor("compacta")).toBeGreaterThan(0.5);
  });

  it("genera CSS con la paleta, el radio y la densidad elegidos", () => {
    const css = generateThemeCss({ palette: "mandarina", radius: 12, density: "compacta" });
    expect(css).toContain("paleta Mandarina");
    expect(css).toContain("--ion-color-primary: #C4440F;");
    expect(css).toContain("--ion-color-primary: #FF9A6B;");
    expect(css).toContain("--lab-radius: 12px;");
    expect(css).toContain("--lab-density: 0.82;");
    expect(css).toContain('[data-theme="dark"]');
    expect(css).toContain("--ion-color-primary-contrast: #FFFFFF;");
    expect(css).toContain("--ion-color-primary-contrast: #0A1120;");
  });

  it("produce CSS distinto al cambiar cualquier parámetro", () => {
    const base = generateThemeCss(DEFAULT_LAB_SETTINGS);
    const palette = generateThemeCss({ ...DEFAULT_LAB_SETTINGS, palette: "menta" });
    const radius = generateThemeCss({ ...DEFAULT_LAB_SETTINGS, radius: 10 });
    const density = generateThemeCss({ ...DEFAULT_LAB_SETTINGS, density: "compacta" });
    expect(palette).not.toBe(base);
    expect(radius).not.toBe(base);
    expect(density).not.toBe(base);
    expect(radius).toContain("--lab-radius: 10px;");
  });
});
