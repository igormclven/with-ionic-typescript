"use client";

import { useTheme } from "next-themes";
import { useEffect, useMemo, useState, type CSSProperties, type ReactElement } from "react";

import { DeviceFrame } from "@/components/device/device-frame";
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonChip,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonProgressBar,
  IonRange,
  IonTitle,
  IonToast,
  IonToggle,
  IonToolbar,
} from "@/components/ionic";
import { CodeBlock } from "@/components/ui/code-block";
import {
  DEFAULT_LAB_SETTINGS,
  PALETTES,
  RADIUS_MAX,
  RADIUS_MIN,
  buildRamp,
  densityFactor,
  generateThemeCss,
  getPalette,
  parseLabSettings,
  type Density,
  type LabSettings,
  type PaletteId,
} from "@/content/lab";
import { SITE } from "@/content/site";

type ThemeOption = "light" | "dark" | "system";

const THEME_OPTIONS: readonly { value: ThemeOption; label: string }[] = [
  { value: "light", label: "Claro" },
  { value: "dark", label: "Oscuro" },
  { value: "system", label: "Sistema" },
];

export function LabStudio(): ReactElement {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [settings, setSettings] = useState<LabSettings>({ ...DEFAULT_LAB_SETTINGS });
  const [hydrated, setHydrated] = useState(false);
  const [name, setName] = useState("Camila");
  const [notify, setNotify] = useState(true);
  const [densityValue, setDensityValue] = useState(60);
  const [toast, setToast] = useState("");

  // Sincroniza con localStorage tras hidratar: leer y escribir en un mismo efecto
  // evita una condición de carrera entre la carga y el guardado.
  useEffect(() => {
    const stored = ((): LabSettings => {
      try {
        const raw = localStorage.getItem(SITE.settingsStorageKey);
        return raw ? parseLabSettings(JSON.parse(raw)) : { ...DEFAULT_LAB_SETTINGS };
      } catch {
        return { ...DEFAULT_LAB_SETTINGS };
      }
    })();
    // eslint-disable-next-line react/set-state-in-effect
    setSettings(stored);
    setHydrated(true);
  }, []);

  function persist(next: LabSettings): void {
    try {
      localStorage.setItem(SITE.settingsStorageKey, JSON.stringify(next));
    } catch {
      // Storage may be unavailable (private mode); the lab still works.
    }
  }

  const palette = getPalette(settings.palette);
  const dark = hydrated && resolvedTheme === "dark";
  const ramp = buildRamp(dark ? palette.dark : palette.light);
  const css = useMemo(() => generateThemeCss(settings), [settings]);
  const densityLabel = settings.density === "comoda" ? "cómoda" : "compacta";

  const previewStyle = {
    "--ion-color-primary": ramp.primary,
    "--ion-color-primary-rgb": ramp.rgb,
    "--ion-color-primary-contrast": ramp.contrast,
    "--ion-color-primary-contrast-rgb": ramp.contrastRgb,
    "--ion-color-primary-shade": ramp.shade,
    "--ion-color-primary-tint": ramp.tint,
    "--primary": ramp.primary,
    "--primary-strong": ramp.shade,
    "--primary-soft": `color-mix(in srgb, ${ramp.primary} 16%, transparent)`,
    "--on-primary": ramp.contrast,
    "--lab-radius": `${settings.radius}px`,
    "--lab-density": densityFactor(settings.density),
  } as CSSProperties;

  function updateSettings(patch: Partial<LabSettings>): void {
    setSettings((current) => {
      const next = { ...current, ...patch };
      if (hydrated) persist(next);
      return next;
    });
  }

  function selectPalette(id: PaletteId): void {
    updateSettings({ palette: id });
  }

  function selectDensity(density: Density): void {
    updateSettings({ density });
  }

  function reset(): void {
    const next = { ...DEFAULT_LAB_SETTINGS };
    setSettings(next);
    if (hydrated) persist(next);
    setToast("Laboratorio restablecido");
  }

  return (
    <section className="section-tight" aria-label="Laboratorio de tema">
      <div className="container-page lab-layout">
        <div className="grid gap-4">
          <div className="lab-panel">
            <h2>Parámetros del tema</h2>
            <p className="lab-panel-desc">
              Cambia la paleta, el radio y la densidad. El código CSS de la derecha se actualiza en
              vivo y la vista previa usa los mismos tokens que Ionic.
            </p>

            <div className="lab-group">
              <span className="lab-group-title" id="lab-palette-label">
                Paleta primaria
              </span>
              <div className="palette-grid" role="group" aria-labelledby="lab-palette-label">
                {PALETTES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="palette-option"
                    aria-pressed={settings.palette === item.id}
                    aria-labelledby={`palette-${item.id}-label`}
                    onClick={() => selectPalette(item.id)}
                  >
                    <span
                      className="palette-swatch"
                      style={{ background: item.swatch }}
                      aria-hidden="true"
                    />
                    <span id={`palette-${item.id}-label`}>
                      <strong>{item.name}</strong>
                      <span>
                        {item.light.primary} / {item.dark.primary}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="lab-group">
              <label className="lab-group-title" htmlFor="lab-radius">
                Radio de bordes · {settings.radius} px
              </label>
              <input
                id="lab-radius"
                type="range"
                className="lab-range"
                min={RADIUS_MIN}
                max={RADIUS_MAX}
                step={1}
                value={settings.radius}
                onChange={(event) => updateSettings({ radius: Number(event.target.value) })}
              />
            </div>

            <div className="lab-group">
              <span className="lab-group-title" id="lab-density-label">
                Densidad
              </span>
              <div className="lab-toggle-row" role="group" aria-labelledby="lab-density-label">
                {(["comoda", "compacta"] as const).map((density) => (
                  <button
                    key={density}
                    type="button"
                    className="lab-chip"
                    aria-pressed={settings.density === density}
                    onClick={() => selectDensity(density)}
                  >
                    {density === "comoda" ? "Cómoda" : "Compacta"}
                  </button>
                ))}
              </div>
            </div>

            <div className="lab-group">
              <span className="lab-group-title">Apariencia del sitio</span>
              <div className="lab-toggle-row" role="group" aria-label="Apariencia del sitio">
                {THEME_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className="lab-chip"
                    aria-pressed={theme === option.value}
                    onClick={() => setTheme(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              <p className="lab-note">
                La apariencia usa next-themes y se guarda en <code>ionic-lab-theme</code>. La
                paleta, el radio y la densidad se guardan en <code>ionic-lab-settings</code>.
              </p>
            </div>

            <div className="lab-actions">
              <button type="button" className="btn btn-secondary btn-small" onClick={reset}>
                Restablecer laboratorio
              </button>
              <span className="font-mono text-[0.64rem] text-[var(--text-muted)]">
                {hydrated ? "Guardado local activo" : "Cargando preferencias…"}
              </span>
            </div>
          </div>

          <div className="lab-panel">
            <h2>CSS generado</h2>
            <p className="lab-panel-desc">
              Variables listas para copiar en tu proyecto. Incluye la rampa primaria para tema claro
              y oscuro, el radio y el factor de densidad.
            </p>
            <div className="mt-4">
              <CodeBlock code={css} label="theme.css" />
            </div>
            <p className="lab-note">
              Paleta {palette.name}: {palette.description}
            </p>
          </div>
        </div>

        <div className="lab-panel lab-preview-panel">
          <div className="lab-preview-caption">
            <p className="font-mono text-[0.64rem] font-semibold tracking-[0.12em] text-[var(--text-muted)] uppercase">
              Vista previa · {palette.name} · {settings.radius} px · {densityLabel}
            </p>
          </div>
          <div className="lab-preview w-full flex justify-center" style={previewStyle}>
            <DeviceFrame tall>
              <IonPage>
                <IonHeader>
                  <IonToolbar>
                    <IonTitle>Vista previa</IonTitle>
                  </IonToolbar>
                </IonHeader>
                <IonContent className="ion-padding">
                  <div className="preview-palette-banner">
                    <strong>{palette.name}</strong>
                    <span>--ion-color-primary: {ramp.primary}</span>
                  </div>
                  <div className="preview-chips">
                    <IonChip className="chip-selected">
                      <IonLabel>Ionic 9</IonLabel>
                    </IonChip>
                    <IonChip>
                      <IonLabel>{settings.radius} px</IonLabel>
                    </IonChip>
                    <IonChip>
                      <IonLabel>{densityLabel}</IonLabel>
                    </IonChip>
                  </div>
                  <IonCard>
                    <IonCardHeader>
                      <IonCardTitle>Tarjeta de ejemplo</IonCardTitle>
                    </IonCardHeader>
                    <IonCardContent>
                      Los bordes, botones y superficies heredan las variables del laboratorio.
                    </IonCardContent>
                  </IonCard>
                  <div className="preview-list">
                    <div className="preview-list-row">
                      <strong>Hola, {name || "viajero"}</strong>
                      <span className="demo-value">radio {settings.radius}px</span>
                    </div>
                    <div className="preview-list-row">
                      <span>Progreso</span>
                      <span className="demo-value">{densityValue}%</span>
                    </div>
                  </div>
                  <IonProgressBar
                    value={densityValue / 100}
                    aria-label={`Progreso de vista previa: ${densityValue}%`}
                  />
                  <IonList className="mt-2">
                    <IonItem>
                      <IonToggle
                        checked={notify}
                        aria-label="Notificaciones en vista previa"
                        onIonChange={(event) => setNotify(event.detail.checked)}
                      >
                        Notificaciones
                      </IonToggle>
                    </IonItem>
                    <IonItem>
                      <IonRange
                        label={`Escala (${densityValue})`}
                        aria-label="Escala en vista previa"
                        min={0}
                        max={100}
                        step={10}
                        value={densityValue}
                        onIonInput={(event) => setDensityValue(Number(event.detail.value))}
                      />
                    </IonItem>
                  </IonList>
                  <IonInput
                    label="Nombre"
                    labelPlacement="floating"
                    fill="outline"
                    value={name}
                    onIonInput={(event) => setName(String(event.detail.value ?? ""))}
                  />
                  <IonButton
                    expand="block"
                    className="mt-3"
                    onClick={() => setToast(`Guardado con paleta ${palette.name}`)}
                  >
                    Acción primaria
                  </IonButton>
                  <IonButton
                    expand="block"
                    fill="outline"
                    className="mt-2"
                    onClick={() => setToast("Botón outline de ejemplo")}
                  >
                    Acción secundaria
                  </IonButton>
                </IonContent>
              </IonPage>
            </DeviceFrame>
          </div>
          <p className="max-w-md text-center text-xs leading-relaxed text-[var(--text-muted)]">
            La vista previa comparte el tema claro/oscuro global y aplica la paleta y el radio
            seleccionados mediante variables CSS sobre el marco.
          </p>
          <IonToast
            isOpen={Boolean(toast)}
            message={toast}
            duration={1600}
            position="bottom"
            onDidDismiss={() => setToast("")}
          />
        </div>
      </div>
    </section>
  );
}
