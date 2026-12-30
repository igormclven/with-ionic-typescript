"use client";

import { useMemo, useState, type ReactElement } from "react";

import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonChip,
  IonContent,
  IonHeader,
  IonIcon,
  IonLabel,
  IonModal,
  IonPage,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonTitle,
  IonToolbar,
} from "@/components/ionic";
import { DESTINATIONS, type Destination } from "@/content/demos";
import { leafOutline, partlySunnyOutline, trailSignOutline } from "ionicons/icons";

type Filter = "todos" | "Naturaleza" | "Playa" | "Montaña";

const FILTERS: readonly Filter[] = ["todos", "Naturaleza", "Playa", "Montaña"];

const ICONS = {
  leaf: leafOutline,
  sun: partlySunnyOutline,
  trail: trailSignOutline,
} as const;

export function ExploreDemo(): ReactElement {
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

  function clearFilters(): void {
    setQuery("");
    setFilter("todos");
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Explorar</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonSearchbar
          value={query}
          debounce={0}
          placeholder="Buscar destino"
          aria-label="Buscar destinos"
          onIonInput={(event) => setQuery(String(event.detail.value ?? ""))}
        />
        <IonSegment
          value={filter}
          aria-label="Filtrar por categoría"
          onIonChange={(event) => setFilter((event.detail.value as Filter) ?? "todos")}
        >
          {FILTERS.map((value) => (
            <IonSegmentButton key={value} value={value}>
              <IonLabel>{value === "todos" ? "Todos" : value}</IonLabel>
            </IonSegmentButton>
          ))}
        </IonSegment>

        <div className="mt-3 flex items-center justify-between gap-2">
          <p className="mini-muted" aria-live="polite">
            {results.length} {results.length === 1 ? "destino" : "destinos"}
          </p>
          {query || filter !== "todos" ? (
            <button
              type="button"
              className="text-[0.68rem] font-semibold text-[var(--primary-strong)] underline-offset-2 hover:underline"
              onClick={clearFilters}
            >
              Limpiar filtros
            </button>
          ) : null}
        </div>

        {results.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-[var(--line-strong)] p-4 text-center">
            <p className="text-sm font-bold text-[var(--text)]">Sin resultados</p>
            <p className="mini-muted mt-1">
              No hay destinos que coincidan con «{query || filter}». Prueba otra búsqueda.
            </p>
            <IonButton className="mt-3" size="small" fill="outline" onClick={clearFilters}>
              Limpiar filtros
            </IonButton>
          </div>
        ) : (
          <div className="explore-results mt-3 grid gap-3">
            {results.map((place) => (
              <IonCard
                key={place.id}
                button
                onClick={() => setSelected(place)}
                aria-label={`Ver detalle de ${place.name}`}
              >
                <IonCardHeader>
                  <IonCardSubtitle>
                    {place.region} · {place.days} días · ★ {place.rating}
                  </IonCardSubtitle>
                  <IonCardTitle>{place.name}</IonCardTitle>
                </IonCardHeader>
                <IonCardContent>
                  <div className="explore-summary">
                    <IonIcon icon={ICONS[place.icon]} aria-hidden="true" />
                    <span>{place.summary}</span>
                  </div>
                  <div className="preview-chips">
                    {place.tags.map((tag) => (
                      <IonChip key={tag}>
                        <IonLabel>{tag}</IonLabel>
                      </IonChip>
                    ))}
                  </div>
                </IonCardContent>
              </IonCard>
            ))}
          </div>
        )}

        <IonModal
          isOpen={Boolean(selected)}
          onDidDismiss={() => setSelected(null)}
          aria-label={selected ? `Detalle de ${selected.name}` : "Detalle de destino"}
        >
          <IonContent className="ion-padding">
            {selected ? (
              <>
                <p className="mini-eyebrow">
                  {selected.category} · {selected.region}
                </p>
                <h3 className="mini-title mt-1">{selected.name}</h3>
                <p className="mini-muted mt-2">{selected.summary}</p>
                <div className="preview-chips">
                  {selected.tags.map((tag) => (
                    <IonChip key={tag}>
                      <IonLabel>{tag}</IonLabel>
                    </IonChip>
                  ))}
                </div>
                <div className="preview-list">
                  <div className="preview-list-row">
                    <span>Duración sugerida</span>
                    <strong>{selected.days} días</strong>
                  </div>
                  <div className="preview-list-row">
                    <span>Valoración</span>
                    <strong>★ {selected.rating}</strong>
                  </div>
                </div>
                <IonButton className="mt-4" expand="block" onClick={() => setSelected(null)}>
                  Cerrar detalle
                </IonButton>
              </>
            ) : null}
          </IonContent>
        </IonModal>
      </IonContent>
    </IonPage>
  );
}
