export type RecipeId = "equipaje" | "explorar" | "ajustes";

export interface Recipe {
  id: RecipeId;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: readonly string[];
  code: string;
  codeLabel: string;
}

export const RECIPES: readonly Recipe[] = [
  {
    id: "equipaje",
    label: "Equipaje",
    eyebrow: "Receta 01 · Listas",
    title: "Lista de equipaje con swipe y reordenado",
    description:
      "Una lista viva que combina IonItemSliding, campos controlados, arrastre con Pointer Events y un toast con deshacer. Todo el estado vive en React y se puede manejar con teclado o gesto.",
    bullets: [
      "Añade elementos con validación; el progreso se actualiza al marcar.",
      "Marca lo empacado y observa el progreso de la lista.",
      "Elimina desde el botón o deslizando, y reordena con el asa (puntero o flechas arriba/abajo).",
      "Deshaz la última eliminación desde el toast.",
    ],
    codeLabel: "PackingList.tsx",
    code: `"use client";

import { useRef, useState } from "react";
import {
  IonButton, IonCheckbox, IonContent, IonHeader, IonInput, IonItem,
  IonLabel, IonList, IonPage, IonProgressBar, IonTitle, IonToast, IonToolbar,
} from "@/components/ionic";

export function PackingList() {
  const [items, setItems] = useState(INITIAL_PACKING);
  const [draft, setDraft] = useState("");
  const [toast, setToast] = useState("");
  const dragRef = useRef<{ id: string; pointerId: number } | null>(null);

  function addItem() {
    const label = draft.trim();
    if (!label) return;
    setItems((current) => [
      ...current,
      { id: crypto.randomUUID(), label, category: "Campo", packed: false },
    ]);
    setDraft("");
  }

  function move(id: string, to: number) {
    setItems((current) => {
      const from = current.findIndex((item) => item.id === id);
      if (from < 0 || to < 0 || to >= current.length || from === to) return current;
      const next = [...current];
      const [moved] = next.splice(from, 1);
      if (moved) next.splice(to, 0, moved);
      return next;
    });
  }

  function targetIndex(clientY: number): number {
    const rows = [...document.querySelectorAll<HTMLElement>("[data-reorder-row]")];
    const direct = rows.findIndex((row) => {
      const rect = row.getBoundingClientRect();
      return clientY >= rect.top && clientY <= rect.bottom;
    });
    if (direct >= 0) return direct;
    return clientY < (rows[0]?.getBoundingClientRect().top ?? 0) ? 0 : rows.length - 1;
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar><IonTitle>Equipaje</IonTitle></IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <form onSubmit={(event) => { event.preventDefault(); addItem(); }}>
          <IonInput
            label="Nuevo elemento"
            labelPlacement="floating"
            fill="outline"
            value={draft}
            onIonInput={(event) => setDraft(String(event.detail.value ?? ""))}
          />
          <IonButton type="submit" expand="block">Añadir</IonButton>
        </form>
        <IonList>
          {items.map((item, index) => (
            <div key={item.id} data-reorder-row>
              <IonItem>
                <IonCheckbox
                  slot="start"
                  checked={item.packed}
                  onIonChange={({ detail }) => setItems((current) =>
                    current.map((entry) =>
                      entry.id === item.id ? { ...entry, packed: detail.checked } : entry,
                    ),
                  )}
                >
                  <IonLabel>{item.label}</IonLabel>
                </IonCheckbox>
                <button
                  type="button"
                  slot="end"
                  aria-label={\`Reordenar \${item.label}: arrastra o usa las flechas\`}
                  onPointerDown={(event) => {
                    event.currentTarget.setPointerCapture(event.pointerId);
                    dragRef.current = { id: item.id, pointerId: event.pointerId };
                  }}
                  onPointerMove={(event) => {
                    if (dragRef.current?.pointerId !== event.pointerId) return;
                    const to = targetIndex(event.clientY);
                    if (to !== index) move(item.id, to);
                  }}
                  onPointerUp={() => { dragRef.current = null; }}
                  onPointerCancel={() => { dragRef.current = null; }}
                  onKeyDown={(event) => {
                    if (event.key === "ArrowUp") move(item.id, index - 1);
                    if (event.key === "ArrowDown") move(item.id, index + 1);
                  }}
                >
                  ⋮⋮
                </button>
              </IonItem>
            </div>
          ))}
        </IonList>
        <IonToast
          isOpen={Boolean(toast)}
          message={toast}
          duration={2600}
          onDidDismiss={() => setToast("")}
        />
      </IonContent>
    </IonPage>
  );
}`,
  },
  {
    id: "explorar",
    label: "Explorar",
    eyebrow: "Receta 02 · Búsqueda",
    title: "Explorador con buscador, filtros y modal",
    description:
      "Un explorador de destinos que filtra en tiempo real por texto y categoría. El detalle se abre en un IonModal controlado y la URL no cambia porque es una demo autocontenida.",
    bullets: [
      "IonSearchbar filtra por nombre, región o etiqueta.",
      "IonSegment alterna entre Todos, Naturaleza, Playa y Montaña.",
      "Estado vacío con acción para limpiar filtros.",
      "Detalle en IonModal con cierre por botón y Escape.",
    ],
    codeLabel: "ExploreDemo.tsx",
    code: `"use client";

import { useMemo, useState } from "react";
import {
  IonButton, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle,
  IonCardTitle, IonChip, IonContent, IonHeader, IonIcon, IonLabel,
  IonModal, IonPage, IonSearchbar, IonSegment, IonSegmentButton,
  IonTitle, IonToolbar,
} from "@/components/ionic";
import { leafOutline, sunnyOutline, trailSignOutline } from "ionicons/icons";

type Filter = "todos" | "Naturaleza" | "Playa" | "Montaña";

export function ExploreDemo() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("todos");
  const [selected, setSelected] = useState<Destination | null>(null);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    return DESTINATIONS.filter((place) => {
      const matchesFilter = filter === "todos" || place.category === filter;
      const haystack = [place.name, place.region, ...place.tags].join(" ").toLowerCase();
      return matchesFilter && (!term || haystack.includes(term));
    });
  }, [filter, query]);

  return (
    <IonPage>
      <IonHeader><IonToolbar><IonTitle>Explorar</IonTitle></IonToolbar></IonHeader>
      <IonContent className="ion-padding">
        <IonSearchbar
          value={query}
          placeholder="Buscar destino, región o etiqueta"
          onIonInput={(event) => setQuery(String(event.detail.value ?? ""))}
        />
        <IonSegment value={filter} scrollable onIonChange={({ detail }) => setFilter(detail.value as Filter)}>
          {["todos", "Naturaleza", "Playa", "Montaña"].map((value) => (
            <IonSegmentButton key={value} value={value}>
              <IonLabel>{value === "todos" ? "Todos" : value}</IonLabel>
            </IonSegmentButton>
          ))}
        </IonSegment>
        {results.map((place) => (
          <IonCard key={place.id} button onClick={() => setSelected(place)}>
            <IonCardHeader>
              <IonCardSubtitle>{place.region} · {place.days} días</IonCardSubtitle>
              <IonCardTitle>{place.name}</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>{place.summary}</IonCardContent>
          </IonCard>
        ))}
        <IonModal isOpen={Boolean(selected)} onDidDismiss={() => setSelected(null)}>
          {/* Detalle del destino + botón Cerrar */}
        </IonModal>
      </IonContent>
    </IonPage>
  );
}`,
  },
  {
    id: "ajustes",
    label: "Ajustes",
    eyebrow: "Receta 03 · Formularios",
    title: "Panel de ajustes con confirmación",
    description:
      "Formularios controlados que combinan IonToggle, IonCheckbox, IonRange, IonSelect y radio buttons. Guardar abre un IonAlert de confirmación y responde con un toast.",
    bullets: [
      "Controles controlados con una vista previa de texto en vivo.",
      "Selección de idioma con IonSelect y escala tipográfica con IonRange.",
      "Guardar pide confirmación con IonAlert antes de aplicar.",
      "Restablecer devuelve los valores iniciales y avisa con toast.",
    ],
    codeLabel: "SettingsDemo.tsx",
    code: `"use client";

import { useState } from "react";
import {
  IonButton, IonCheckbox, IonContent, IonHeader, IonItem, IonLabel,
  IonList, IonPage, IonRadio, IonRadioGroup, IonRange, IonSelect,
  IonSelectOption, IonTitle, IonToast, IonToggle, IonToolbar,
  useIonAlert,
} from "@/components/ionic";

export function SettingsDemo() {
  const [prefs, setPrefs] = useState(INITIAL_PREFERENCES);
  const [toast, setToast] = useState("");
  const [presentAlert] = useIonAlert();

  function update<K extends keyof DemoPreferences>(key: K, value: DemoPreferences[K]) {
    setPrefs((current) => ({ ...current, [key]: value }));
  }

  return (
    <IonPage>
      <IonHeader><IonToolbar><IonTitle>Ajustes</IonTitle></IonToolbar></IonHeader>
      <IonContent className="ion-padding">
        <IonList inset>
          <IonItem>
            <IonToggle checked={prefs.notifications} onIonChange={({ detail }) => update("notifications", detail.checked)}>
              Notificaciones
            </IonToggle>
          </IonItem>
          <IonItem>
            <IonCheckbox checked={prefs.offlineSync} onIonChange={({ detail }) => update("offlineSync", detail.checked)}>
              Sincronizar en segundo plano
            </IonCheckbox>
          </IonItem>
          <IonItem>
            <IonSelect label="Idioma" value={prefs.language} onIonChange={({ detail }) => update("language", detail.value)}>
              {SETTINGS_LANGUAGES.map((language) => (
                <IonSelectOption key={language.code} value={language.code}>{language.label}</IonSelectOption>
              ))}
            </IonSelect>
          </IonItem>
          <IonItem>
            <IonRange label="Escala de texto" min={14} max={20} step={1} pin value={prefs.textScale} onIonInput={({ detail }) => update("textScale", Number(detail.value))} />
          </IonItem>
        </IonList>
        <IonButton expand="block" onClick={() => void presentAlert({
          header: "¿Guardar cambios?",
          message: "Los ajustes se aplicarán solo a esta demostración.",
          buttons: [
            { text: "Cancelar", role: "cancel" },
            { text: "Guardar", handler: () => setToast("Ajustes guardados en la demo") },
          ],
        })}>Guardar ajustes</IonButton>
        <IonToast isOpen={Boolean(toast)} message={toast} duration={2000} onDidDismiss={() => setToast("")} />
      </IonContent>
    </IonPage>
  );
}`,
  },
] as const;
