"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart";
import type { ChartConfig } from "@/components/ui/chart";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const inventoryData = [
  { name: "Becerra", value: 6, fill: "#34d399" },
  { name: "Mauta", value: 5, fill: "#6ee7b7" },
  { name: "Novilla", value: 7, fill: "#a7f3d0" },
  { name: "Vaca", value: 17, fill: "#059669" },
  { name: "Becerro", value: 4, fill: "#10b981" },
  { name: "Maute", value: 3, fill: "#d1fae5" },
  { name: "Toro", value: 3, fill: "#064e3b" },
];

const reproductiveData = [
  { name: "Vacía", value: 8, fill: "#f87171" },
  { name: "Preñada", value: 7, fill: "#34d399" },
  { name: "En espera", value: 5, fill: "#fbbf24" },
];

const productiveData = [
  { name: "Seca", value: 5, fill: "#94a3b8" },
  { name: "Ordeño", value: 9, fill: "#34d399" },
  { name: "Criando", value: 3, fill: "#60a5fa" },
];

/* ------------------------------------------------------------------ */
/*  Chart configs                                                      */
/* ------------------------------------------------------------------ */

const inventoryConfig: ChartConfig = {
  Becerra: { label: "Becerra", color: "#34d399" },
  Mauta: { label: "Mauta", color: "#6ee7b7" },
  Novilla: { label: "Novilla", color: "#a7f3d0" },
  Vaca: { label: "Vaca", color: "#059669" },
  Becerro: { label: "Becerro", color: "#10b981" },
  Maute: { label: "Maute", color: "#d1fae5" },
  Toro: { label: "Toro", color: "#064e3b" },
};

const reproductiveConfig: ChartConfig = {
  "Vacía": { label: "Vacía", color: "#f87171" },
  "Preñada": { label: "Preñada", color: "#34d399" },
  "En espera": { label: "En espera", color: "#fbbf24" },
};

const productiveConfig: ChartConfig = {
  "Seca": { label: "Seca", color: "#94a3b8" },
  "Ordeño": { label: "Ordeño", color: "#34d399" },
  "Criando": { label: "Criando", color: "#60a5fa" },
};

/* ------------------------------------------------------------------ */
/*  Helper: Centered label inside the donut                             */
/* ------------------------------------------------------------------ */

function CenterLabel({ total, label }: { total: number; label: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
      <span className="text-2xl font-bold text-slate-800">{total}</span>
      <span className="text-xs text-slate-400 font-medium">{label}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Individual donut wrapper                                            */
/* ------------------------------------------------------------------ */

function DonutCard({
  title,
  data,
  config,
  total,
  totalLabel,
}: {
  title: string;
  data: { name: string; value: number; fill: string }[];
  config: ChartConfig;
  total: number;
  totalLabel: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 flex flex-col gap-4 hover:shadow-md transition-shadow">
      <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
      <div className="relative mx-auto w-full" style={{ aspectRatio: "1/1", maxWidth: 220 }}>
        <ChartContainer config={config} className="w-full h-full">
          <PieChart>
            <ChartTooltip
              content={<ChartTooltipContent nameKey="name" hideLabel />}
            />
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              strokeWidth={2}
              stroke="#ffffff"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <ChartLegend
              content={<ChartLegendContent nameKey="name" />}
            />
          </PieChart>
        </ChartContainer>
        <CenterLabel total={total} label={totalLabel} />
      </div>
      {/* Legend below chart for readability */}
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1.5">
        {data.map((item) => (
          <div key={item.name} className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-[2px] shrink-0"
              style={{ backgroundColor: item.fill }}
            />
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
  return (
    <section aria-label="Visualización de datos">
      <h2 className="text-base font-semibold text-slate-800 mb-4">
        Visualización de Datos
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <DonutCard
          title="Inventario Actual"
          data={inventoryData}
          config={inventoryConfig}
          total={45}
          totalLabel="Semovientes"
        />
        <DonutCard
          title="Situación Reproductiva"
          data={reproductiveData}
          config={reproductiveConfig}
          total={20}
          totalLabel="Vientres"
        />
        <DonutCard
          title="Situación Productiva"
          data={productiveData}
          config={productiveConfig}
          total={17}
          totalLabel="Vacas"
        />
      </div>
    </section>
  );
}