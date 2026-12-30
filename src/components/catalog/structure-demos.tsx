"use client";

import { useState, type ReactElement, type ReactNode } from "react";

import {
  IonAccordion,
  IonAccordionGroup,
  IonAvatar,
  IonBadge,
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonChip,
  IonCol,
  IonGrid,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonNote,
  IonRow,
  IonSkeletonText,
  IonThumbnail,
} from "@/components/ionic";
import { checkmarkDoneOutline, leafOutline, pinOutline } from "ionicons/icons";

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
  children: ReactNode;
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

const ACCORDION_ITEMS = [
  {
    value: "empaque",
    label: "¿Cómo empacar ligero?",
    body: "Elige tres prendas base, una capa impermeable y calzado cómodo. La lista de equipaje de las recetas lo demuestra en vivo.",
  },
  {
    value: "offline",
    label: "¿Funciona sin conexión?",
    body: "El sitio es estático; las demos viven en el cliente. No hay llamadas a red ni datos externos, así que puedes abrirlo sin conexión una vez cargado.",
  },
  {
    value: "datos",
    label: "¿Dónde se guardan los ajustes?",
    body: "El tema y la configuración del laboratorio se guardan en localStorage del navegador. No se envía nada a ningún servidor.",
  },
] as const;

export function StructureDemos(): ReactElement {
  const [open, setOpen] = useState<string>("empaque");
  const [loading, setLoading] = useState(false);

  return (
    <>
      <DemoCard
        title="Tarjetas"
        description="IonCard con cabecera, subtítulo, título y contenido; las variables de tema controlan el fondo y el borde."
        tags={["IonCard"]}
      >
        <IonCard>
          <IonCardHeader>
            <IonCardSubtitle>Destino destacado</IonCardSubtitle>
            <IonCardTitle>Cañón del Chicamocha</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            Miradores amplios, viento seco y senderos de contraste. Un buen caso de prueba para
            tarjetas con poco texto y acciones claras.
          </IonCardContent>
        </IonCard>
        <div className="demo-row mt-3">
          <IonButton size="small" fill="outline">
            Guardar
          </IonButton>
          <IonButton size="small" fill="clear">
            Compartir
          </IonButton>
        </div>
      </DemoCard>

      <DemoCard
        title="Listas e items"
        description="IonList con IonItem, iconos en slot, notas y etiquetas. Ideal para ajustes y menús."
        tags={["IonList", "IonItem", "IonLabel", "IonNote"]}
      >
        <IonList>
          <IonItem>
            <IonIcon icon={leafOutline} slot="start" aria-hidden="true" />
            <IonLabel>
              <h3>Salida temprana</h3>
              <p>5:30 a. m. · punto de encuentro</p>
            </IonLabel>
            <IonNote slot="end">3 días</IonNote>
          </IonItem>
          <IonItem>
            <IonIcon icon={pinOutline} slot="start" aria-hidden="true" />
            <IonLabel>
              <h3>Región cafetera</h3>
              <p>Ruta de fincas y miradores</p>
            </IonLabel>
            <IonNote slot="end">12 km</IonNote>
          </IonItem>
          <IonItem>
            <IonIcon icon={checkmarkDoneOutline} slot="start" aria-hidden="true" />
            <IonLabel>
              <h3>Reserva confirmada</h3>
              <p>Incluye transporte local</p>
            </IonLabel>
            <IonNote slot="end">Listo</IonNote>
          </IonItem>
        </IonList>
      </DemoCard>

      <DemoCard
        title="Acordeón"
        description="IonAccordionGroup gestiona la apertura; haz clic en una cabecera para cambiar de sección."
        tags={["IonAccordionGroup", "IonAccordion"]}
      >
        <IonAccordionGroup
          value={open}
          onIonChange={(event) => {
            const value = event.detail.value;
            setOpen(typeof value === "string" ? value : (value?.[0] ?? ""));
          }}
        >
          {ACCORDION_ITEMS.map((item) => (
            <IonAccordion key={item.value} value={item.value}>
              <IonItem slot="header">
                <IonLabel>{item.label}</IonLabel>
              </IonItem>
              <div slot="content" className="p-3 text-sm leading-relaxed text-[var(--text-soft)]">
                {item.body}
              </div>
            </IonAccordion>
          ))}
        </IonAccordionGroup>
        <p className="demo-caption">
          <span>Sección abierta</span>
          <span className="demo-value">{open}</span>
        </p>
      </DemoCard>

      <DemoCard
        title="Avatares, insignias y miniaturas"
        description="Combinación de IonAvatar, IonBadge, IonNote y IonThumbnail dentro de chips y listas."
        tags={["IonAvatar", "IonBadge", "IonThumbnail"]}
      >
        <div className="demo-row">
          <IonChip>
            <IonAvatar>
              <span className="grid h-full w-full place-items-center bg-[var(--primary)] text-xs font-bold text-[var(--on-primary)]">
                CR
              </span>
            </IonAvatar>
            <IonLabel>Camila Ríos</IonLabel>
          </IonChip>
          <IonBadge>3 nuevas</IonBadge>
          <IonBadge color="success">Activa</IonBadge>
        </div>
        <IonList className="mt-3">
          <IonItem>
            <IonThumbnail slot="start">
              <span className="grid h-full w-full place-items-center bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                <IonIcon icon={leafOutline} aria-hidden="true" />
              </span>
            </IonThumbnail>
            <IonLabel>
              <h3>Valle de Cocora</h3>
              <p>Quindío · naturaleza</p>
            </IonLabel>
            <IonNote slot="end">4.9</IonNote>
          </IonItem>
          <IonItem>
            <IonThumbnail slot="start">
              <span className="grid h-full w-full place-items-center bg-[var(--primary-soft)] text-[var(--primary-strong)]">
                <IonIcon icon={pinOutline} aria-hidden="true" />
              </span>
            </IonThumbnail>
            <IonLabel>
              <h3>Desierto de la Tatacoa</h3>
              <p>Huila · cielo abierto</p>
            </IonLabel>
            <IonNote slot="end">4.5</IonNote>
          </IonItem>
        </IonList>
      </DemoCard>

      <DemoCard
        title="Cuadrícula responsive"
        description="IonGrid de 12 columnas: las celdas pasan de 6/12 a 3/12 según el ancho disponible."
        tags={["IonGrid", "IonRow", "IonCol"]}
      >
        <IonGrid className="p-0">
          <IonRow>
            {["01", "02", "03", "04"].map((cell) => (
              <IonCol key={cell} size="6" sizeMd="3">
                <div className="grid min-h-16 place-items-center rounded-xl border border-[var(--line)] bg-[var(--surface-2)] font-mono text-xs font-semibold text-[var(--primary-strong)]">
                  {cell}
                </div>
              </IonCol>
            ))}
          </IonRow>
        </IonGrid>
      </DemoCard>

      <DemoCard
        title="Esqueletos de carga"
        description="IonSkeletonText mientras llega el contenido; el botón alterna entre estado de carga y contenido real."
        tags={["IonSkeletonText"]}
      >
        <div className="rounded-xl border border-[var(--line)] p-4">
          {loading ? (
            <div aria-label="Cargando contenido de ejemplo" role="status">
              <IonSkeletonText animated style={{ width: "42%", height: "0.7rem" }} />
              <IonSkeletonText
                animated
                style={{ width: "82%", height: "1.1rem", marginTop: "0.8rem" }}
              />
              <IonSkeletonText
                animated
                style={{ width: "100%", height: "0.8rem", marginTop: "0.8rem" }}
              />
              <IonSkeletonText
                animated
                style={{ width: "72%", height: "0.8rem", marginTop: "0.5rem" }}
              />
            </div>
          ) : (
            <div>
              <p className="mini-eyebrow">Contenido cargado</p>
              <p className="mt-1 text-base font-extrabold tracking-[-0.02em] text-[var(--text)]">
                Laguna de la Cocha
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                Clima frío, aguas quietas y una interfaz pausada para leer sin prisa.
              </p>
            </div>
          )}
        </div>
        <div className="demo-row mt-3">
          <IonButton size="small" fill="outline" onClick={() => setLoading((value) => !value)}>
            {loading ? "Mostrar contenido" : "Simular carga"}
          </IonButton>
          <span className="demo-value">{loading ? "skeleton activo" : "contenido listo"}</span>
        </div>
      </DemoCard>
    </>
  );
}
