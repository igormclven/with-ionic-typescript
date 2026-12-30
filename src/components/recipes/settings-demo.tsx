"use client";

import { useState, type ReactElement } from "react";

import {
  IonButton,
  IonCheckbox,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonRadio,
  IonRadioGroup,
  IonRange,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToast,
  IonToggle,
  IonToolbar,
  useIonAlert,
} from "@/components/ionic";
import { INITIAL_PREFERENCES, SETTINGS_LANGUAGES, type DemoPreferences } from "@/content/demos";

export function SettingsDemo(): ReactElement {
  const [prefs, setPrefs] = useState<DemoPreferences>({ ...INITIAL_PREFERENCES });
  const [toast, setToast] = useState("");
  const [presentAlert] = useIonAlert();

  function update<K extends keyof DemoPreferences>(key: K, value: DemoPreferences[K]): void {
    setPrefs((current) => ({ ...current, [key]: value }));
  }

  function confirmSave(): void {
    void presentAlert({
      header: "¿Guardar cambios?",
      message: "Los ajustes se aplicarán solo a esta demostración.",
      buttons: [
        { text: "Cancelar", role: "cancel" },
        {
          text: "Guardar",
          handler: () => setToast("Ajustes guardados en la demo"),
        },
      ],
    });
  }

  function confirmReset(): void {
    void presentAlert({
      header: "¿Restablecer ajustes?",
      message: "Se restaurarán los valores iniciales de la demo.",
      buttons: [
        { text: "Cancelar", role: "cancel" },
        {
          text: "Restablecer",
          handler: () => {
            setPrefs({ ...INITIAL_PREFERENCES });
            setToast("Ajustes restablecidos");
          },
        },
      ],
    });
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Ajustes</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonList>
          <IonItem>
            <IonToggle
              checked={prefs.notifications}
              aria-label="Notificaciones"
              onIonChange={(event) => update("notifications", event.detail.checked)}
            >
              Notificaciones
            </IonToggle>
          </IonItem>
          <IonItem>
            <IonToggle
              checked={prefs.compact}
              aria-label="Vista compacta"
              onIonChange={(event) => update("compact", event.detail.checked)}
            >
              Vista compacta
            </IonToggle>
          </IonItem>
          <IonItem>
            <IonCheckbox
              checked={prefs.offlineSync}
              aria-label="Sincronizar en segundo plano"
              onIonChange={(event) => update("offlineSync", event.detail.checked)}
            >
              Sincronizar en segundo plano
            </IonCheckbox>
          </IonItem>
          <IonItem>
            <IonSelect
              label="Idioma"
              value={prefs.language}
              onIonChange={(event) => update("language", String(event.detail.value))}
            >
              {SETTINGS_LANGUAGES.map((language) => (
                <IonSelectOption key={language.code} value={language.code}>
                  {language.label}
                </IonSelectOption>
              ))}
            </IonSelect>
          </IonItem>
          <IonItem>
            <IonRange
              label={`Escala de texto (${prefs.textScale}px)`}
              aria-label="Escala de texto"
              min={14}
              max={20}
              step={1}
              value={prefs.textScale}
              onIonInput={(event) => update("textScale", Number(event.detail.value))}
            />
          </IonItem>
        </IonList>

        <IonRadioGroup
          value={prefs.summaries}
          aria-label="Frecuencia de resúmenes"
          onIonChange={(event) =>
            update("summaries", event.detail.value as DemoPreferences["summaries"])
          }
        >
          <IonItem>
            <IonLabel>Resumen diario</IonLabel>
            <IonRadio slot="end" value="diarios" aria-label="Resumen diario" />
          </IonItem>
          <IonItem>
            <IonLabel>Resumen semanal</IonLabel>
            <IonRadio slot="end" value="semanales" aria-label="Resumen semanal" />
          </IonItem>
          <IonItem>
            <IonLabel>Nunca</IonLabel>
            <IonRadio slot="end" value="nunca" aria-label="Nunca" />
          </IonItem>
        </IonRadioGroup>

        <div className="settings-preview mb-0" style={{ fontSize: `${prefs.textScale}px` }}>
          <p className="mini-eyebrow">Vista previa</p>
          <p className="mt-1 text-[0.82em] leading-snug font-bold text-[var(--text)]">
            {prefs.notifications ? "Notificaciones activas" : "Notificaciones pausadas"}
          </p>
          <p className="mt-1 text-[0.72em] leading-relaxed text-[var(--text-muted)]">
            {prefs.offlineSync ? "Sincronización en segundo plano" : "Solo cambios manuales"} ·{" "}
            {prefs.language.toUpperCase()} · resumen {prefs.summaries}
            {prefs.compact ? " · vista compacta" : ""}
          </p>
        </div>

        <div className="mt-4 grid gap-2">
          <IonButton expand="block" onClick={confirmSave}>
            Guardar ajustes
          </IonButton>
          <IonButton fill="outline" expand="block" onClick={confirmReset}>
            Restablecer
          </IonButton>
        </div>

        <IonToast
          isOpen={Boolean(toast)}
          message={toast}
          duration={2000}
          position="bottom"
          onDidDismiss={() => setToast("")}
        />
      </IonContent>
    </IonPage>
  );
}
