"use client";

import { useState, useMemo, useRef } from "react";
import { Search, Filter, Eye, X } from "lucide-react";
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
import { ALL_ANIMALS } from "@/data/mockData";
import { ESPECIES, getCategorias, ESPECIE_COLORS } from "@/data/species";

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
  /* Bufalino */
  "Búfala": "bg-blue-100 text-blue-700",
  "Búfalo": "bg-blue-100 text-blue-700",
  Ternera: "bg-blue-50 text-blue-600",
  Ternero: "bg-blue-50 text-blue-600",
  /* Equino */
  Caballo: "bg-amber-50 text-amber-800",
  Yegua: "bg-amber-100 text-amber-700",
  Potro: "bg-yellow-100 text-yellow-700",
  Potranca: "bg-yellow-50 text-yellow-600",
  Mula: "bg-orange-100 text-orange-700",
  /* Ovino */
  Oveja: "bg-red-100 text-red-700",
  Carnero: "bg-red-50 text-red-700",
  Borrega: "bg-orange-100 text-orange-700",
  Borrego: "bg-orange-50 text-orange-600",
  Cordero: "bg-amber-50 text-amber-600",
  /* Caprino */
  Cabra: "bg-lime-100 text-lime-700",
  "Macho Cabrío": "bg-lime-50 text-lime-700",
  Cabrita: "bg-green-50 text-green-600",
  Cabrito: "bg-green-50 text-green-600",
  /* Porcino */
  Cerda: "bg-pink-100 text-pink-700",
  Verraco: "bg-pink-50 text-pink-700",
  Lechona: "bg-rose-50 text-rose-600",
  "Lechón": "bg-rose-50 text-rose-600",
  Cochina: "bg-fuchsia-50 text-fuchsia-600",
  Cochino: "bg-fuchsia-50 text-fuchsia-600",
  /* Felino */
  Gato: "bg-violet-100 text-violet-700",
  Gata: "bg-fuchsia-100 text-fuchsia-700",
  /* Canino */
  Perro: "bg-amber-100 text-amber-700",
  Perra: "bg-yellow-100 text-yellow-700",
  Cachorro: "bg-orange-50 text-orange-600",
  Cachorra: "bg-yellow-50 text-yellow-600",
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
  const lotes = useMemo(() => [...new Set(ALL_ANIMALS.map((a) => a.lote))].sort(), []);
  const categorias = useMemo(() => {
    const available = filterEspecie !== "all"
      ? getCategorias(filterEspecie)
      : ESPECIES.flatMap((e) => getCategorias(e));
    const existing = new Set(ALL_ANIMALS.map((a) => a.categoria));
    return [...new Set(available.filter((c) => existing.has(c)))].sort();
  }, [filterEspecie]);

  /* filtered data */
  const filtered = useMemo(() => {
    return ALL_ANIMALS.filter((a) => {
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

  /* Count helpers for species tabs */
  const especieCounts = useMemo(() => {
    const counts: Record<string, number> = { all: ALL_ANIMALS.length };
    ESPECIES.forEach((e) => { counts[e] = ALL_ANIMALS.filter((a) => a.especie === e).length; });
    return counts;
  }, []);

  /* Category tab counts — based on currently selected species */
  const categoriaCounts = useMemo(() => {
    const base = filterEspecie !== "all" ? ALL_ANIMALS.filter((a) => a.especie === filterEspecie) : ALL_ANIMALS;
    const counts: Record<string, number> = { all: base.length };
    categorias.forEach((c) => { counts[c] = base.filter((a) => a.categoria === c).length; });
    return counts;
  }, [filterEspecie, categorias]);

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
            {filtered.length} de {ALL_ANIMALS.length} animales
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

      {/* Species tabs */}
      <div className="flex gap-1 overflow-x-auto no-scrollbar">
        <button
          onClick={() => { setFilterEspecie("all"); setFilterCategoria("all"); }}
          className={`px-4 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${filterEspecie === "all" ? "bg-slate-800 text-white" : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-50"}`}
        >
          Todos ({especieCounts.all})
        </button>
        {ESPECIES.map((especie) => (
          <button
            key={especie}
            onClick={() => handleEspecieChange(especie)}
            className={`px-4 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${filterEspecie === especie ? "text-white" : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-50"}`}
            style={filterEspecie === especie ? { backgroundColor: ESPECIE_COLORS[especie] } : undefined}
          >
            {especie} ({especieCounts[especie] || 0})
          </button>
        ))}
      </div>

      {/* Category sub-tabs */}
      <div className="flex gap-1 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setFilterCategoria("all")}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${filterCategoria === "all" ? "bg-emerald-500 text-white" : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-50"}`}
        >
          Todas ({categoriaCounts.all})
        </button>
        {categorias.map((c) => (
          <button
            key={c}
            onClick={() => setFilterCategoria(c)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${filterCategoria === c ? "bg-emerald-500 text-white" : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-50"}`}
          >
            {c} ({categoriaCounts[c] || 0})
          </button>
        ))}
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-1">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">Lote</span>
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
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">Estatus</span>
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
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">Reproductivo</span>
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
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">Productivo</span>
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

            <div className="flex items-end">
              <Button
                variant="outline"
                size="sm"
                onClick={clearFilters}
                className="w-full h-8 text-xs text-slate-500 hover:text-red-600 border-slate-200"
              >
                Limpiar filtros
              </Button>
            </div>
          </div>
        )}

        {/* Active filter chips */}
        {activeFilters > 0 && !showFilters && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {filterLote !== "all" && (
              <Badge variant="outline" className="gap-1 text-xs pl-2 pr-1.5 py-0.5">
                {filterLote}
                <button onClick={() => setFilterLote("all")} className="ml-0.5 hover:text-red-500 transition-colors"><X className="w-3 h-3" /></button>
              </Badge>
            )}
            {filterEstatus !== "all" && (
              <Badge variant="outline" className="gap-1 text-xs pl-2 pr-1.5 py-0.5">
                {filterEstatus}
                <button onClick={() => setFilterEstatus("all")} className="ml-0.5 hover:text-red-500 transition-colors"><X className="w-3 h-3" /></button>
              </Badge>
            )}
            {filterReproductivo !== "all" && (
              <Badge variant="outline" className="gap-1 text-xs pl-2 pr-1.5 py-0.5">
                {filterReproductivo}
                <button onClick={() => setFilterReproductivo("all")} className="ml-0.5 hover:text-red-500 transition-colors"><X className="w-3 h-3" /></button>
              </Badge>
            )}
            {filterProductivo !== "all" && (
              <Badge variant="outline" className="gap-1 text-xs pl-2 pr-1.5 py-0.5">
                {filterProductivo}
                <button onClick={() => setFilterProductivo("all")} className="ml-0.5 hover:text-red-500 transition-colors"><X className="w-3 h-3" /></button>
              </Badge>
            )}
            <button onClick={clearFilters} className="text-xs text-slate-400 hover:text-red-500 transition-colors font-medium ml-1">
              Limpiar todo
            </button>
          </div>
        )}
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
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider w-[100px]">Código</TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider hidden sm:table-cell">Especie</TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Categoría</TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">Lote</TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Raza</TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider hidden sm:table-cell">Peso</TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Reprod.</TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Prod.</TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Estatus</TableHead>
                <TableHead className="w-[50px]"><span className="sr-only">Ver</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={10} className="h-32 text-center">
                    <p className="text-sm text-slate-400">No se encontraron animales con los filtros seleccionados.</p>
                    {activeFilters > 0 && (
                      <button onClick={clearFilters} className="text-sm text-emerald-600 hover:text-emerald-700 font-medium mt-1">Limpiar filtros</button>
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
                    <TableCell className="font-semibold text-slate-800 text-sm tabular-nums">{animal.codigo}</TableCell>
                    <TableCell className="text-slate-500 text-xs hidden sm:table-cell">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: ESPECIE_COLORS[animal.especie as keyof typeof ESPECIE_COLORS] || "#94a3b8" }} />
                        {animal.especie}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge className={`${categoriaBadge[animal.categoria] || "bg-slate-100 text-slate-600"} border-0 text-[11px] font-semibold`}>
                        {animal.categoria}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-slate-600 text-sm hidden md:table-cell">{animal.lote}</TableCell>
                    <TableCell className="text-slate-500 text-sm hidden lg:table-cell">{animal.raza}</TableCell>
                    <TableCell className="text-slate-600 text-sm tabular-nums hidden sm:table-cell">{animal.peso} kg</TableCell>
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
                      <span className={`inline-flex items-center gap-1 text-xs font-medium ${animal.estatus === "Activo" ? "text-emerald-600" : "text-slate-400"}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${animal.estatus === "Activo" ? "bg-emerald-500" : "bg-slate-300"}`} />
                        {animal.estatus}
                      </span>
                    </TableCell>
                    <TableCell>
                      <button
                        onClick={(e) => { e.stopPropagation(); openDetail(animal); }}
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