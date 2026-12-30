import { describe, expect, it } from "vitest";

import { DEFAULT_LAB_SETTINGS, parseLabSettings } from "@/content/lab";
import { SITE } from "@/content/site";

describe("persistencia del laboratorio", () => {
  it("usa claves de almacenamiento estables y distintas para tema y ajustes", () => {
    expect(SITE.themeStorageKey).toBe("ionic-lab-theme");
    expect(SITE.settingsStorageKey).toBe("ionic-lab-settings");
    expect(SITE.themeStorageKey).not.toBe(SITE.settingsStorageKey);
  });

  it("recupera ajustes guardados como JSON y tolera basura", () => {
    const saved = JSON.stringify({ palette: "menta", radius: 22, density: "comoda" });
    expect(parseLabSettings(JSON.parse(saved))).toEqual({
      palette: "menta",
      radius: 22,
      density: "comoda",
    });
    expect(parseLabSettings(undefined)).toEqual(DEFAULT_LAB_SETTINGS);
    expect(parseLabSettings({ palette: 42, radius: "x", density: [] })).toEqual(
      DEFAULT_LAB_SETTINGS,
    );
  });

  it("normaliza ajustes parciales", () => {
    expect(parseLabSettings({ palette: "uva" })).toEqual({
      palette: "uva",
      radius: DEFAULT_LAB_SETTINGS.radius,
      density: DEFAULT_LAB_SETTINGS.density,
    });
    expect(parseLabSettings({ radius: 8 })).toEqual({
      palette: DEFAULT_LAB_SETTINGS.palette,
      radius: 8,
      density: DEFAULT_LAB_SETTINGS.density,
    });
  });
});
