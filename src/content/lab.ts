export type PaletteId = "cobalto" | "mandarina" | "menta" | "uva";
export type Density = "comoda" | "compacta";

export interface LabSettings {
  palette: PaletteId;
  radius: number;
  density: Density;
}

export interface PaletteBase {
  primary: string;
  contrast: string;
}

export interface Palette {
  id: PaletteId;
  name: string;
  description: string;
  swatch: string;
  light: PaletteBase;
  dark: PaletteBase;
}

export const PALETTES: readonly Palette[] = [
  {
    id: "cobalto",
    name: "Cobalto",
    description: "Azul eléctrico de laboratorio, sereno y preciso.",
    swatch: "#2447D8",
    light: { primary: "#2447D8", contrast: "#FFFFFF" },
    dark: { primary: "#8FA6FF", contrast: "#0A1120" },
  },
  {
    id: "mandarina",
    name: "Mandarina",
    description: "Naranja tostado con energía cálida y editorial.",
    swatch: "#C4440F",
    light: { primary: "#C4440F", contrast: "#FFFFFF" },
    dark: { primary: "#FF9A6B", contrast: "#0A1120" },
  },
  {
    id: "menta",
    name: "Menta",
    description: "Verde profundo con aire fresco y técnico.",
    swatch: "#0C6B52",
    light: { primary: "#0C6B52", contrast: "#FFFFFF" },
    dark: { primary: "#63D3AE", contrast: "#062018" },
  },
  {
    id: "uva",
    name: "Uva",
    description: "Violeta saturado para interfaces más expresivas.",
    swatch: "#6A3FD0",
    light: { primary: "#6A3FD0", contrast: "#FFFFFF" },
    dark: { primary: "#B9A0FF", contrast: "#100A24" },
  },
] as const;

export const PALETTE_IDS = PALETTES.map((palette) => palette.id) as PaletteId[];

export const DEFAULT_LAB_SETTINGS: LabSettings = {
  palette: "cobalto",
  radius: 18,
  density: "comoda",
};

export const RADIUS_MIN = 8;
export const RADIUS_MAX = 24;

export function isPaletteId(value: unknown): value is PaletteId {
  return typeof value === "string" && (PALETTE_IDS as string[]).includes(value);
}

export function isDensity(value: unknown): value is Density {
  return value === "comoda" || value === "compacta";
}

export function normalizeRadius(value: unknown): number {
  const numeric = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(numeric)) return DEFAULT_LAB_SETTINGS.radius;
  return Math.min(RADIUS_MAX, Math.max(RADIUS_MIN, Math.round(numeric)));
}

export function parseLabSettings(raw: unknown): LabSettings {
  if (!raw || typeof raw !== "object") return { ...DEFAULT_LAB_SETTINGS };
  const record = raw as Record<string, unknown>;
  return {
    palette: isPaletteId(record.palette) ? record.palette : DEFAULT_LAB_SETTINGS.palette,
    radius: normalizeRadius(record.radius),
    density: isDensity(record.density) ? record.density : DEFAULT_LAB_SETTINGS.density,
  };
}

export function getPalette(id: PaletteId): Palette {
  return PALETTES.find((palette) => palette.id === id) ?? PALETTES[0]!;
}

function normalizeHex(value: string): string {
  return value.trim().toUpperCase();
}

export function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((char) => char + char)
          .join("")
      : clean;
  const numeric = Number.parseInt(full.slice(0, 6), 16);
  if (Number.isNaN(numeric)) return [0, 0, 0];
  return [(numeric >> 16) & 255, (numeric >> 8) & 255, numeric & 255];
}

function rgbToHex([red, green, blue]: [number, number, number]): string {
  const part = (channel: number): string =>
    Math.max(0, Math.min(255, Math.round(channel)))
      .toString(16)
      .padStart(2, "0")
      .toUpperCase();
  return `#${part(red)}${part(green)}${part(blue)}`;
}

function mixHex(from: string, to: string, amount: number): string {
  const a = hexToRgb(from);
  const b = hexToRgb(to);
  return rgbToHex([
    a[0] + (b[0] - a[0]) * amount,
    a[1] + (b[1] - a[1]) * amount,
    a[2] + (b[2] - a[2]) * amount,
  ]);
}

export function buildRamp(base: PaletteBase): {
  primary: string;
  rgb: string;
  contrast: string;
  contrastRgb: string;
  shade: string;
  tint: string;
} {
  const primary = normalizeHex(base.primary);
  const contrast = normalizeHex(base.contrast);
  return {
    primary,
    rgb: hexToRgb(primary).join(", "),
    contrast,
    contrastRgb: hexToRgb(contrast).join(", "),
    shade: mixHex(primary, "#000000", 0.14),
    tint: mixHex(primary, "#FFFFFF", 0.16),
  };
}

export function densityFactor(density: Density): number {
  return density === "compacta" ? 0.82 : 1;
}

export function generateThemeCss(settings: LabSettings): string {
  const palette = getPalette(settings.palette);
  const radius = normalizeRadius(settings.radius);
  const density = isDensity(settings.density) ? settings.density : "comoda";
  const factor = densityFactor(density);

  const block = (ramp: ReturnType<typeof buildRamp>): string =>
    [
      `  --ion-color-primary: ${ramp.primary};`,
      `  --ion-color-primary-rgb: ${ramp.rgb};`,
      `  --ion-color-primary-contrast: ${ramp.contrast};`,
      `  --ion-color-primary-contrast-rgb: ${ramp.contrastRgb};`,
      `  --ion-color-primary-shade: ${ramp.shade};`,
      `  --ion-color-primary-tint: ${ramp.tint};`,
    ].join("\n");

  return [
    `/* Ionic UI Lab · paleta ${palette.name} · radio ${radius}px · densidad ${density} */`,
    ":root {",
    block(buildRamp(palette.light)),
    `  --lab-radius: ${radius}px;`,
    `  --lab-density: ${factor};`,
    "}",
    "",
    '[data-theme="dark"] {',
    block(buildRamp(palette.dark)),
    "}",
  ].join("\n");
}
