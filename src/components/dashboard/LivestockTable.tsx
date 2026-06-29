"use client";

import { useState, useMemo, useRef } from "react";
import { Search, Filter, ChevronDown, Eye, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AnimalDetailSheet } from "./AnimalDetailSheet";
import type { Animal } from "./AnimalDetailSheet";
import { ESPECIES, getCategorias, CATEGORIAS_POR_ESPECIE } from "@/data/species";

/* ------------------------------------------------------------------ */
/*  Mock Data — 45 semovientes                                         */
/* ------------------------------------------------------------------ */

const MOCK_ANIMALS: Animal[] = [
  // --- Vacas (17) ---
  { id: "1", codigo: "V-001", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote A", fechaEntrada: "2024-03-12", causaEntrada: "Compra", tecnico: "Carlos Méndez", estatusReproductivo: "Preñada", estatusProductivo: "Ordeño", proximaRevision: "2026-07-15", peso: "485", raza: "Holstein", comentario: "Alta productora, tercer parto." },
  { id: "2", codigo: "V-002", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote A", fechaEntrada: "2024-01-20", causaEntrada: "Ingreso", tecnico: "María García", estatusReproductivo: "Preñada", estatusProductivo: "Ordeño", proximaRevision: "2026-07-20", peso: "502", raza: "Holstein", comentario: "" },
  { id: "3", codigo: "V-003", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote A", fechaEntrada: "2023-11-05", causaEntrada: "Compra", tecnico: "Carlos Méndez", estatusReproductivo: "Vacía", estatusProductivo: "Ordeño", proximaRevision: "2026-07-10", peso: "470", raza: "Pardo Suizo", comentario: "En servicio reproductivo." },
  { id: "4", codigo: "V-004", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote A", fechaEntrada: "2023-08-14", causaEntrada: "Nacimiento", tecnico: "Juan Pérez", estatusReproductivo: "Preñada", estatusProductivo: "Ordeño", proximaRevision: "2026-07-25", peso: "495", raza: "Holstein", comentario: "" },
  { id: "5", codigo: "V-005", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote A", fechaEntrada: "2023-06-01", causaEntrada: "Compra", tecnico: "María García", estatusReproductivo: "Vacía", estatusProductivo: "Seca", proximaRevision: "2026-08-01", peso: "460", raza: "Jersey", comentario: "Periodo seco iniciado." },
  { id: "6", codigo: "V-006", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote B", fechaEntrada: "2023-04-22", causaEntrada: "Ingreso", tecnico: "Carlos Méndez", estatusReproductivo: "En espera", estatusProductivo: "Ordeño", proximaRevision: "2026-07-18", peso: "478", raza: "Holstein", comentario: "" },
  { id: "7", codigo: "V-007", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote B", fechaEntrada: "2023-02-10", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "Preñada", estatusProductivo: "Criando", proximaRevision: "2026-08-05", peso: "455", raza: "Pardo Suizo", comentario: "Con cría al pie." },
  { id: "8", codigo: "V-008", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote B", fechaEntrada: "2022-12-18", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "Vacía", estatusProductivo: "Ordeño", proximaRevision: "2026-07-22", peso: "490", raza: "Holstein", comentario: "" },
  { id: "9", codigo: "V-009", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote B", fechaEntrada: "2022-09-30", causaEntrada: "Ingreso", tecnico: "Carlos Méndez", estatusReproductivo: "Preñada", estatusProductivo: "Ordeño", proximaRevision: "2026-07-28", peso: "510", raza: "Holstein", comentario: "Excelente producción." },
  { id: "10", codigo: "V-010", especie: "Bovino", categoria: "Vaca", estatus: "Inactivo", lote: "Lote C", fechaEntrada: "2022-07-15", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "Vacía", estatusProductivo: "Seca", proximaRevision: "2026-08-10", peso: "430", raza: "Jersey", comentario: "En observación veterinaria." },
  { id: "11", codigo: "V-011", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote B", fechaEntrada: "2022-05-20", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "En espera", estatusProductivo: "Ordeño", proximaRevision: "2026-07-15", peso: "475", raza: "Holstein", comentario: "" },
  { id: "12", codigo: "V-012", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote A", fechaEntrada: "2022-03-01", causaEntrada: "Compra", tecnico: "Carlos Méndez", estatusReproductivo: "Preñada", estatusProductivo: "Ordeño", proximaRevision: "2026-07-20", peso: "500", raza: "Pardo Suizo", comentario: "" },
  { id: "13", codigo: "V-013", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote C", fechaEntrada: "2021-12-10", causaEntrada: "Ingreso", tecnico: "Juan Pérez", estatusReproductivo: "Vacía", estatusProductivo: "Criando", proximaRevision: "2026-08-15", peso: "465", raza: "Holstein", comentario: "Cría de 3 meses." },
  { id: "14", codigo: "V-014", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote C", fechaEntrada: "2021-09-25", causaEntrada: "Compra", tecnico: "María García", estatusReproductivo: "Preñada", estatusProductivo: "Ordeño", proximaRevision: "2026-07-12", peso: "488", raza: "Holstein", comentario: "" },
  { id: "15", codigo: "V-015", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote B", fechaEntrada: "2021-06-14", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "Vacía", estatusProductivo: "Seca", proximaRevision: "2026-08-20", peso: "445", raza: "Jersey", comentario: "Preparación para servicio." },
  { id: "16", codigo: "V-016", especie: "Bovino", categoria: "Vaca", estatus: "Inactivo", lote: "Lote C", fechaEntrada: "2021-01-08", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "Vacía", estatusProductivo: "Seca", proximaRevision: "—", peso: "420", raza: "Pardo Suizo", comentario: "Baja temporal por lesión." },
  { id: "17", codigo: "V-017", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote A", fechaEntrada: "2020-11-20", causaEntrada: "Ingreso", tecnico: "María García", estatusReproductivo: "Preñada", estatusProductivo: "Ordeño", proximaRevision: "2026-07-30", peso: "515", raza: "Holstein", comentario: "Matriarca del hato." },

  // --- Novillas (7) ---
  { id: "18", codigo: "N-001", especie: "Bovino", categoria: "Novilla", estatus: "Activo", lote: "Lote B", fechaEntrada: "2024-06-10", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "Vacía", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "320", raza: "Holstein", comentario: "Primer servicio próximo." },
  { id: "19", codigo: "N-002", especie: "Bovino", categoria: "Novilla", estatus: "Activo", lote: "Lote B", fechaEntrada: "2024-04-15", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "En espera", estatusProductivo: "N/A", proximaRevision: "2026-07-25", peso: "305", raza: "Pardo Suizo", comentario: "" },
  { id: "20", codigo: "N-003", especie: "Bovino", categoria: "Novilla", estatus: "Activo", lote: "Lote C", fechaEntrada: "2024-01-22", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "Vacía", estatusProductivo: "N/A", proximaRevision: "2026-08-10", peso: "340", raza: "Holstein", comentario: "Comprada para reemplazo." },
  { id: "21", codigo: "N-004", especie: "Bovino", categoria: "Novilla", estatus: "Activo", lote: "Lote C", fechaEntrada: "2023-10-05", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "Vacía", estatusProductivo: "N/A", proximaRevision: "2026-08-15", peso: "295", raza: "Jersey", comentario: "" },
  { id: "22", codigo: "N-005", especie: "Bovino", categoria: "Novilla", estatus: "Activo", lote: "Lote C", fechaEntrada: "2023-07-18", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "En espera", estatusProductivo: "N/A", proximaRevision: "2026-07-20", peso: "280", raza: "Holstein", comentario: "En desarrollo." },
  { id: "23", codigo: "N-006", especie: "Bovino", categoria: "Novilla", estatus: "Activo", lote: "Lote D", fechaEntrada: "2023-03-30", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "Vacía", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "310", raza: "Pardo Suizo", comentario: "" },
  { id: "24", codigo: "N-007", especie: "Bovino", categoria: "Novilla", estatus: "Inactivo", lote: "Lote D", fechaEntrada: "2022-12-01", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "Vacía", estatusProductivo: "N/A", proximaRevision: "—", peso: "275", raza: "Holstein", comentario: "En cuarentena." },

  // --- Becerras (6) ---
  { id: "25", codigo: "BC-001", especie: "Bovino", categoria: "Becerra", estatus: "Activo", lote: "Lote C", fechaEntrada: "2025-11-20", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "145", raza: "Holstein", comentario: "Hija de V-001." },
  { id: "26", codigo: "BC-002", especie: "Bovino", categoria: "Becerra", estatus: "Activo", lote: "Lote C", fechaEntrada: "2025-09-15", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-15", peso: "130", raza: "Holstein", comentario: "" },
  { id: "27", codigo: "BC-003", especie: "Bovino", categoria: "Becerra", estatus: "Activo", lote: "Lote D", fechaEntrada: "2025-07-08", causaEntrada: "Nacimiento", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "115", raza: "Pardo Suizo", comentario: "" },
  { id: "28", codigo: "BC-004", especie: "Bovino", categoria: "Becerra", estatus: "Activo", lote: "Lote D", fechaEntrada: "2025-04-22", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-15", peso: "98", raza: "Jersey", comentario: "" },
  { id: "29", codigo: "BC-005", especie: "Bovino", categoria: "Becerra", estatus: "Activo", lote: "Lote D", fechaEntrada: "2025-02-10", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-01", peso: "85", raza: "Holstein", comentario: "" },
  { id: "30", codigo: "BC-006", especie: "Bovino", categoria: "Becerra", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-12-01", causaEntrada: "Nacimiento", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-15", peso: "70", raza: "Holstein", comentario: "" },

  // --- Mautas (5) ---
  { id: "31", codigo: "MT-001", especie: "Bovino", categoria: "Mauta", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-08-15", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "210", raza: "Pardo Suizo", comentario: "" },
  { id: "32", codigo: "MT-002", especie: "Bovino", categoria: "Mauta", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-05-20", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-15", peso: "195", raza: "Holstein", comentario: "" },
  { id: "33", codigo: "MT-003", especie: "Bovino", categoria: "Mauta", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-02-28", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-01", peso: "220", raza: "Holstein", comentario: "" },
  { id: "34", codigo: "MT-004", especie: "Bovino", categoria: "Mauta", estatus: "Activo", lote: "Lote D", fechaEntrada: "2023-11-10", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-15", peso: "185", raza: "Jersey", comentario: "" },
  { id: "35", codigo: "MT-005", especie: "Bovino", categoria: "Mauta", estatus: "Inactivo", lote: "Lote D", fechaEntrada: "2023-08-01", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "—", peso: "175", raza: "Holstein", comentario: "En tratamiento." },

  // --- Becerros (4) ---
  { id: "36", codigo: "BCR-001", especie: "Bovino", categoria: "Becerro", estatus: "Activo", lote: "Lote C", fechaEntrada: "2025-12-05", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-07-20", peso: "55", raza: "Holstein", comentario: "Hijo de V-004." },
  { id: "37", codigo: "BCR-002", especie: "Bovino", categoria: "Becerro", estatus: "Activo", lote: "Lote C", fechaEntrada: "2025-10-18", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "48", raza: "Holstein", comentario: "" },
  { id: "38", codigo: "BCR-003", especie: "Bovino", categoria: "Becerro", estatus: "Activo", lote: "Lote D", fechaEntrada: "2025-06-22", causaEntrada: "Nacimiento", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "38", raza: "Pardo Suizo", comentario: "" },
  { id: "39", codigo: "BCR-004", especie: "Bovino", categoria: "Becerro", estatus: "Activo", lote: "Lote D", fechaEntrada: "2025-03-14", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-01", peso: "30", raza: "Jersey", comentario: "" },

  // --- Mautes (3) ---
  { id: "40", codigo: "MU-001", especie: "Bovino", categoria: "Maute", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-09-01", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-15", peso: "240", raza: "Holstein", comentario: "" },
  { id: "41", codigo: "MU-002", especie: "Bovino", categoria: "Maute", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-06-15", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-01", peso: "225", raza: "Pardo Suizo", comentario: "" },
  { id: "42", codigo: "MU-003", especie: "Bovino", categoria: "Maute", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-01-20", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-15", peso: "210", raza: "Holstein", comentario: "" },

  // --- Toros (3) ---
  { id: "43", codigo: "T-001", especie: "Bovino", categoria: "Toro", estatus: "Activo", lote: "Lote D", fechaEntrada: "2023-02-14", causaEntrada: "Compra", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "720", raza: "Holstein", comentario: "Semental principal." },
  { id: "44", codigo: "T-002", especie: "Bovino", categoria: "Toro", estatus: "Activo", lote: "Lote D", fechaEntrada: "2022-08-30", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-15", peso: "680", raza: "Pardo Suizo", comentario: "Reserva." },
  { id: "45", codigo: "T-003", especie: "Bovino", categoria: "Toro", estatus: "Inactivo", lote: "Lote D", fechaEntrada: "2021-05-10", causaEntrada: "Compra", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "—", peso: "650", raza: "Holstein", comentario: "Retirado del servicio." },
];

/* ------------------------------------------------------------------ */
/*  Color helpers                                                      */
/* ------------------------------------------------------------------ */

const categoriaBadge: Record<string, string> = {
  Vaca: "bg-emerald-100 text-emerald-700",
  Novilla: "bg-teal-100 text-teal-700",
  Toro: "bg-amber-100 text-amber-700",
  Becerra: "bg-pink-100 text-pink-700",
  Becerro: "bg-orange-100 text-orange-700",
  Mauta: "bg-purple-100 text-purple-700",
  Maute: "bg-indigo-100 text-indigo-700",
};

const estatusReproductivoBadge: Record<string, string> = {
  "Vacía": "bg-red-50 text-red-600",
  "Preñada": "bg-emerald-50 text-emerald-600",
  "En espera": "bg-amber-50 text-amber-600",
  "N/A": "bg-slate-100 text-slate-400",
};

const estatusProductivoBadge: Record<string, string> = {
  "Ordeño": "bg-emerald-50 text-emerald-600",
  "Seca": "bg-slate-100 text-slate-500",
  "Criando": "bg-sky-50 text-sky-600",
  "N/A": "bg-slate-100 text-slate-400",
};

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function LivestockTable() {
  const [search, setSearch] = useState("");
  const [filterEspecie, setFilterEspecie] = useState<string>("all");
  const [filterCategoria, setFilterCategoria] = useState<string>("all");
  const [filterLote, setFilterLote] = useState<string>("all");
  const [filterEstatus, setFilterEstatus] = useState<string>("all");
  const [filterReproductivo, setFilterReproductivo] = useState<string>("all");
  const [filterProductivo, setFilterProductivo] = useState<string>("all");
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  /* unique options for filters */
  const especies = useMemo(() => [...new Set(MOCK_ANIMALS.map((a) => a.especie))].sort(), []);
  const lotes = useMemo(() => [...new Set(MOCK_ANIMALS.map((a) => a.lote))].sort(), []);
  const categorias = useMemo(() => {
    const available = filterEspecie !== "all"
      ? getCategorias(filterEspecie)
      : Object.values(CATEGORIAS_POR_ESPECIE).flat();
    const existing = new Set(MOCK_ANIMALS.map((a) => a.categoria));
    return [...new Set(available.filter((c) => existing.has(c)))].sort();
  }, [filterEspecie]);

  /* filtered data */
  const filtered = useMemo(() => {
    return MOCK_ANIMALS.filter((a) => {
      if (search && !a.codigo.toLowerCase().includes(search.toLowerCase()) && !a.raza.toLowerCase().includes(search.toLowerCase())) return false;
      if (filterEspecie !== "all" && a.especie !== filterEspecie) return false;
      if (filterCategoria !== "all" && a.categoria !== filterCategoria) return false;
      if (filterLote !== "all" && a.lote !== filterLote) return false;
      if (filterEstatus !== "all" && a.estatus !== filterEstatus) return false;
      if (filterReproductivo !== "all" && a.estatusReproductivo !== filterReproductivo) return false;
      if (filterProductivo !== "all" && a.estatusProductivo !== filterProductivo) return false;
      return true;
    });
  }, [search, filterEspecie, filterCategoria, filterLote, filterEstatus, filterReproductivo, filterProductivo]);

  const activeFilters = [filterEspecie, filterCategoria, filterLote, filterEstatus, filterReproductivo, filterProductivo].filter((f) => f !== "all").length;

  const clearFilters = () => {
    setFilterEspecie("all");
    setFilterCategoria("all");
    setFilterLote("all");
    setFilterEstatus("all");
    setFilterReproductivo("all");
    setFilterProductivo("all");
    setSearch("");
  };

  /* when especie changes, reset categoria */
  const handleEspecieChange = (v: string) => {
    setFilterEspecie(v);
    setFilterCategoria("all");
  };

  /* tabbed pagination */
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;
  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const pageTabs = Array.from({ length: totalPages }, (_, i) => {
    const start = i * ITEMS_PER_PAGE + 1;
    const end = Math.min((i + 1) * ITEMS_PER_PAGE, filtered.length);
    return { page: i + 1, label: `${start}-${end}` };
  });
  const paginatedData = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  /* reset page when filters change */
  const prevFilterRef = useRef("");
  const filterKey = `${search}-${filterEspecie}-${filterCategoria}-${filterLote}-${filterEstatus}-${filterReproductivo}-${filterProductivo}`;
  if (prevFilterRef.current !== filterKey) {
    prevFilterRef.current = filterKey;
    setCurrentPage(1);
  }

  const openDetail = (animal: Animal) => {
    setSelectedAnimal(animal);
    setDetailOpen(true);
  };

  return (
    <section aria-label="Inventario de ganado" className="flex flex-col gap-4">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-800">
            Inventario de Ganado
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Haga clic en una fila para ver el detalle completo del animal.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="text-xs font-semibold tabular-nums">
            {filtered.length} de {MOCK_ANIMALS.length} animales
          </Badge>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className={`rounded-lg gap-1.5 ${showFilters ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "border-slate-200"}`}
          >
            <Filter className="w-3.5 h-3.5" />
            Filtros
            {activeFilters > 0 && (
              <span className="ml-1 w-5 h-5 rounded-full bg-emerald-500 text-white text-[10px] font-bold flex items-center justify-center">
                {activeFilters}
              </span>
            )}
          </Button>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 flex flex-col gap-3">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <Input
            placeholder="Buscar por código o raza..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-slate-50/50 border-slate-200 focus-visible:border-emerald-400 focus-visible:ring-emerald-400/30 h-9"
          />
        </div>

        {/* Filter row (collapsible) */}
        {showFilters && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 pt-1">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                Especie
              </span>
              <Select value={filterEspecie} onValueChange={handleEspecieChange}>
                <SelectTrigger className="h-8 text-xs bg-slate-50/50 border-slate-200">
                  <SelectValue placeholder="Todas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  {ESPECIES.map((e) => (
                    <SelectItem key={e} value={e}>{e}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                Categoría
              </span>
              <Select value={filterCategoria} onValueChange={setFilterCategoria}>
                <SelectTrigger className="h-8 text-xs bg-slate-50/50 border-slate-200">
                  <SelectValue placeholder={filterEspecie === "all" ? "Todas" : "Seleccione especie"} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  {categorias.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                Lote
              </span>
              <Select value={filterLote} onValueChange={setFilterLote}>
                <SelectTrigger className="h-8 text-xs bg-slate-50/50 border-slate-200">
                  <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  {lotes.map((l) => (
                    <SelectItem key={l} value={l}>{l}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                Estatus
              </span>
              <Select value={filterEstatus} onValueChange={setFilterEstatus}>
                <SelectTrigger className="h-8 text-xs bg-slate-50/50 border-slate-200">
                  <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="Activo">Activo</SelectItem>
                  <SelectItem value="Inactivo">Inactivo</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                Reproductivo
              </span>
              <Select value={filterReproductivo} onValueChange={setFilterReproductivo}>
                <SelectTrigger className="h-8 text-xs bg-slate-50/50 border-slate-200">
                  <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="Vacía">Vacía</SelectItem>
                  <SelectItem value="Preñada">Preñada</SelectItem>
                  <SelectItem value="En espera">En espera</SelectItem>
                  <SelectItem value="N/A">N/A</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                Productivo
              </span>
              <Select value={filterProductivo} onValueChange={setFilterProductivo}>
                <SelectTrigger className="h-8 text-xs bg-slate-50/50 border-slate-200">
                  <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="Ordeño">Ordeño</SelectItem>
                  <SelectItem value="Seca">Seca</SelectItem>
                  <SelectItem value="Criando">Criando</SelectItem>
                  <SelectItem value="N/A">N/A</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {/* Active filter chips + clear */}
        {activeFilters > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {filterEspecie !== "all" && (
              <Badge variant="outline" className="gap-1 text-xs pl-2 pr-1.5 py-0.5">
                {filterEspecie}
                <button onClick={() => { setFilterEspecie("all"); setFilterCategoria("all"); }} className="ml-0.5 hover:text-red-500 transition-colors">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            {filterCategoria !== "all" && (
              <Badge variant="outline" className="gap-1 text-xs pl-2 pr-1.5 py-0.5">
                {filterCategoria}
                <button onClick={() => setFilterCategoria("all")} className="ml-0.5 hover:text-red-500 transition-colors">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            {filterLote !== "all" && (
              <Badge variant="outline" className="gap-1 text-xs pl-2 pr-1.5 py-0.5">
                {filterLote}
                <button onClick={() => setFilterLote("all")} className="ml-0.5 hover:text-red-500 transition-colors">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            {filterEstatus !== "all" && (
              <Badge variant="outline" className="gap-1 text-xs pl-2 pr-1.5 py-0.5">
                {filterEstatus}
                <button onClick={() => setFilterEstatus("all")} className="ml-0.5 hover:text-red-500 transition-colors">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            {filterReproductivo !== "all" && (
              <Badge variant="outline" className="gap-1 text-xs pl-2 pr-1.5 py-0.5">
                {filterReproductivo}
                <button onClick={() => setFilterReproductivo("all")} className="ml-0.5 hover:text-red-500 transition-colors">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            {filterProductivo !== "all" && (
              <Badge variant="outline" className="gap-1 text-xs pl-2 pr-1.5 py-0.5">
                {filterProductivo}
                <button onClick={() => setFilterProductivo("all")} className="ml-0.5 hover:text-red-500 transition-colors">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            <button
              onClick={clearFilters}
              className="text-xs text-slate-400 hover:text-red-500 transition-colors font-medium ml-1"
            >
              Limpiar todo
            </button>
          </div>
        )}
      </div>

      {/* Category tabs */}
      <div className="flex gap-1 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setFilterCategoria("all")}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${filterCategoria === "all" ? "bg-emerald-500 text-white" : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-50"}`}
        >
          Todos ({MOCK_ANIMALS.length})
        </button>
        {categorias.map((c) => {
          const base = filterEspecie !== "all" ? MOCK_ANIMALS.filter((a) => a.especie === filterEspecie) : MOCK_ANIMALS;
          const count = base.filter((a) => a.categoria === c).length;
          return (
            <button
              key={c}
              onClick={() => setFilterCategoria(c)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${filterCategoria === c ? "bg-emerald-500 text-white" : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-50"}`}
            >
              {c} ({count})
            </button>
          );
        })}
      </div>

      {/* Pagination tabs */}
      {filtered.length > 10 && (
        <div className="flex gap-1 overflow-x-auto no-scrollbar">
          {pageTabs.map((tab) => (
            <button
              key={tab.page}
              onClick={() => setCurrentPage(tab.page)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${currentPage === tab.page ? "bg-slate-800 text-white" : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-50"}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto max-h-[520px] overflow-y-auto">
          <Table>
            <TableHeader className="sticky top-0 bg-slate-50 z-10">
              <TableRow className="border-slate-100 hover:bg-transparent">
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider w-[100px]">
                  Código
                </TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider hidden sm:table-cell">
                  Especie
                </TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Categoría
                </TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">
                  Lote
                </TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">
                  Raza
                </TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider hidden sm:table-cell">
                  Peso
                </TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">
                  Reprod.
                </TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">
                  Prod.
                </TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Estatus
                </TableHead>
                <TableHead className="w-[50px]">
                  <span className="sr-only">Ver</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={10} className="h-32 text-center">
                    <p className="text-sm text-slate-400">
                      No se encontraron animales con los filtros seleccionados.
                    </p>
                    {activeFilters > 0 && (
                      <button
                        onClick={clearFilters}
                        className="text-sm text-emerald-600 hover:text-emerald-700 font-medium mt-1"
                      >
                        Limpiar filtros
                      </button>
                    )}
                  </TableCell>
                </TableRow>
              ) : (
                paginatedData.map((animal) => (
                  <TableRow
                    key={animal.id}
                    className="border-slate-50 cursor-pointer hover:bg-emerald-50/40 transition-colors"
                    onClick={() => openDetail(animal)}
                  >
                    <TableCell className="font-semibold text-slate-800 text-sm tabular-nums">
                      {animal.codigo}
                    </TableCell>
                    <TableCell className="text-slate-500 text-xs hidden sm:table-cell">
                      {animal.especie}
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={`${categoriaBadge[animal.categoria] || "bg-slate-100 text-slate-600"} border-0 text-[11px] font-semibold`}
                      >
                        {animal.categoria}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-slate-600 text-sm hidden md:table-cell">
                      {animal.lote}
                    </TableCell>
                    <TableCell className="text-slate-500 text-sm hidden lg:table-cell">
                      {animal.raza}
                    </TableCell>
                    <TableCell className="text-slate-600 text-sm tabular-nums hidden sm:table-cell">
                      {animal.peso} kg
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold ${estatusReproductivoBadge[animal.estatusReproductivo] || estatusReproductivoBadge["N/A"]}`}>
                        {animal.estatusReproductivo}
                      </span>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold ${estatusProductivoBadge[animal.estatusProductivo] || estatusProductivoBadge["N/A"]}`}>
                        {animal.estatusProductivo}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-medium ${animal.estatus === "Activo" ? "text-emerald-600" : "text-slate-400"}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${animal.estatus === "Activo" ? "bg-emerald-500" : "bg-slate-300"}`} />
                        {animal.estatus}
                      </span>
                    </TableCell>
                    <TableCell>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openDetail(animal);
                        }}
                        className="p-1.5 rounded-lg hover:bg-emerald-100 text-slate-400 hover:text-emerald-600 transition-colors"
                        aria-label={`Ver detalle de ${animal.codigo}`}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Detail Drawer */}
      <AnimalDetailSheet
        animal={selectedAnimal}
        open={detailOpen}
        onOpenChange={setDetailOpen}
      />
    </section>
  );
}