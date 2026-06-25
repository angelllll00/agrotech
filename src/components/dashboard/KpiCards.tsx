"use client";

import { Milk, TrendingUp, RotateCcw } from "lucide-react";

interface KpiCard {
  label: string;
  value: string;
  unit: string;
  icon: React.ReactNode;
  trend?: string;
  trendUp?: boolean;
}

const kpis: KpiCard[] = [
  {
    label: "Promedio diario Última Lactancia",
    value: "2,899",
    unit: "kg",
    icon: <Milk className="w-5 h-5" />,
    trend: "+2.4%",
    trendUp: true,
  },
  {
    label: "Ganancia global de peso Hembras",
    value: "0,503",
    unit: "kg",
    icon: <TrendingUp className="w-5 h-5" />,
    trend: "+1.1%",
    trendUp: true,
  },
  {
    label: "Ganancia global de peso Machos",
    value: "0,335",
    unit: "kg",
    icon: <TrendingUp className="w-5 h-5" />,
    trend: "-0.3%",
    trendUp: false,
  },
  {
    label: "Ganancia global de peso Maute",
    value: "0,211",
    unit: "kg",
    icon: <RotateCcw className="w-5 h-5" />,
    trend: "+0.8%",
    trendUp: true,
  },
];

export function KpiCards() {
  return (
    <section aria-label="Indicadores clave de rendimiento">
      <h2 className="text-base font-semibold text-slate-800 mb-4">
        Indicadores Clave
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <div
            key={i}
            className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 flex flex-col gap-3 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">
                {kpi.label}
              </span>
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-50 text-emerald-500">
                {kpi.icon}
              </div>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-bold text-slate-800 tabular-nums">
                {kpi.value}
              </span>
              <span className="text-sm text-slate-400 font-medium">
                {kpi.unit}
              </span>
            </div>
            {kpi.trend && (
              <span
                className={`text-xs font-medium ${
                  kpi.trendUp ? "text-emerald-600" : "text-red-500"
                }`}
              >
                {kpi.trend} vs. periodo anterior
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}