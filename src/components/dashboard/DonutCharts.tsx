"use client";

import { useMemo } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart";
import type { ChartConfig } from "@/components/ui/chart";
import { ALL_ANIMALS } from "@/data/mockData";
import { ESPECIES, CATEGORIAS_POR_ESPECIE, ESPECIE_COLORS, CATEGORIA_COLORS } from "@/data/species";

/* ------------------------------------------------------------------ */
/*  Computed data                                                      */
/* ------------------------------------------------------------------ */

function speciesOverviewData() {
  return ESPECIES.map((especie) => {
    const count = ALL_ANIMALS.filter((a) => a.especie === especie).length;
    return { name: especie, value: count, fill: ESPECIE_COLORS[especie] };
  });
}

function categoryBySpeciesData(especie: string) {
  const animals = ALL_ANIMALS.filter((a) => a.especie === especie);
  const cats = CATEGORIAS_POR_ESPECIE[especie as keyof typeof CATEGORIAS_POR_ESPECIE] || [];
  const colors = CATEGORIA_COLORS[especie as keyof typeof CATEGORIA_COLORS] || {};
  return cats
    .map((cat) => {
      const count = animals.filter((a) => a.categoria === cat).length;
      if (count === 0) return null;
      return { name: cat, value: count, fill: colors[cat] || "#94a3b8" };
    })
    .filter(Boolean) as { name: string; value: number; fill: string }[];
}

function reproductivoDataBySpecies(especie: string) {
  const animals = ALL_ANIMALS.filter((a) => a.especie === especie);
  const valid = animals.filter((a) => a.estatusReproductivo !== "N/A");
  const map: Record<string, number> = {};
  valid.forEach((a) => { map[a.estatusReproductivo] = (map[a.estatusReproductivo] || 0) + 1; });
  const colorMap: Record<string, string> = {
    "Vacía": "#f87171",
    "Preñada": "#34d399",
    "En espera": "#fbbf24",
  };
  return Object.entries(map)
    .sort((a, b) => b[1] - a[1])
    .map(([name, value]) => ({ name, value, fill: colorMap[name] || "#94a3b8" }));
}

function productivoDataBySpecies(especie: string) {
  const animals = ALL_ANIMALS.filter((a) => a.especie === especie);
  const valid = animals.filter((a) => a.estatusProductivo !== "N/A");
  const map: Record<string, number> = {};
  valid.forEach((a) => { map[a.estatusProductivo] = (map[a.estatusProductivo] || 0) + 1; });
  const colorMap: Record<string, string> = {
    "Ordeño": "#34d399",
    "Seca": "#94a3b8",
    "Criando": "#60a5fa",
  };
  return Object.entries(map)
    .sort((a, b) => b[1] - a[1])
    .map(([name, value]) => ({ name, value, fill: colorMap[name] || "#94a3b8" }));
}

/* ------------------------------------------------------------------ */
/*  Chart config builder                                               */
/* ------------------------------------------------------------------ */

function buildConfig(data: { name: string; fill: string }[]): ChartConfig {
  const cfg: ChartConfig = {};
  data.forEach((d) => { cfg[d.name] = { label: d.name, color: d.fill }; });
  return cfg;
}

/* ------------------------------------------------------------------ */
/*  Centered label inside the donut                                    */

function CenterLabel({ total, label }: { total: number; label: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
      <span className="text-2xl font-bold text-slate-800">{total}</span>
      <span className="text-xs text-slate-400 font-medium">{label}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Individual donut wrapper                                           */
/* ------------------------------------------------------------------ */

function DonutCard({
  title,
  data,
  total,
  totalLabel,
  small = false,
}: {
  title: string;
  data: { name: string; value: number; fill: string }[];
  total: number;
  totalLabel: string;
  small?: boolean;
}) {
  const config = buildConfig(data);
  const size = small ? { maxW: 180, inner: 42, outer: 68 } : { maxW: 220, inner: 55, outer: 85 };

  if (data.length === 0) return null;

  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 flex flex-col gap-4 hover:shadow-md transition-shadow">
      <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
      <div className="relative mx-auto w-full" style={{ aspectRatio: "1/1", maxWidth: size.maxW }}>
        <ChartContainer config={config} className="w-full h-full">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent nameKey="name" hideLabel />} />
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={size.inner}
              outerRadius={size.outer}
              strokeWidth={2}
              stroke="#ffffff"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <ChartLegend content={<ChartLegendContent nameKey="name" />} />
          </PieChart>
        </ChartContainer>
        <CenterLabel total={total} label={totalLabel} />
      </div>
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1.5">
        {data.map((item) => (
          <div key={item.name} className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-[2px] shrink-0" style={{ backgroundColor: item.fill }} />
            <span className="text-xs text-slate-500 font-medium">
              {item.name} ({item.value})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main export                                                        */
/* ------------------------------------------------------------------ */

export function DonutCharts() {
  const speciesData = useMemo(() => speciesOverviewData(), []);
  const totalAnimals = ALL_ANIMALS.length;

  return (
    <section aria-label="Visualización de datos">
      <h2 className="text-base font-semibold text-slate-800 mb-4">
        Visualización de Datos
      </h2>

      {/* ===== Section 1: Inventario Actual ===== */}
      <div className="mb-8">
        <h3 className="text-sm font-semibold text-slate-600 mb-4">Inventario Actual</h3>
        {/* Main overview by species */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <DonutCard
            title="Total por Especie"
            data={speciesData}
            total={totalAnimals}
            totalLabel="Semovientes"
          />
        </div>
        {/* Per-species category breakdowns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ESPECIES.map((especie) => {
            const catData = categoryBySpeciesData(especie);
            const total = catData.reduce((s, d) => s + d.value, 0);
            return (
              <DonutCard
                key={especie}
                title={`Inventario ${especie}`}
                data={catData}
                total={total}
                totalLabel={especie}
                small
              />
            );
          })}
        </div>
      </div>

      {/* ===== Section 2: Situación Reproductiva ===== */}
      <div className="mb-8">
        <h3 className="text-sm font-semibold text-slate-600 mb-4">Situación Reproductiva</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ESPECIES.map((especie) => {
            const data = reproductivoDataBySpecies(especie);
            const total = data.reduce((s, d) => s + d.value, 0);
            if (total === 0) return null;
            return (
              <DonutCard
                key={especie}
                title={`Reproductiva — ${especie}`}
                data={data}
                total={total}
                totalLabel="Vientres"
                small
              />
            );
          })}
        </div>
      </div>

      {/* ===== Section 3: Situación Productiva ===== */}
      <div>
        <h3 className="text-sm font-semibold text-slate-600 mb-4">Situación Productiva</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ESPECIES.map((especie) => {
            const data = productivoDataBySpecies(especie);
            const total = data.reduce((s, d) => s + d.value, 0);
            if (total === 0) return null;
            return (
              <DonutCard
                key={especie}
                title={`Productiva — ${especie}`}
                data={data}
                total={total}
                totalLabel="Animales"
                small
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
