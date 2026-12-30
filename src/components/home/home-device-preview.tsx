"use client";

import { useMemo, useState, type ReactElement } from "react";

import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonCheckbox,
  IonChip,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonProgressBar,
  IonRange,
  IonSegment,
  IonSegmentButton,
  IonTitle,
  IonToast,
  IonToggle,
  IonToolbar,
} from "@/components/ionic";
import { DESTINATIONS, INITIAL_PACKING } from "@/content/demos";
import { leafOutline, partlySunnyOutline, trailSignOutline } from "ionicons/icons";

type View = "hoy" | "ruta" | "ajustes";

const INITIAL_CHECKS: Record<string, boolean> = {
  pasaporte: true,
  chaqueta: false,
  camara: true,
};

function DestinationIcon({ icon }: { icon: "leaf" | "sun" | "trail" }): ReactElement {
  const map = { leaf: leafOutline, sun: partlySunnyOutline, trail: trailSignOutline } as const;
  return <IonIcon icon={map[icon]} aria-hidden="true" />;
}

export function HomeDevicePreview(): ReactElement {
  const [view, setView] = useState<View>("hoy");
  const [checks, setChecks] = useState(INITIAL_CHECKS);
  const [notifications, setNotifications] = useState(true);
  const [scale, setScale] = useState(16);
  const [toast, setToast] = useState("");

  const packed = useMemo(() => Object.values(checks).filter(Boolean).length, [checks]);
  const total = Object.keys(checks).length;
  const progress = packed / total;
  const quickItems = INITIAL_PACKING.filter((item) => item.id in checks);
  const destinations = DESTINATIONS.slice(0, 2);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Ionic UI Lab</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="mini-eyebrow">Demo viva</p>
          <IonChip className="chip-selected">
            <IonLabel>v2.0</IonLabel>
          </IonChip>
        </div>

        <IonSegment
          value={view}
          aria-label="Vista de la demo"
          onIonChange={(event) => setView((event.detail.value as View) ?? "hoy")}
        >
          <IonSegmentButton value="hoy">
            <IonLabel>Hoy</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="ruta">
            <IonLabel>Ruta</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="ajustes">
            <IonLabel>Ajustes</IonLabel>
          </IonSegmentButton>
        </IonSegment>

        {view === "hoy" ? (
          <div className="mt-4">
            <h3 className="mini-title">Tu maleta, lista.</h3>
            <p className="mini-muted mt-1">
              Marca lo que ya empacaste. El progreso y el estado viven en React.
            </p>
            <div className="mt-4">
              <div className="home-progress-row">
                <span>Empacado</span>
                <span>
                  {packed} de {total}
                </span>
              </div>
              <IonProgressBar
                value={progress}
                aria-label={`Progreso de equipaje: ${packed} de ${total}`}
              />
            </div>
            <IonList className="mt-2">
              {quickItems.map((item) => (
                <IonItem key={item.id}>
                  <IonCheckbox
                    slot="start"
                    checked={checks[item.id] ?? false}
                    aria-label={item.label}
                    onIonChange={(event) =>
                      setChecks((current) => ({ ...current, [item.id]: event.detail.checked }))
                    }
                  />
                  <IonLabel>{item.label}</IonLabel>
                </IonItem>
              ))}
            </IonList>
            <IonButton
              expand="block"
              onClick={() => setToast(`Listo: ${packed} de ${total} elementos empacados`)}
            >
              Ver resumen
            </IonButton>
          </div>
        ) : null}

        {view === "ruta" ? (
          <div className="mt-4">
            <h3 className="mini-title">Dos paradas, poco ruido.</h3>
            <p className="mini-muted mt-1">Tarjetas Ionic con iconos inline de Ionicons 8.</p>
            <div className="mt-3 grid gap-2">
              {destinations.map((destination) => (
                <div key={destination.id} className="home-destination">
                  <div>
                    <strong>{destination.name}</strong>
                    <span>
                      {destination.region} · {destination.days} días
                    </span>
                  </div>
                  <span className="home-destination-icon">
                    <DestinationIcon icon={destination.icon} />
                  </span>
                </div>
              ))}
            </div>
            <IonCard className="mt-3">
              <IonCardHeader>
                <IonCardSubtitle>Recomendación</IonCardSubtitle>
                <IonCardTitle>Valle de Cocora</IonCardTitle>
              </IonCardHeader>
              <IonCardContent>
                Niebla temprana, palmas de cera y una lista de equipaje corta.
              </IonCardContent>
            </IonCard>
            <IonButton
              fill="outline"
              expand="block"
              onClick={() => setToast("Ruta guardada en la demo")}
            >
              Guardar ruta
            </IonButton>
          </div>
        ) : null}

        {view === "ajustes" ? (
          <div className="mt-4">
            <h3 className="mini-title">Ajusta la demo.</h3>
            <p className="mini-muted mt-1">IonToggle e IonRange controlados con estado local.</p>
            <IonList className="mt-2">
              <IonItem>
                <IonToggle
                  checked={notifications}
                  onIonChange={(event) => setNotifications(event.detail.checked)}
                >
                  Notificaciones
                </IonToggle>
              </IonItem>
              <IonItem>
                <IonRange
                  label="Escala"
                  aria-label="Escala de texto"
                  min={14}
                  max={20}
                  step={1}
                  value={scale}
                  onIonInput={(event) => setScale(Number(event.detail.value))}
                />
              </IonItem>
            </IonList>
            <p className="mini-muted">
              Notificaciones {notifications ? "activas" : "pausadas"} · escala {scale}px
            </p>
            <IonButton
              expand="block"
              onClick={() => setToast("Preferencias de la demo actualizadas")}
            >
              Aplicar
            </IonButton>
          </div>
        ) : null}

        <IonToast
          isOpen={Boolean(toast)}
          message={toast}
          duration={1600}
          position="bottom"
          onDidDismiss={() => setToast("")}
        />
      </IonContent>
    </IonPage>
  );
}
