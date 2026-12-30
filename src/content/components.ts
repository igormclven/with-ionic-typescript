export type ComponentGroupId = "controles" | "estructura" | "superposiciones" | "navegacion";

export interface ComponentEntry {
  name: string;
  detail: string;
}

export interface ComponentGroup {
  id: ComponentGroupId;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  items: readonly ComponentEntry[];
}

export const COMPONENT_GROUPS: readonly ComponentGroup[] = [
  {
    id: "controles",
    label: "Controles",
    eyebrow: "01 · Entrada y acción",
    title: "Controles que responden al tacto",
    description:
      "Componentes de formulario con estado controlado desde React. Todos los cambios se reflejan en vivo y se pueden recorrer con teclado.",
    items: [
      {
        name: "IonButton",
        detail: "Variantes sólidas, outline y clear; tamaños, formas y estado deshabilitado.",
      },
      {
        name: "IonInput · IonTextarea",
        detail: "Campos controlados con etiqueta flotante y contador de caracteres.",
      },
      {
        name: "IonSearchbar",
        detail: "Búsqueda instantánea con devolución de eventos tipados y estado vacío.",
      },
      {
        name: "IonToggle",
        detail: "Interruptor booleano con etiqueta accesible y estado sincronizado.",
      },
      {
        name: "IonCheckbox · IonRadioGroup",
        detail: "Selección múltiple y única con etiquetas dentro de IonItem.",
      },
      { name: "IonRange", detail: "Deslizador con valor visible y soporte de teclado." },
      { name: "IonSelect", detail: "Selector nativo accesible con IonSelectOption." },
      { name: "IonChip", detail: "Chips seleccionables y filtros compactos." },
      { name: "IonProgressBar", detail: "Progreso determinado y animación accesible." },
      { name: "IonSpinner", detail: "Indicador de carga con nombre accesible." },
    ],
  },
  {
    id: "estructura",
    label: "Estructura",
    eyebrow: "02 · Superficies y datos",
    title: "Estructura para contenido claro",
    description:
      "Bloques de composición para ordenar listas, jerarquías y estados de carga sin salir del lenguaje de Ionic.",
    items: [
      {
        name: "IonCard",
        detail: "Tarjetas con cabecera, contenido y acciones; bordes y sombras del tema.",
      },
      {
        name: "IonList · IonItem",
        detail: "Listas densas con slots para iconos, notas, insignias y separadores.",
      },
      {
        name: "IonAccordion",
        detail: "Grupo de acordeones con control de apertura múltiple o única.",
      },
      { name: "IonGrid", detail: "Cuadrícula responsive de 12 columnas con columnas adaptables." },
      {
        name: "IonAvatar · IonThumbnail",
        detail: "Identidad compacta con iniciales y miniaturas.",
      },
      { name: "IonBadge · IonNote", detail: "Etiquetas de estado y metadatos secundarios." },
      { name: "IonSkeletonText", detail: "Placeholder de carga con animación suave." },
    ],
  },
  {
    id: "superposiciones",
    label: "Superposiciones",
    eyebrow: "03 · Capas y feedback",
    title: "Feedback que aparece en su sitio",
    description:
      "Hooks y componentes controlados para avisos breves, confirmaciones y detalles. Se abren con botones reales y se cierran con Escape o acción explícita.",
    items: [
      {
        name: "useIonToast",
        detail: "Aviso efímero tras una acción; mensaje con aria-live del componente.",
      },
      { name: "useIonAlert", detail: "Confirmación modal con botones cancelar y aceptar." },
      {
        name: "useIonActionSheet",
        detail: "Menú de acciones inferiores con opciones destructivas.",
      },
      { name: "useIonLoading", detail: "Indicador bloqueante temporal con mensaje." },
      { name: "useIonPopover", detail: "Panel contextual anclado a un botón." },
      { name: "IonModal", detail: "Modal controlado con cabecera, contenido y cierre por Escape." },
    ],
  },
  {
    id: "navegacion",
    label: "Navegación",
    eyebrow: "04 · Orientación",
    title: "Navegación sin duplicar el router",
    description:
      "Next.js gestiona las URLs del sitio; Ionic aporta los patrones visuales de orientación dentro de las demos y los enlaces nativos usan next/link.",
    items: [
      {
        name: "IonSegment",
        detail: "Segmento con indicador deslizante para cambiar vistas dentro de una pantalla.",
      },
      {
        name: "IonTabButton",
        detail:
          "Botones de pestaña con iconos y estado seleccionado en una barra local; IonTabBar se omite por su dependencia de NavContext/window en SSR.",
      },
      { name: "IonBreadcrumbs", detail: "Migas de pan con enlaces reales y separador accesible." },
      {
        name: "next/link",
        detail: "Navegación cliente entre rutas del laboratorio con foco y estado activo.",
      },
    ],
  },
] as const;

export const TOTAL_COMPONENT_DEMOS = COMPONENT_GROUPS.reduce(
  (total, group) => total + group.items.length,
  0,
);

export function getGroupBySlug(slug: ComponentGroupId): ComponentGroup | undefined {
  return COMPONENT_GROUPS.find((group) => group.id === slug);
}
