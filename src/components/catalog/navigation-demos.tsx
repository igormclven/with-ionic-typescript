"use client";

import Link from "next/link";
import { useState, type ReactElement, type ReactNode } from "react";

import {
  IonBreadcrumb,
  IonBreadcrumbs,
  IonIcon,
  IonLabel,
  IonSegment,
  IonSegmentButton,
  IonTabButton,
} from "@/components/ionic";
import { Glyph } from "@/components/ui/glyph";
import { homeOutline, personOutline, compassOutline } from "ionicons/icons";

function DemoCard({
  title,
  description,
  tags,
  children,
}: {
  title: string;
  description: string;
  tags: readonly string[];
  children: ReactNode;
}): ReactElement {
  return (
    <article className="demo-card">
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

const SEGMENT_CONTENT = {
  resumen: {
    title: "Resumen de la ruta",
    body: "Tres días, dos paradas y una lista corta. El segmento cambia la vista sin recargar la página.",
  },
  actividad: {
    title: "Actividad reciente",
    body: "Se añadieron dos elementos a la lista de equipaje y se marcó el pasaporte como empacado.",
  },
  equipo: {
    title: "Equipo",
    body: "Cuatro personas comparten la misma lista. Los cambios se mantienen en el estado local de la demo.",
  },
} as const;

type SegmentKey = keyof typeof SEGMENT_CONTENT;

const TABS = [
  {
    id: "inicio",
    label: "Inicio",
    icon: homeOutline,
    title: "Inicio",
    body: "La pestaña seleccionada cambia el contenido del marco. Sin @ionic/react-router: estado local y Next.js para las rutas reales.",
  },
  {
    id: "explorar",
    label: "Explorar",
    icon: compassOutline,
    title: "Explorar",
    body: "IonTabBar e IonTabButton aportan la barra inferior con iconos de Ionicons y estados seleccionados.",
  },
  {
    id: "perfil",
    label: "Perfil",
    icon: personOutline,
    title: "Perfil",
    body: "En una app real, cada pestaña sería una ruta de Next; aquí se demuestra el componente sin duplicar el enrutado.",
  },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function NavigationDemos(): ReactElement {
  const [segment, setSegment] = useState<SegmentKey>("resumen");
  const [tab, setTab] = useState<TabId>("inicio");
  const activeSegment = SEGMENT_CONTENT[segment];
  const activeTab = TABS.find((item) => item.id === tab) ?? TABS[0];

  return (
    <>
      <DemoCard
        title="Segmento"
        description="IonSegment e IonSegmentButton para alternar vistas dentro de una misma pantalla."
        tags={["IonSegment", "IonSegmentButton"]}
      >
        <IonSegment
          value={segment}
          aria-label="Vista de ejemplo"
          onIonChange={(event) => setSegment((event.detail.value as SegmentKey) ?? "resumen")}
        >
          <IonSegmentButton value="resumen">
            <IonLabel>Resumen</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="actividad">
            <IonLabel>Actividad</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="equipo">
            <IonLabel>Equipo</IonLabel>
          </IonSegmentButton>
        </IonSegment>
        <div className="mini-tab-screen mt-3" role="tabpanel" aria-live="polite">
          <strong>{activeSegment.title}</strong>
          <p>{activeSegment.body}</p>
        </div>
      </DemoCard>

      <DemoCard
        title="Barra de pestañas"
        description="IonTabButton con iconos y estado seleccionado dentro de un contenedor acotado. IonTabBar se omite porque su wrapper accede a window y requiere NavContext; así la demo es segura en SSR."
        tags={["IonTabButton"]}
      >
        <div className="mini-tab-demo">
          <div className="mini-tab-screen" role="tabpanel" aria-live="polite">
            <strong>{activeTab.title}</strong>
            <p>{activeTab.body}</p>
          </div>
          <div className="demo-tabbar" role="tablist" aria-label="Pestañas de ejemplo">
            {TABS.map((item) => (
              <IonTabButton
                key={item.id}
                tab={item.id}
                selected={tab === item.id}
                onClick={() => setTab(item.id)}
              >
                <IonIcon icon={item.icon} aria-hidden="true" />
                <IonLabel>{item.label}</IonLabel>
              </IonTabButton>
            ))}
          </div>
        </div>
      </DemoCard>

      <DemoCard
        title="Migas de pan"
        description="IonBreadcrumbs con enlaces reales a las rutas del laboratorio y separador por defecto."
        tags={["IonBreadcrumbs", "IonBreadcrumb"]}
      >
        <IonBreadcrumbs aria-label="Ejemplo de migas de pan">
          <IonBreadcrumb href="/">Inicio</IonBreadcrumb>
          <IonBreadcrumb href="/componentes">Componentes</IonBreadcrumb>
          <IonBreadcrumb>Navegación</IonBreadcrumb>
        </IonBreadcrumbs>
        <p className="demo-caption">
          <span>Ruta de ejemplo</span>
          <span className="demo-value">Inicio / Componentes / Navegación</span>
        </p>
      </DemoCard>

      <DemoCard
        title="Enlaces Next"
        description="Los enlaces del sitio usan next/link; Ionic aporta los componentes, no el enrutado."
        tags={["next/link"]}
      >
        <div className="demo-row">
          <Link href="/" className="btn btn-secondary btn-small">
            Ir al inicio
            <Glyph name="arrowForward" size={14} />
          </Link>
          <Link href="/laboratorio" className="btn btn-primary btn-small">
            Abrir laboratorio
            <Glyph name="palette" size={14} />
          </Link>
          <Link href="/como-funciona" className="btn btn-ghost btn-small">
            Leer la guía
          </Link>
        </div>
        <p className="demo-caption">
          <span>Navegación</span>
          <span className="demo-value">cliente · prefetch · foco</span>
        </p>
      </DemoCard>
    </>
  );
}
