export interface PackingItem {
  id: string;
  label: string;
  category: "Documentos" | "Ropa" | "Tecnología" | "Campo";
  packed: boolean;
}

export const INITIAL_PACKING: readonly PackingItem[] = [
  { id: "pasaporte", label: "Pasaporte digital", category: "Documentos", packed: true },
  { id: "cargador", label: "Cargador universal", category: "Tecnología", packed: true },
  { id: "chaqueta", label: "Chaqueta impermeable", category: "Ropa", packed: false },
  { id: "camara", label: "Cámara compacta", category: "Tecnología", packed: false },
  { id: "botella", label: "Botella térmica", category: "Campo", packed: false },
  { id: "cuaderno", label: "Cuaderno de viaje", category: "Campo", packed: true },
  { id: "botas", label: "Botas de caminata", category: "Ropa", packed: false },
] as const;

export type DestinationCategory = "Naturaleza" | "Playa" | "Montaña";

export interface Destination {
  id: string;
  name: string;
  region: string;
  category: DestinationCategory;
  days: number;
  rating: number;
  icon: "leaf" | "sun" | "trail";
  summary: string;
  tags: readonly string[];
}

export const DESTINATIONS: readonly Destination[] = [
  {
    id: "cocora",
    name: "Valle de Cocora",
    region: "Quindío",
    category: "Naturaleza",
    days: 3,
    rating: 4.9,
    icon: "leaf",
    summary:
      "Caminata entre palmas de cera, niebla temprana y rutas de finca cafetera. Ideal para desconectar con poco equipaje.",
    tags: ["Caminata", "Niebla", "Café"],
  },
  {
    id: "chicamocha",
    name: "Cañón del Chicamocha",
    region: "Santander",
    category: "Montaña",
    days: 4,
    rating: 4.7,
    icon: "trail",
    summary:
      "Miradores amplios, viento seco y senderos de contraste. Un escenario perfecto para probar listas y mapas sin conexión.",
    tags: ["Mirador", "Sendero", "Sol"],
  },
  {
    id: "tayrona",
    name: "Parque Tayrona",
    region: "Magdalena",
    category: "Playa",
    days: 5,
    rating: 4.8,
    icon: "sun",
    summary:
      "Playas de arena gruesa, sombra de árboles y caminos que combinan selva con mar. Equipaje ligero y resistente al agua.",
    tags: ["Playa", "Selva", "Snorkel"],
  },
  {
    id: "cocha",
    name: "Laguna de la Cocha",
    region: "Nariño",
    category: "Naturaleza",
    days: 2,
    rating: 4.6,
    icon: "leaf",
    summary:
      "Clima frío, aguas quietas y embarcaciones locales. Una escapada corta para una interfaz tranquila y de lectura pausada.",
    tags: ["Laguna", "Frío", "Bote"],
  },
  {
    id: "tatacoa",
    name: "Desierto de la Tatacoa",
    region: "Huila",
    category: "Montaña",
    days: 3,
    rating: 4.5,
    icon: "trail",
    summary:
      "Cielo abierto, formaciones ocres y noches de observación. El mejor caso de prueba para modos oscuros y alto contraste.",
    tags: ["Desierto", "Estrellas", "Calor"],
  },
  {
    id: "palomino",
    name: "Palomino",
    region: "La Guajira",
    category: "Playa",
    days: 4,
    rating: 4.7,
    icon: "sun",
    summary:
      "Mar Caribe, ríos que bajan de la sierra y ritmo lento. Una receta sencilla para un buscador con filtros y estados vacíos.",
    tags: ["Caribe", "Río", "Descanso"],
  },
] as const;

export const SETTINGS_LANGUAGES = [
  { code: "es", label: "Español (Colombia)" },
  { code: "en", label: "English" },
  { code: "pt", label: "Português" },
] as const;

export interface DemoPreferences {
  notifications: boolean;
  compact: boolean;
  offlineSync: boolean;
  language: string;
  textScale: number;
  summaries: "diarios" | "semanales" | "nunca";
}

export const INITIAL_PREFERENCES: DemoPreferences = {
  notifications: true,
  compact: false,
  offlineSync: true,
  language: "es",
  textScale: 16,
  summaries: "diarios",
};
