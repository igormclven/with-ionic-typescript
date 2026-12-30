/**
 * Inicialización de Ionic como efecto lateral.
 *
 * Debe evaluarse ANTES de cargar `@ionic/react`: Ionic 9 registra los custom
 * elements al importarse y, si `initialize()` no ha configurado el modo
 * todavía, los elementos presentes en el HTML de SSR se actualizan con hojas
 * de estilo vacías (0 reglas) y se ven sin estilos.
 *
 * Por eso los componentes importan siempre desde `@/components/ionic`, que
 * importa este archivo antes de reexportar `@ionic/react`.
 */
import { initialize } from "@ionic/core/components";

if (typeof document !== "undefined") {
  document.documentElement.classList.add("ion-ce");
}

initialize({ mode: "md" });

export const IONIC_MODE = "md" as const;
