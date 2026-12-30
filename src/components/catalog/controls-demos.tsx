"use client";

import { useState, type ReactElement } from "react";

import {
  IonButton,
  IonCheckbox,
  IonChip,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonProgressBar,
  IonRadio,
  IonRadioGroup,
  IonRange,
  IonSearchbar,
  IonSelect,
  IonSelectOption,
  IonSpinner,
  IonTextarea,
  IonToggle,
} from "@/components/ionic";
import { DESTINATIONS } from "@/content/demos";

function DemoCard({
  title,
  description,
  tags,
  wide = false,
  children,
}: {
  title: string;
  description: string;
  tags: readonly string[];
  wide?: boolean;
  children: React.ReactNode;
}): ReactElement {
  return (
    <article className={wide ? "demo-card demo-card--wide" : "demo-card"}>
      <header className="demo-card-head">
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <div className="demo-tags">
          {tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </header>
      <div className="demo-stage">
        <div className="demo-inner">{children}</div>
      </div>
    </article>
  );
}

export function ControlsDemos(): ReactElement {
  const [clicks, setClicks] = useState(0);
  const [name, setName] = useState("Camila Ríos");
  const [notes, setNotes] = useState("Llevar chaqueta y botas.");
  const [query, setQuery] = useState("");
  const [notify, setNotify] = useState(true);
  const [terms, setTerms] = useState(false);
  const [plan, setPlan] = useState("mensual");
  const [volume, setVolume] = useState(45);
  const [city, setCity] = useState("bogota");
  const [activeChip, setActiveChip] = useState("Caminata");
  const [progress, setProgress] = useState(40);

  const filtered = DESTINATIONS.filter((destination) => {
    const term = query.trim().toLowerCase();
    if (!term) return true;
    return [destination.name, destination.region, ...destination.tags]
      .join(" ")
      .toLowerCase()
      .includes(term);
  }).slice(0, 3);

  const chips = ["Caminata", "Playa", "Mirador", "Café"];

  return (
    <>
      <DemoCard
        title="Botones"
        description="Variantes, tamaños y estado deshabilitado. El contador confirma que los eventos de React funcionan."
        tags={["IonButton"]}
      >
        <div className="demo-row">
          <IonButton onClick={() => setClicks((value) => value + 1)}>Sólido</IonButton>
          <IonButton fill="outline" onClick={() => setClicks((value) => value + 1)}>
            Outline
          </IonButton>
          <IonButton fill="clear" onClick={() => setClicks((value) => value + 1)}>
            Clear
          </IonButton>
          <IonButton size="small" shape="round" onClick={() => setClicks((value) => value + 1)}>
            Pequeño
          </IonButton>
          <IonButton disabled>Deshabilitado</IonButton>
        </div>
        <p className="demo-caption">
          <span>Eventos recibidos</span>
          <span className="demo-value" data-testid="button-clicks">
            {clicks} clics
          </span>
        </p>
      </DemoCard>

      <DemoCard
        title="Campos de texto"
        description="IonInput e IonTextarea controlados con etiqueta flotante y contador visible."
        tags={["IonInput", "IonTextarea"]}
      >
        <div className="demo-stack">
          <IonInput
            label="Nombre"
            labelPlacement="floating"
            fill="outline"
            value={name}
            maxlength={40}
            onIonInput={(event) => setName(String(event.detail.value ?? ""))}
          />
          <IonTextarea
            label="Notas de viaje"
            labelPlacement="floating"
            fill="outline"
            rows={2}
            value={notes}
            onIonInput={(event) => setNotes(String(event.detail.value ?? ""))}
          />
          <p className="demo-caption">
            <span>Resumen</span>
            <span className="demo-value">
              {name.length} / 40 · {notes.length} caracteres
            </span>
          </p>
        </div>
      </DemoCard>

      <DemoCard
        title="Buscador"
        description="IonSearchbar filtra destinos por nombre, región o etiqueta mientras escribes."
        tags={["IonSearchbar"]}
        wide
      >
        <IonSearchbar
          value={query}
          debounce={0}
          placeholder="Buscar destino, región o etiqueta"
          aria-label="Buscar destinos de ejemplo"
          onIonInput={(event) => setQuery(String(event.detail.value ?? ""))}
        />
        <ul className="mt-3 grid gap-2">
          {filtered.length > 0 ? (
            filtered.map((destination) => (
              <li
                key={destination.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-[var(--line)] px-3 py-2 text-sm"
              >
                <span className="font-semibold text-[var(--text)]">{destination.name}</span>
                <span className="font-mono text-[0.68rem] text-[var(--text-muted)]">
                  {destination.region}
                </span>
              </li>
            ))
          ) : (
            <li className="demo-empty">
              Sin resultados para «{query}». Prueba con «playa» o «naturaleza».
            </li>
          )}
        </ul>
        <p className="demo-caption">
          <span>Coincidencias</span>
          <span className="demo-value">{filtered.length} destinos</span>
        </p>
      </DemoCard>

      <DemoCard
        title="Interruptores, casillas y radio"
        description="Controles booleanos y selección única agrupados con IonList e IonItem."
        tags={["IonToggle", "IonCheckbox", "IonRadioGroup"]}
      >
        <IonList>
          <IonItem>
            <IonToggle checked={notify} onIonChange={(event) => setNotify(event.detail.checked)}>
              Avisos de la demo
            </IonToggle>
          </IonItem>
          <IonItem>
            <IonCheckbox checked={terms} onIonChange={(event) => setTerms(event.detail.checked)}>
              Acepto los términos de ejemplo
            </IonCheckbox>
          </IonItem>
        </IonList>
        <IonRadioGroup value={plan} onIonChange={(event) => setPlan(String(event.detail.value))}>
          <IonItem>
            <IonLabel>Plan mensual</IonLabel>
            <IonRadio slot="end" value="mensual" aria-label="Plan mensual" />
          </IonItem>
          <IonItem>
            <IonLabel>Plan anual</IonLabel>
            <IonRadio slot="end" value="anual" aria-label="Plan anual" />
          </IonItem>
        </IonRadioGroup>
        <p className="demo-caption">
          <span>Estado</span>
          <span className="demo-value">
            {notify ? "avisos on" : "avisos off"} · {terms ? "términos ok" : "sin términos"} ·{" "}
            {plan}
          </span>
        </p>
      </DemoCard>

      <DemoCard
        title="Rango y selector"
        description="IonRange e IonSelect con eventos tipados y valor reflejado fuera del componente."
        tags={["IonRange", "IonSelect"]}
      >
        <div className="demo-stack">
          <div>
            <span className="demo-field-label">Volumen de ejemplo: {volume}</span>
            <IonRange
              min={0}
              max={100}
              step={5}
              value={volume}
              aria-label="Volumen de ejemplo"
              onIonInput={(event) => setVolume(Number(event.detail.value))}
            />
          </div>
          <div>
            <span className="demo-field-label">Sede</span>
            <IonSelect
              label="Sede"
              value={city}
              onIonChange={(event) => setCity(String(event.detail.value))}
            >
              <IonSelectOption value="bogota">Bogotá</IonSelectOption>
              <IonSelectOption value="medellin">Medellín</IonSelectOption>
              <IonSelectOption value="cali">Cali</IonSelectOption>
            </IonSelect>
          </div>
          <p className="demo-caption">
            <span>Valores actuales</span>
            <span className="demo-value">
              volumen {volume} · sede {city}
            </span>
          </p>
        </div>
      </DemoCard>

      <DemoCard
        title="Chips"
        description="IonChip seleccionable con estado accesible y teclado."
        tags={["IonChip"]}
      >
        <div className="demo-row" role="group" aria-label="Filtros de ejemplo">
          {chips.map((chip) => {
            const selected = activeChip === chip;
            return (
              <IonChip
                key={chip}
                role="button"
                tabIndex={0}
                aria-pressed={selected}
                className={selected ? "chip-selected" : undefined}
                onClick={() => setActiveChip(chip)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setActiveChip(chip);
                  }
                }}
              >
                {chip}
              </IonChip>
            );
          })}
        </div>
        <p className="demo-caption">
          <span>Chip activo</span>
          <span className="demo-value">{activeChip}</span>
        </p>
      </DemoCard>

      <DemoCard
        title="Progreso y carga"
        description="IonProgressBar e IonSpinner con nombre accesible; el botón avanza el progreso."
        tags={["IonProgressBar", "IonSpinner"]}
      >
        <div className="demo-stack">
          <div>
            <div className="home-progress-row">
              <span>Progreso</span>
              <span>{progress}%</span>
            </div>
            <IonProgressBar
              value={progress / 100}
              aria-label={`Progreso de ejemplo: ${progress}%`}
            />
          </div>
          <div className="demo-row">
            <IonButton
              size="small"
              fill="outline"
              onClick={() => setProgress((value) => Math.min(100, value + 20))}
            >
              Avanzar 20%
            </IonButton>
            <IonButton size="small" fill="clear" onClick={() => setProgress(40)}>
              Reiniciar
            </IonButton>
            <span className="ml-auto inline-flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <IonSpinner name="crescent" aria-label="Cargando ejemplo" />
              Cargando
            </span>
          </div>
        </div>
      </DemoCard>
    </>
  );
}
