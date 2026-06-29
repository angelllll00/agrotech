/* ------------------------------------------------------------------ */
/*  Especies y Categorías — Gestión Ganadera                          */
/* ------------------------------------------------------------------ */

export const ESPECIES = [
  "Bovino",
  "Bufalino",
  "Equino",
  "Ovino",
  "Caprino",
  "Porcino",
  "Felino",
  "Canino",
] as const;

export type Especie = (typeof ESPECIES)[number];

export const CATEGORIAS_POR_ESPECIE: Record<Especie, string[]> = {
  Bovino: ["Vaca", "Novilla", "Toro", "Becerra", "Becerro", "Mauta", "Maute"],
  Bufalino: ["Búfala", "Búfalo", "Ternera", "Ternero"],
  Equino: ["Caballo", "Yegua", "Potro", "Potranca", "Mula"],
  Ovino: ["Oveja", "Carnero", "Borrega", "Borrego", "Cordero"],
  Caprino: ["Cabra", "Macho Cabrío", "Cabrita", "Cabrito"],
  Porcino: ["Cerda", "Verraco", "Lechona", "Lechón", "Cochina", "Cochino"],
  Felino: ["Gato", "Gata"],
  Canino: ["Perro", "Perra", "Cachorro", "Cachorra"],
};

/* Color palette for each especie */
export const ESPECIE_COLORS: Record<Especie, string> = {
  Bovino: "#059669",
  Bufalino: "#1d4ed8",
  Equino: "#92400e",
  Ovino: "#7c2d12",
  Caprino: "#a16207",
  Porcino: "#db2777",
  Felino: "#8b5cf6",
  Canino: "#f59e0b",
};

/* Category color palettes per especie */
export const CATEGORIA_COLORS: Record<Especie, Record<string, string>> = {
  Bovino: {
    Vaca: "#059669",
    Novilla: "#0d9488",
    Toro: "#d97706",
    Becerra: "#ec4899",
    Becerro: "#f97316",
    Mauta: "#8b5cf6",
    Maute: "#6366f1",
  },
  Bufalino: {
    "Búfala": "#1d4ed8",
    "Búfalo": "#2563eb",
    "Ternera": "#60a5fa",
    "Ternero": "#93c5fd",
  },
  Equino: {
    "Caballo": "#92400e",
    "Yegua": "#b45309",
    "Potro": "#d97706",
    "Potranca": "#f59e0b",
    "Mula": "#78350f",
  },
  Ovino: {
    "Oveja": "#7c2d12",
    "Carnero": "#9a3412",
    "Borrega": "#c2410c",
    "Borrego": "#ea580c",
    "Cordero": "#fb923c",
  },
  Caprino: {
    "Cabra": "#a16207",
    "Macho Cabrío": "#ca8a04",
    "Cabrita": "#eab308",
    "Cabrito": "#facc15",
  },
  Porcino: {
    "Cerda": "#db2777",
    "Verraco": "#be185d",
    "Lechona": "#ec4899",
    "Lechón": "#f472b6",
    "Cochina": "#f9a8d4",
    "Cochino": "#fbcfe8",
  },
  Felino: {
    "Gato": "#7c3aed",
    "Gata": "#a78bfa",
  },
  Canino: {
    "Perro": "#d97706",
    "Perra": "#f59e0b",
    "Cachorro": "#fbbf24",
    "Cachorra": "#fde68a",
  },
};

export function getCategorias(especie: string): string[] {
  return CATEGORIAS_POR_ESPECIE[especie as Especie] || [];
}
