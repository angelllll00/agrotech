"use client";

import { useState, useMemo } from "react";
import { Printer, PieChart as PieIcon, TableIcon, HeartPulse, Milk, Weight, Tag, ArrowRightLeft, X, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Animal } from "./AnimalDetailSheet";
import { ALL_ANIMALS, MOCK_MOVIMIENTOS } from "@/data/mockData";
import type { Movimiento } from "@/data/mockData";
import { ESPECIES, ESPECIE_COLORS } from "@/data/species";

/* ------------------------------------------------------------------ */
/*  Report computation helpers                                         */
/* ------------------------------------------------------------------ */

function reportCategoria() {
  const map: Record<string, number> = {};
  ALL_ANIMALS.forEach((a) => { map[a.categoria] = (map[a.categoria] || 0) + 1; });
  return Object.entries(map).sort((a, b) => b[1] - a[1]).map(([cat, count]) => ({ categoria: cat, cantidad: count, pct: ((count / ALL_ANIMALS.length) * 100).toFixed(1) }));
}

function reportLote() {
  const map: Record<string, Animal[]> = {};
  ALL_ANIMALS.forEach((a) => { (map[a.lote] = map[a.lote] || []).push(a); });
  return Object.entries(map).sort().map(([lote, animals]) => ({
    lote, total: animals.length,
    activos: animals.filter((a) => a.estatus === "Activo").length,
    inactivos: animals.filter((a) => a.estatus === "Inactivo").length,
  }));
}

function reportReproductivo() {
  const vientres = ALL_ANIMALS.filter((a) => a.estatusReproductivo !== "N/A");
  const map: Record<string, number> = {};
  vientres.forEach((a) => { map[a.estatusReproductivo] = (map[a.estatusReproductivo] || 0) + 1; });
  return { total: vientres.length, ...map };
}

function reportProductivo() {
  const vacas = ALL_ANIMALS.filter((a) => a.estatusProductivo !== "N/A");
  const map: Record<string, number> = {};
  vacas.forEach((a) => { map[a.estatusProductivo] = (map[a.estatusProductivo] || 0) + 1; });
  return { total: vacas.length, ...map };
}

function reportPeso() {
  const byCategory: Record<string, { count: number; total: number; min: number; max: number }> = {};
  ALL_ANIMALS.forEach((a) => {
    const p = parseFloat(a.peso);
    if (isNaN(p)) return;
    if (!byCategory[a.categoria]) byCategory[a.categoria] = { count: 0, total: 0, min: Infinity, max: -Infinity };
    const c = byCategory[a.categoria];
    c.count++; c.total += p;
    if (p < c.min) c.min = p;
    if (p > c.max) c.max = p;
  });
  return Object.entries(byCategory).map(([cat, d]) => ({
    categoria: cat, count: d.count,
    promedio: Math.round(d.total / d.count),
    min: d.min === Infinity ? 0 : d.min,
    max: d.max === -Infinity ? 0 : d.max,
  }));
}

function reportRaza() {
  const map: Record<string, number> = {};
  ALL_ANIMALS.forEach((a) => { map[a.raza] = (map[a.raza] || 0) + 1; });
  return Object.entries(map).sort((a, b) => b[1] - a[1]).map(([raza, count]) => ({
    raza, cantidad: count, pct: ((count / ALL_ANIMALS.length) * 100).toFixed(1),
  }));
}

function reportMovimientos() {
  return [...MOCK_MOVIMIENTOS].sort((a, b) => `${b.fecha}${b.hora}`.localeCompare(`${a.fecha}${a.hora}`));
}

/* ------------------------------------------------------------------ */
/*  Print helpers                                                      */
/* ------------------------------------------------------------------ */

function buildPrintHTML(title: string, bodyContent: string) {
  return `<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8"><title>${title}</title>
<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: Arial, Helvetica, sans-serif; color: #1e293b; padding: 32px; }
h1 { font-size: 20px; margin-bottom: 4px; color: #0f172a; }
.subtitle { font-size: 12px; color: #94a3b8; margin-bottom: 24px; }
h2 { font-size: 15px; margin: 24px 0 12px; color: #334155; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; }
table { width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 13px; }
th { background: #f1f5f9; text-align: left; padding: 8px 10px; font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: 600; }
td { padding: 7px 10px; border-bottom: 1px solid #f1f5f9; }
tr:last-child td { border-bottom: none; }
.right { text-align: right; }
.badge { display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600; }
.badge-green { background: #dcfce7; color: #166534; }
.badge-red { background: #fef2f2; color: #991b1b; }
.badge-amber { background: #fefce8; color: #854d0e; }
.badge-slate { background: #f1f5f9; color: #475569; }
@media print { body { padding: 16px; } }
</style></head><body>
<h1>AgroTech — Gestión Ganadera</h1>
<p class="subtitle">Generado el ${new Date().toLocaleDateString("es-VE", { year: "numeric", month: "long", day: "numeric" })}</p>
${bodyContent}
<script>window.onload = function() { window.print(); }<\/script>
</body></html>`;
}

function printGeneral() {
  const r1 = reportCategoria();
  const r2 = reportLote();
  const rep = reportReproductivo();
  const rp = reportProductivo();
  const r5 = reportPeso();
  const r6 = reportRaza();

  const body = `
<h2>1. Inventario por Categoría</h2>
<table><tr><th>Categoría</th><th class="right">Cantidad</th><th class="right">%</th></tr>
${r1.map((r) => `<tr><td>${r.categoria}</td><td class="right">${r.cantidad}</td><td class="right">${r.pct}%</td></tr>`).join("")}
<tr style="font-weight:700;background:#f8fafc"><td>Total</td><td class="right">${ALL_ANIMALS.length}</td><td class="right">100%</td></tr>
</table>

<h2>2. Animales por Lote</h2>
<table><tr><th>Lote</th><th class="right">Total</th><th class="right">Activos</th><th class="right">Inactivos</th></tr>
${r2.map((r) => `<tr><td>${r.lote}</td><td class="right">${r.total}</td><td class="right"><span class="badge badge-green">${r.activos}</span></td><td class="right"><span class="badge badge-slate">${r.inactivos}</span></td></tr>`).join("")}
</table>

<h2>3. Situación Reproductiva</h2>
<table><tr><th>Estado</th><th class="right">Cantidad</th></tr>
<tr><td><span class="badge badge-green">Preñada</span></td><td class="right">${rep["Preñada"] || 0}</td></tr>
<tr><td><span class="badge badge-red">Vacía</span></td><td class="right">${rep["Vacía"] || 0}</td></tr>
<tr><td><span class="badge badge-amber">En espera</span></td><td class="right">${rep["En espera"] || 0}</td></tr>
<tr style="font-weight:700;background:#f8fafc"><td>Total vientres</td><td class="right">${rep.total}</td></tr>
</table>

<h2>4. Situación Productiva</h2>
<table><tr><th>Estado</th><th class="right">Cantidad</th></tr>
<tr><td><span class="badge badge-green">Ordeño</span></td><td class="right">${rp["Ordeño"] || 0}</td></tr>
<tr><td><span class="badge badge-slate">Seca</span></td><td class="right">${rp["Seca"] || 0}</td></tr>
<tr><td><span class="badge badge-green">Criando</span></td><td class="right">${rp["Criando"] || 0}</td></tr>
<tr style="font-weight:700;background:#f8fafc"><td>Total vacas</td><td class="right">${rp.total}</td></tr>
</table>

<h2>5. Análisis de Peso</h2>
<table><tr><th>Categoría</th><th class="right">Animales</th><th class="right">Prom. (kg)</th><th class="right">Mín (kg)</th><th class="right">Máx (kg)</th></tr>
${r5.map((r) => `<tr><td>${r.categoria}</td><td class="right">${r.count}</td><td class="right">${r.promedio}</td><td class="right">${r.min}</td><td class="right">${r.max}</td></tr>`).join("")}
</table>

<h2>6. Distribución por Raza</h2>
<table><tr><th>Raza</th><th class="right">Cantidad</th><th class="right">%</th></tr>
${r6.map((r) => `<tr><td>${r.raza}</td><td class="right">${r.cantidad}</td><td class="right">${r.pct}%</td></tr>`).join("")}
<tr style="font-weight:700;background:#f8fafc"><td>Total</td><td class="right">${ALL_ANIMALS.length}</td><td class="right">100%</td></tr>
</table>

<h2>7. Movimientos (Ingresos y Bajas)</h2>
<table><tr><th>Fecha</th><th>Hora</th><th>Código</th><th>Especie</th><th>Tipo</th><th>Causa</th><th>Técnico</th><th>Comentario</th></tr>
${reportMovimientos().map((m) => `<tr><td>${m.fecha}</td><td>${m.hora}</td><td>${m.codigo}</td><td>${m.especie}</td><td><span class="badge ${m.tipo === "Ingreso" ? "badge-green" : "badge-red"}">${m.tipo}</span></td><td>${m.causa}</td><td>${m.tecnico}</td><td>${m.comentario || "—"}</td></tr>`).join("")}
<tr style="font-weight:700;background:#f8fafc"><td colspan="2">Total</td><td colspan="6">${MOCK_MOVIMIENTOS.filter((m) => m.tipo === "Ingreso").length} ingresos / ${MOCK_MOVIMIENTOS.filter((m) => m.tipo === "Baja").length} bajas</td></tr>
</table>`;

  const w = window.open("", "_blank");
  if (!w) return;
  w.document.write(buildPrintHTML("Reporte General — AgroTech", body));
  w.document.close();
}

function printSingle(title: string, bodyContent: string) {
  const w = window.open("", "_blank");
  if (!w) return;
  w.document.write(buildPrintHTML(title, bodyContent));
  w.document.close();
}

/* ------------------------------------------------------------------ */
/*  Report definitions                                                */
/* ------------------------------------------------------------------ */

const REPORTS = [
  { key: "categoria", title: "Inventario por Categoría", desc: "Distribución de animales por tipo de categoría", icon: PieIcon, color: "bg-emerald-500" },
  { key: "lote", title: "Animales por Lote", desc: "Cantidad de animales agrupados por lote", icon: TableIcon, color: "bg-blue-500" },
  { key: "reproductivo", title: "Situación Reproductiva", desc: "Estado reproductivo de vientres", icon: HeartPulse, color: "bg-rose-500" },
  { key: "productivo", title: "Situación Productiva", desc: "Estado productivo de vacas en lactancia", icon: Milk, color: "bg-amber-500" },
  { key: "peso", title: "Análisis de Peso", desc: "Estadísticas de peso por categoría", icon: Weight, color: "bg-violet-500" },
  { key: "raza", title: "Distribución por Raza", desc: "Proporción de animales según raza", icon: Tag, color: "bg-teal-500" },
  { key: "movimientos", title: "Movimientos", desc: "Registro de ingresos y bajas de animales", icon: ArrowRightLeft, color: "bg-orange-500" },
] as const;

/* ------------------------------------------------------------------ */
/*  Preview content for each report card                              */
/* ------------------------------------------------------------------ */

function PreviewContent({ reportKey }: { reportKey: string }) {
  const data = useMemo(() => {
    switch (reportKey) {
      case "categoria": return reportCategoria();
      case "lote": return reportLote();
      case "reproductivo": {
        const d = reportReproductivo();
        return [
          { label: "Preñada", value: d["Preñada"] || 0, cls: "bg-emerald-100 text-emerald-700" },
          { label: "Vacía", value: d["Vacía"] || 0, cls: "bg-red-100 text-red-700" },
          { label: "En espera", value: d["En espera"] || 0, cls: "bg-amber-100 text-amber-700" },
        ];
      }
      case "productivo": {
        const d = reportProductivo();
        return [
          { label: "Ordeño", value: d["Ordeño"] || 0, cls: "bg-emerald-100 text-emerald-700" },
          { label: "Seca", value: d["Seca"] || 0, cls: "bg-slate-100 text-slate-500" },
          { label: "Criando", value: d["Criando"] || 0, cls: "bg-sky-100 text-sky-700" },
        ];
      }
      case "peso": return reportPeso().slice(0, 4);
      case "raza": return reportRaza();
      case "movimientos": return reportMovimientos().slice(0, 5);
      default: return [];
    }
  }, [reportKey]);

  return (
    <div className="flex flex-col gap-1.5">
      {reportKey === "categoria" && (data as { categoria: string; cantidad: number; pct: string }[]).map((r) => (
        <div key={r.categoria} className="flex items-center justify-between text-sm">
          <span className="text-slate-600">{r.categoria}</span>
          <div className="flex items-center gap-3">
            <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${r.pct}%` }} />
            </div>
            <span className="text-slate-500 text-xs tabular-nums w-16 text-right">{r.cantidad} ({r.pct}%)</span>
          </div>
        </div>
      ))}

      {reportKey === "lote" && (data as { lote: string; total: number; activos: number; inactivos: number }[]).map((r) => (
        <div key={r.lote} className="flex items-center justify-between text-sm">
          <span className="text-slate-600">{r.lote}</span>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs">{r.total} total</Badge>
            <Badge className="bg-emerald-100 text-emerald-700 text-xs border-0">{r.activos} activos</Badge>
          </div>
        </div>
      ))}

      {(reportKey === "reproductivo" || reportKey === "productivo") && (data as { label: string; value: number; cls: string }[]).map((r) => (
        <div key={r.label} className="flex items-center justify-between text-sm">
          <span className={`${r.cls} px-2 py-0.5 rounded-md text-xs font-semibold`}>{r.label}</span>
          <span className="text-slate-700 font-semibold tabular-nums">{r.value}</span>
        </div>
      ))}

      {reportKey === "peso" && (data as { categoria: string; count: number; promedio: number }[]).map((r) => (
        <div key={r.categoria} className="grid grid-cols-3 gap-2 text-center">
          <span className="text-xs text-slate-600 font-medium">{r.categoria}</span>
          <span className="text-xs text-slate-400">{r.count} anim.</span>
          <span className="text-xs text-slate-700 font-semibold">{r.promedio} kg prom.</span>
        </div>
      ))}

      {reportKey === "raza" && (data as { raza: string; cantidad: number; pct: string }[]).map((r) => (
        <div key={r.raza} className="flex items-center justify-between text-sm">
          <span className="text-slate-600">{r.raza}</span>
          <div className="flex items-center gap-3">
            <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-teal-500 rounded-full" style={{ width: `${r.pct}%` }} />
            </div>
            <span className="text-slate-500 text-xs tabular-nums w-16 text-right">{r.cantidad} ({r.pct}%)</span>
          </div>
        </div>
      ))}

      {reportKey === "movimientos" && (data as Movimiento[]).map((m) => (
        <div key={m.id} className="flex items-center justify-between text-xs py-0.5">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 tabular-nums">{m.fecha}</span>
            <span className="font-medium text-slate-700">{m.codigo}</span>
          </div>
          <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${m.tipo === "Ingreso" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
            {m.tipo}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Detailed view for each report (shown in dialog)                    */
/* ------------------------------------------------------------------ */

function DetailView({ reportKey }: { reportKey: string }) {
  const data = useMemo(() => {
    switch (reportKey) {
      case "categoria": return reportCategoria();
      case "lote": return reportLote();
      case "reproductivo": return reportReproductivo();
      case "productivo": return reportProductivo();
      case "peso": return reportPeso();
      case "raza": return reportRaza();
      case "movimientos": return reportMovimientos();
      default: return null;
    }
  }, [reportKey]);

  if (!data) return null;

  if (reportKey === "categoria") {
    const d = data as { categoria: string; cantidad: number; pct: string }[];
    return (
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="text-left py-2 px-3 text-xs font-semibold text-slate-500 uppercase">Categoría</th>
              <th className="text-right py-2 px-3 text-xs font-semibold text-slate-500 uppercase">Cantidad</th>
              <th className="text-right py-2 px-3 text-xs font-semibold text-slate-500 uppercase">%</th>
              <th className="py-2 px-3 text-xs font-semibold text-slate-500 uppercase w-1/3">Distribución</th>
            </tr>
          </thead>
          <tbody>
            {d.map((r) => (
              <tr key={r.categoria} className="border-b border-slate-50 hover:bg-slate-50/50">
                <td className="py-2 px-3 font-medium text-slate-700">{r.categoria}</td>
                <td className="py-2 px-3 text-right tabular-nums">{r.cantidad}</td>
                <td className="py-2 px-3 text-right tabular-nums text-slate-500">{r.pct}%</td>
                <td className="py-2 px-3">
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: `${r.pct}%` }} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-slate-50 font-bold">
              <td className="py-2 px-3 text-slate-800">Total</td>
              <td className="py-2 px-3 text-right tabular-nums text-slate-800">{ALL_ANIMALS.length}</td>
              <td className="py-2 px-3 text-right tabular-nums text-slate-800">100%</td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>
    );
  }

  if (reportKey === "lote") {
    const d = data as { lote: string; total: number; activos: number; inactivos: number }[];
    return (
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="text-left py-2 px-3 text-xs font-semibold text-slate-500 uppercase">Lote</th>
              <th className="text-right py-2 px-3 text-xs font-semibold text-slate-500 uppercase">Total</th>
              <th className="text-right py-2 px-3 text-xs font-semibold text-slate-500 uppercase">Activos</th>
              <th className="text-right py-2 px-3 text-xs font-semibold text-slate-500 uppercase">Inactivos</th>
            </tr>
          </thead>
          <tbody>
            {d.map((r) => (
              <tr key={r.lote} className="border-b border-slate-50 hover:bg-slate-50/50">
                <td className="py-2 px-3 font-medium text-slate-700">{r.lote}</td>
                <td className="py-2 px-3 text-right tabular-nums">{r.total}</td>
                <td className="py-2 px-3 text-right"><Badge className="bg-emerald-100 text-emerald-700 text-xs border-0">{r.activos}</Badge></td>
                <td className="py-2 px-3 text-right"><Badge className="bg-slate-100 text-slate-500 text-xs border-0">{r.inactivos}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (reportKey === "reproductivo") {
    const d = data as { total: number; [key: string]: number };
    const items = [
      { label: "Preñada", value: d["Preñada"] || 0, cls: "bg-emerald-100 text-emerald-700" },
      { label: "Vacía", value: d["Vacía"] || 0, cls: "bg-red-100 text-red-700" },
      { label: "En espera", value: d["En espera"] || 0, cls: "bg-amber-100 text-amber-700" },
    ];
    return (
      <div className="flex flex-col gap-3">
        <p className="text-sm text-slate-500">Total de vientres: <span className="font-semibold text-slate-700">{d.total}</span></p>
        {items.map((item) => (
          <div key={item.label} className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
            <span className={`${item.cls} px-3 py-1 rounded-md text-sm font-semibold`}>{item.label}</span>
            <div className="flex items-center gap-3">
              <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${d.total ? (item.value / d.total) * 100 : 0}%` }} />
              </div>
              <span className="text-sm font-bold text-slate-700 tabular-nums w-8 text-right">{item.value}</span>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (reportKey === "productivo") {
    const d = data as { total: number; [key: string]: number };
    const items = [
      { label: "Ordeño", value: d["Ordeño"] || 0, cls: "bg-emerald-100 text-emerald-700", barColor: "#34d399" },
      { label: "Seca", value: d["Seca"] || 0, cls: "bg-slate-100 text-slate-500", barColor: "#94a3b8" },
      { label: "Criando", value: d["Criando"] || 0, cls: "bg-sky-100 text-sky-700", barColor: "#60a5fa" },
    ];
    return (
      <div className="flex flex-col gap-3">
        <p className="text-sm text-slate-500">Total de animales productivos: <span className="font-semibold text-slate-700">{d.total}</span></p>
        {items.map((item) => (
          <div key={item.label} className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
            <span className={`${item.cls} px-3 py-1 rounded-md text-sm font-semibold`}>{item.label}</span>
            <div className="flex items-center gap-3">
              <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${d.total ? (item.value / d.total) * 100 : 0}%`, backgroundColor: item.barColor }} />
              </div>
              <span className="text-sm font-bold text-slate-700 tabular-nums w-8 text-right">{item.value}</span>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (reportKey === "peso") {
    const d = data as { categoria: string; count: number; promedio: number; min: number; max: number }[];
    return (
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="text-left py-2 px-3 text-xs font-semibold text-slate-500 uppercase">Categoría</th>
              <th className="text-right py-2 px-3 text-xs font-semibold text-slate-500 uppercase">Animales</th>
              <th className="text-right py-2 px-3 text-xs font-semibold text-slate-500 uppercase">Prom. (kg)</th>
              <th className="text-right py-2 px-3 text-xs font-semibold text-slate-500 uppercase">Mín (kg)</th>
              <th className="text-right py-2 px-3 text-xs font-semibold text-slate-500 uppercase">Máx (kg)</th>
            </tr>
          </thead>
          <tbody>
            {d.map((r) => (
              <tr key={r.categoria} className="border-b border-slate-50 hover:bg-slate-50/50">
                <td className="py-2 px-3 font-medium text-slate-700">{r.categoria}</td>
                <td className="py-2 px-3 text-right tabular-nums">{r.count}</td>
                <td className="py-2 px-3 text-right tabular-nums font-semibold">{r.promedio}</td>
                <td className="py-2 px-3 text-right tabular-nums text-slate-500">{r.min}</td>
                <td className="py-2 px-3 text-right tabular-nums text-slate-500">{r.max}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (reportKey === "raza") {
    const d = data as { raza: string; cantidad: number; pct: string }[];
    return (
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="text-left py-2 px-3 text-xs font-semibold text-slate-500 uppercase">Raza</th>
              <th className="text-right py-2 px-3 text-xs font-semibold text-slate-500 uppercase">Cantidad</th>
              <th className="text-right py-2 px-3 text-xs font-semibold text-slate-500 uppercase">%</th>
              <th className="py-2 px-3 text-xs font-semibold text-slate-500 uppercase w-1/3">Distribución</th>
            </tr>
          </thead>
          <tbody>
            {d.map((r) => (
              <tr key={r.raza} className="border-b border-slate-50 hover:bg-slate-50/50">
                <td className="py-2 px-3 font-medium text-slate-700">{r.raza}</td>
                <td className="py-2 px-3 text-right tabular-nums">{r.cantidad}</td>
                <td className="py-2 px-3 text-right tabular-nums text-slate-500">{r.pct}%</td>
                <td className="py-2 px-3">
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-teal-500 rounded-full transition-all" style={{ width: `${r.pct}%` }} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-slate-50 font-bold">
              <td className="py-2 px-3 text-slate-800">Total</td>
              <td className="py-2 px-3 text-right tabular-nums text-slate-800">{ALL_ANIMALS.length}</td>
              <td className="py-2 px-3 text-right tabular-nums text-slate-800">100%</td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>
    );
  }

  if (reportKey === "movimientos") {
    const movs = data as Movimiento[];
    const ingresos = movs.filter((m) => m.tipo === "Ingreso").length;
    const bajas = movs.filter((m) => m.tipo === "Baja").length;
    return (
      <div className="flex flex-col gap-4">
        <div className="flex gap-4">
          <div className="flex-1 p-3 rounded-lg bg-emerald-50 border border-emerald-200">
            <p className="text-xs text-emerald-600 font-medium">Ingresos</p>
            <p className="text-2xl font-bold text-emerald-700">{ingresos}</p>
          </div>
          <div className="flex-1 p-3 rounded-lg bg-red-50 border border-red-200">
            <p className="text-xs text-red-600 font-medium">Bajas</p>
            <p className="text-2xl font-bold text-red-700">{bajas}</p>
          </div>
        </div>
        <div className="overflow-x-auto max-h-[400px] overflow-y-auto rounded-lg border border-slate-100">
          <table className="w-full text-xs">
            <thead className="sticky top-0 bg-slate-50">
              <tr>
                <th className="text-left p-2 text-slate-500 font-semibold">Fecha</th>
                <th className="text-left p-2 text-slate-500 font-semibold">Hora</th>
                <th className="text-left p-2 text-slate-500 font-semibold">Código</th>
                <th className="text-left p-2 text-slate-500 font-semibold">Especie</th>
                <th className="text-left p-2 text-slate-500 font-semibold">Tipo</th>
                <th className="text-left p-2 text-slate-500 font-semibold">Causa</th>
                <th className="text-left p-2 text-slate-500 font-semibold">Técnico</th>
                <th className="text-left p-2 text-slate-500 font-semibold">Comentario</th>
              </tr>
            </thead>
            <tbody>
              {movs.map((m) => (
                <tr key={m.id} className="border-t border-slate-50 hover:bg-slate-50/50">
                  <td className="p-2 text-slate-500 tabular-nums">{m.fecha}</td>
                  <td className="p-2 text-slate-500 tabular-nums">{m.hora}</td>
                  <td className="p-2 font-medium text-slate-700">{m.codigo}</td>
                  <td className="p-2">
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: ESPECIE_COLORS[m.especie as keyof typeof ESPECIE_COLORS] || "#94a3b8" }} />
                      {m.especie}
                    </span>
                  </td>
                  <td className="p-2">
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${m.tipo === "Ingreso" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
                      {m.tipo}
                    </span>
                  </td>
                  <td className="p-2 text-slate-500">{m.causa}</td>
                  <td className="p-2 text-slate-500">{m.tecnico}</td>
                  <td className="p-2 text-slate-400 max-w-[200px] truncate">{m.comentario || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return null;
}

/* ------------------------------------------------------------------ */
/*  Report Card (preview + click to expand)                            */
/* ------------------------------------------------------------------ */

function ReportCard({ report, onExpand }: { report: (typeof REPORTS)[number]; onExpand: () => void }) {
  const Icon = report.icon;

  const getPrintBody = (): string => {
    switch (report.key) {
      case "categoria": {
        const d = reportCategoria();
        return `<table><tr><th>Categoría</th><th class="right">Cantidad</th><th class="right">%</th></tr>${d.map((r) => `<tr><td>${r.categoria}</td><td class="right">${r.cantidad}</td><td class="right">${r.pct}%</td></tr>`).join("")}<tr style="font-weight:700;background:#f8fafc"><td>Total</td><td class="right">${ALL_ANIMALS.length}</td><td class="right">100%</td></tr></table>`;
      }
      case "lote": {
        const d = reportLote();
        return `<table><tr><th>Lote</th><th class="right">Total</th><th class="right">Activos</th><th class="right">Inactivos</th></tr>${d.map((r) => `<tr><td>${r.lote}</td><td class="right">${r.total}</td><td class="right">${r.activos}</td><td class="right">${r.inactivos}</td></tr>`).join("")}</table>`;
      }
      case "reproductivo": {
        const d = reportReproductivo();
        return `<table><tr><th>Estado</th><th class="right">Cantidad</th></tr><tr><td>Preñada</td><td class="right">${d["Preñada"] || 0}</td></tr><tr><td>Vacía</td><td class="right">${d["Vacía"] || 0}</td></tr><tr><td>En espera</td><td class="right">${d["En espera"] || 0}</td></tr><tr style="font-weight:700;background:#f8fafc"><td>Total</td><td class="right">${d.total}</td></tr></table>`;
      }
      case "productivo": {
        const d = reportProductivo();
        return `<table><tr><th>Estado</th><th class="right">Cantidad</th></tr><tr><td>Ordeño</td><td class="right">${d["Ordeño"] || 0}</td></tr><tr><td>Seca</td><td class="right">${d["Seca"] || 0}</td></tr><tr><td>Criando</td><td class="right">${d["Criando"] || 0}</td></tr><tr style="font-weight:700;background:#f8fafc"><td>Total</td><td class="right">${d.total}</td></tr></table>`;
      }
      case "peso": {
        const d = reportPeso();
        return `<table><tr><th>Categoría</th><th class="right">Animales</th><th class="right">Prom. (kg)</th><th class="right">Mín</th><th class="right">Máx</th></tr>${d.map((r) => `<tr><td>${r.categoria}</td><td class="right">${r.count}</td><td class="right">${r.promedio}</td><td class="right">${r.min}</td><td class="right">${r.max}</td></tr>`).join("")}</table>`;
      }
      case "raza": {
        const d = reportRaza();
        return `<table><tr><th>Raza</th><th class="right">Cantidad</th><th class="right">%</th></tr>${d.map((r) => `<tr><td>${r.raza}</td><td class="right">${r.cantidad}</td><td class="right">${r.pct}%</td></tr>`).join("")}<tr style="font-weight:700;background:#f8fafc"><td>Total</td><td class="right">${ALL_ANIMALS.length}</td><td class="right">100%</td></tr></table>`;
      }
      case "movimientos": {
        const movs = reportMovimientos();
        return `<table><tr><th>Fecha</th><th>Hora</th><th>Código</th><th>Especie</th><th>Tipo</th><th>Causa</th><th>Técnico</th><th>Comentario</th></tr>${movs.map((m) => `<tr><td>${m.fecha}</td><td>${m.hora}</td><td>${m.codigo}</td><td>${m.especie}</td><td><span class="badge ${m.tipo === "Ingreso" ? "badge-green" : "badge-red"}">${m.tipo}</span></td><td>${m.causa}</td><td>${m.tecnico}</td><td>${m.comentario || "—"}</td></tr>`).join("")}</table>`;
      }
    }
  };

  return (
    <div
      className="bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
      onClick={onExpand}
    >
      <div className="p-5 flex flex-col gap-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-lg ${report.color} flex items-center justify-center text-white`}>
              <Icon className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-800">{report.title}</h3>
              <p className="text-xs text-slate-400 mt-0.5">{report.desc}</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => { e.stopPropagation(); printSingle(report.title, getPrintBody()); }}
              className="text-slate-400 hover:text-emerald-600 hover:bg-emerald-50"
            >
              <Printer className="w-4 h-4" />
            </Button>
            <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-500 transition-colors" />
          </div>
        </div>
        <PreviewContent reportKey={report.key} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main export                                                        */
/* ------------------------------------------------------------------ */

export function ReportCenter() {
  const [expandedReport, setExpandedReport] = useState<string | null>(null);

  const expandedDef = REPORTS.find((r) => r.key === expandedReport);

  return (
    <section aria-label="Centro de reportes" className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-800">Centro de Reportes</h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Haga clic en un reporte para ver el detalle completo.
          </p>
        </div>
        <Button
          onClick={printGeneral}
          className="rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm gap-2"
        >
          <Printer className="w-4 h-4" />
          Imprimir General
        </Button>
      </div>

      {/* Report cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {REPORTS.map((r) => (
          <ReportCard key={r.key} report={r} onExpand={() => setExpandedReport(r.key)} />
        ))}
      </div>

      {/* Expanded detail dialog */}
      <Dialog open={!!expandedReport} onOpenChange={(open) => { if (!open) setExpandedReport(null); }}>
        <DialogContent className="sm:max-w-3xl w-full max-h-[85vh] overflow-y-auto p-0">
          <DialogHeader className="px-6 pt-6 pb-4 border-b border-slate-100 flex flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              {expandedDef && (
                <div className={`w-9 h-9 rounded-lg ${expandedDef.color} flex items-center justify-center text-white`}>
                  <expandedDef.icon className="w-4 h-4" />
                </div>
              )}
              <div>
                <DialogTitle className="text-base font-semibold text-slate-800">
                  {expandedDef?.title}
                </DialogTitle>
                <p className="text-xs text-slate-400 mt-0.5">{expandedDef?.desc}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  if (!expandedDef) return;
                  const getBody = () => {
                    switch (expandedDef.key) {
                      case "categoria": {
                        const d = reportCategoria();
                        return `<table><tr><th>Categoría</th><th class="right">Cantidad</th><th class="right">%</th></tr>${d.map((r) => `<tr><td>${r.categoria}</td><td class="right">${r.cantidad}</td><td class="right">${r.pct}%</td></tr>`).join("")}<tr style="font-weight:700;background:#f8fafc"><td>Total</td><td class="right">${ALL_ANIMALS.length}</td><td class="right">100%</td></tr></table>`;
                      }
                      default: return "";
                    }
                  };
                  printSingle(expandedDef.title, getBody());
                }}
                className="gap-1.5 text-xs"
              >
                <Printer className="w-3.5 h-3.5" />
                Imprimir
              </Button>
            </div>
          </DialogHeader>
          {expandedReport && (
            <div className="px-6 py-4">
              <DetailView reportKey={expandedReport} />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}