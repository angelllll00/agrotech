/* ------------------------------------------------------------------ */
/*  Especies y Categorías — Gestión Ganadera                          */
/* ------------------------------------------------------------------ */

export const ESPECIES = [
  "Bovino",
  "Felino",
  "Canino",
] as const;

export type Especie = (typeof ESPECIES)[number];

export const CATEGORIAS_POR_ESPECIE: Record<Especie, string[]> = {
  Bovino: ["Vaca", "Novilla", "Toro", "Becerra", "Becerro", "Mauta", "Maute"],
  Felino: ["Gato", "Gata", "Gatito", "Gatita"],
  Canino: ["Perro", "Perra", "Cachorro", "Cachorra"],
};

/* Color palette for each especie */
export const ESPECIE_COLORS: Record<Especie, string> = {
  Bovino: "#059669",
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
  Felino: {
    Gato: "#7c3aed",
    Gata: "#a78bfa",
    Gatito: "#c4b5fd",
    Gatita: "#ede9fe",
  },
  Canino: {
    Perro: "#d97706",
    Perra: "#f59e0b",
    Cachorro: "#fbbf24",
    Cachorra: "#fde68a",
  },
};

export function getCategorias(especie: string): string[] {
  return CATEGORIAS_POR_ESPECIE[especie as Especie] || [];
}