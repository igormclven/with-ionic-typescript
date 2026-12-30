"use client";

import { useState, type ReactElement, type ReactNode } from "react";

import {
  IonButton,
  IonContent,
  IonModal,
  useIonActionSheet,
  useIonAlert,
  useIonLoading,
  useIonPopover,
  useIonToast,
} from "@/components/ionic";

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

function PopoverDemoContent(): ReactElement {
  return (
    <div className="p-4">
      <p className="font-mono text-[0.62rem] font-semibold tracking-[0.1em] text-[var(--text-muted)] uppercase">
        IonPopover
      </p>
      <p className="mt-2 text-sm font-bold text-[var(--text)]">Panel contextual</p>
      <p className="mt-1 max-w-60 text-xs leading-relaxed text-[var(--text-muted)]">
        Se ancla al botón que lo abre y se cierra con Escape o tocando fuera.
      </p>
    </div>
  );
}

export function OverlayDemos(): ReactElement {
  const [presentToast] = useIonToast();
  const [presentAlert] = useIonAlert();
  const [presentActionSheet] = useIonActionSheet();
  const [presentLoading] = useIonLoading();
  const [presentPopover] = useIonPopover(PopoverDemoContent);
  const [modalOpen, setModalOpen] = useState(false);
  const [lastAction, setLastAction] = useState("Sin acciones todavía");

  function notify(message: string): void {
    setLastAction(message);
    void presentToast({ message, duration: 1800, position: "bottom" });
  }

  return (
    <>
      <DemoCard
        title="Toast"
        description="Aviso breve con useIonToast. Desaparece solo y anuncia el mensaje al lector de pantalla."
        tags={["useIonToast"]}
      >
        <IonButton
          onClick={() =>
            void presentToast({
              message: "Toast de ejemplo listo",
              duration: 1800,
              position: "bottom",
            })
          }
        >
          Mostrar toast
        </IonButton>
        <p className="demo-caption">
          <span>Overlay</span>
          <span className="demo-value">inferior · 1.8 s</span>
        </p>
      </DemoCard>

      <DemoCard
        title="Alerta"
        description="Confirmación modal con useIonAlert y botones con rol. Aceptar actualiza el estado de la tarjeta."
        tags={["useIonAlert"]}
      >
        <IonButton
          fill="outline"
          onClick={() =>
            void presentAlert({
              header: "¿Guardar cambios?",
              message: "Esta acción solo afecta a la demostración.",
              buttons: [
                { text: "Cancelar", role: "cancel" },
                {
                  text: "Confirmar",
                  handler: () => {
                    setLastAction("Alerta confirmada");
                    void presentToast({
                      message: "Cambios confirmados",
                      duration: 1800,
                      position: "bottom",
                    });
                  },
                },
              ],
            })
          }
        >
          Abrir alerta
        </IonButton>
        <p className="demo-caption">
          <span>Última acción</span>
          <span className="demo-value">{lastAction}</span>
        </p>
      </DemoCard>

      <DemoCard
        title="Action Sheet"
        description="Menú de acciones con useIonActionSheet; incluye una opción destructiva y cancelar."
        tags={["useIonActionSheet"]}
      >
        <IonButton
          fill="outline"
          onClick={() =>
            void presentActionSheet({
              header: "Acciones de ejemplo",
              buttons: [
                {
                  text: "Guardar",
                  handler: () => {
                    notify("Action Sheet: guardar");
                  },
                },
                {
                  text: "Compartir",
                  handler: () => {
                    notify("Action Sheet: compartir");
                  },
                },
                {
                  text: "Eliminar",
                  role: "destructive",
                  handler: () => {
                    notify("Action Sheet: eliminar");
                  },
                },
                { text: "Cancelar", role: "cancel" },
              ],
            })
          }
        >
          Abrir acciones
        </IonButton>
        <p className="demo-caption">
          <span>Última acción</span>
          <span className="demo-value">{lastAction}</span>
        </p>
      </DemoCard>

      <DemoCard
        title="Modal"
        description="IonModal controlado con isOpen y onDidDismiss. Se cierra con el botón, Escape o el backdrop."
        tags={["IonModal"]}
      >
        <IonButton onClick={() => setModalOpen(true)}>Abrir modal</IonButton>
        <p className="demo-caption">
          <span>Estado</span>
          <span className="demo-value">{modalOpen ? "abierto" : "cerrado"}</span>
        </p>
        <IonModal
          isOpen={modalOpen}
          onDidDismiss={() => setModalOpen(false)}
          aria-label="Detalle de ejemplo"
        >
          <IonContent className="ion-padding">
            <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[var(--primary-strong)] uppercase">
              IonModal
            </p>
            <h3 className="mt-3 text-2xl font-extrabold tracking-[-0.03em] text-[var(--text)]">
              Detalle de ejemplo
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-soft)]">
              El modal se monta en el IonApp raíz y hereda las variables de tema claro y oscuro. Su
              contenido es HTML normal, accesible con teclado.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <IonButton onClick={() => setModalOpen(false)}>Cerrar modal</IonButton>
              <IonButton fill="outline" onClick={() => setModalOpen(false)}>
                Entendido
              </IonButton>
            </div>
          </IonContent>
        </IonModal>
      </DemoCard>

      <DemoCard
        title="Popover"
        description="useIonPopover recibe un componente React y se ancla al evento del botón."
        tags={["useIonPopover"]}
      >
        <IonButton
          fill="outline"
          onClick={(event) => void presentPopover({ event: event.nativeEvent })}
        >
          Abrir popover
        </IonButton>
        <p className="demo-caption">
          <span>Anclaje</span>
          <span className="demo-value">evento del botón</span>
        </p>
      </DemoCard>

      <DemoCard
        title="Cargando"
        description="Indicador bloqueante temporal con useIonLoading y duración definida."
        tags={["useIonLoading"]}
      >
        <IonButton
          fill="outline"
          onClick={() =>
            void presentLoading({
              message: "Preparando la vista…",
              duration: 900,
            })
          }
        >
          Simular carga
        </IonButton>
        <p className="demo-caption">
          <span>Duración</span>
          <span className="demo-value">0.9 s</span>
        </p>
      </DemoCard>
    </>
  );
}
