/* ------------------------------------------------------------------ */
/*  Especies y Categorías — Gestión Ganadera                          */
/* ------------------------------------------------------------------ */

export const ESPECIES = [
  "Bovino",
  "Equino",
  "Porcino",
  "Caprino",
  "Ovino",
  "Bufalino",
] as const;

export type Especie = (typeof ESPECIES)[number];

export const CATEGORIAS_POR_ESPECIE: Record<Especie, string[]> = {
  Bovino: ["Vaca", "Novilla", "Toro", "Becerra", "Becerro", "Mauta", "Maute"],
  Equino: ["Caballo", "Yegua", "Potro", "Potranca", "Mulo", "Mula"],
  Porcino: ["Verraco", "Cerde", "Lechón", "Lechona", "Cerdo de Engorde"],
  Caprino: ["Macho", "Cabra", "Cabrito", "Cabrita"],
  Ovino: ["Carnero", "Oveja", "Cordero", "Cordera", "Borrego"],
  Bufalino: ["Búfalo", "Búfala", "Búfalo Joven", "Búfala Joven"],
};

export function getCategorias(especie: string): string[] {
  return CATEGORIAS_POR_ESPECIE[especie as Especie] || [];
}