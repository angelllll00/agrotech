"use client";

import { useMemo } from "react";
import { Printer, PieChart as PieIcon, TableIcon, HeartPulse, Milk, Weight, Tag, ArrowRightLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Animal } from "./AnimalDetailSheet";

/* ------------------------------------------------------------------ */
/*  Mock Data (same 45 animals)                                        */
/* ------------------------------------------------------------------ */

const ANIMALS: Animal[] = [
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
  { id: "18", codigo: "N-001", especie: "Bovino", categoria: "Novilla", estatus: "Activo", lote: "Lote B", fechaEntrada: "2024-06-10", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "Vacía", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "320", raza: "Holstein", comentario: "Primer servicio próximo." },
  { id: "19", codigo: "N-002", especie: "Bovino", categoria: "Novilla", estatus: "Activo", lote: "Lote B", fechaEntrada: "2024-04-15", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "En espera", estatusProductivo: "N/A", proximaRevision: "2026-07-25", peso: "305", raza: "Pardo Suizo", comentario: "" },
  { id: "20", codigo: "N-003", especie: "Bovino", categoria: "Novilla", estatus: "Activo", lote: "Lote C", fechaEntrada: "2024-01-22", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "Vacía", estatusProductivo: "N/A", proximaRevision: "2026-08-10", peso: "340", raza: "Holstein", comentario: "Comprada para reemplazo." },
  { id: "21", codigo: "N-004", especie: "Bovino", categoria: "Novilla", estatus: "Activo", lote: "Lote C", fechaEntrada: "2023-10-05", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "Vacía", estatusProductivo: "N/A", proximaRevision: "2026-08-15", peso: "295", raza: "Jersey", comentario: "" },
  { id: "22", codigo: "N-005", especie: "Bovino", categoria: "Novilla", estatus: "Activo", lote: "Lote C", fechaEntrada: "2023-07-18", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "En espera", estatusProductivo: "N/A", proximaRevision: "2026-07-20", peso: "280", raza: "Holstein", comentario: "En desarrollo." },
  { id: "23", codigo: "N-006", especie: "Bovino", categoria: "Novilla", estatus: "Activo", lote: "Lote D", fechaEntrada: "2023-03-30", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "Vacía", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "310", raza: "Pardo Suizo", comentario: "" },
  { id: "24", codigo: "N-007", especie: "Bovino", categoria: "Novilla", estatus: "Inactivo", lote: "Lote D", fechaEntrada: "2022-12-01", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "Vacía", estatusProductivo: "N/A", proximaRevision: "—", peso: "275", raza: "Holstein", comentario: "En cuarentena." },
  { id: "25", codigo: "BC-001", especie: "Bovino", categoria: "Becerra", estatus: "Activo", lote: "Lote C", fechaEntrada: "2025-11-20", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "145", raza: "Holstein", comentario: "Hija de V-001." },
  { id: "26", codigo: "BC-002", especie: "Bovino", categoria: "Becerra", estatus: "Activo", lote: "Lote C", fechaEntrada: "2025-09-15", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-15", peso: "130", raza: "Holstein", comentario: "" },
  { id: "27", codigo: "BC-003", especie: "Bovino", categoria: "Becerra", estatus: "Activo", lote: "Lote D", fechaEntrada: "2025-07-08", causaEntrada: "Nacimiento", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "115", raza: "Pardo Suizo", comentario: "" },
  { id: "28", codigo: "BC-004", especie: "Bovino", categoria: "Becerra", estatus: "Activo", lote: "Lote D", fechaEntrada: "2025-04-22", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-15", peso: "98", raza: "Jersey", comentario: "" },
  { id: "29", codigo: "BC-005", especie: "Bovino", categoria: "Becerra", estatus: "Activo", lote: "Lote D", fechaEntrada: "2025-02-10", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-01", peso: "85", raza: "Holstein", comentario: "" },
  { id: "30", codigo: "BC-006", especie: "Bovino", categoria: "Becerra", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-12-01", causaEntrada: "Nacimiento", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-15", peso: "70", raza: "Holstein", comentario: "" },
  { id: "31", codigo: "MT-001", especie: "Bovino", categoria: "Mauta", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-08-15", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "210", raza: "Pardo Suizo", comentario: "" },
  { id: "32", codigo: "MT-002", especie: "Bovino", categoria: "Mauta", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-05-20", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-15", peso: "195", raza: "Holstein", comentario: "" },
  { id: "33", codigo: "MT-003", especie: "Bovino", categoria: "Mauta", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-02-28", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-01", peso: "220", raza: "Holstein", comentario: "" },
  { id: "34", codigo: "MT-004", especie: "Bovino", categoria: "Mauta", estatus: "Activo", lote: "Lote D", fechaEntrada: "2023-11-10", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-15", peso: "185", raza: "Jersey", comentario: "" },
  { id: "35", codigo: "MT-005", especie: "Bovino", categoria: "Mauta", estatus: "Inactivo", lote: "Lote D", fechaEntrada: "2023-08-01", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "—", peso: "175", raza: "Holstein", comentario: "En tratamiento." },
  { id: "36", codigo: "BCR-001", especie: "Bovino", categoria: "Becerro", estatus: "Activo", lote: "Lote C", fechaEntrada: "2025-12-05", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-07-20", peso: "55", raza: "Holstein", comentario: "Hijo de V-004." },
  { id: "37", codigo: "BCR-002", especie: "Bovino", categoria: "Becerro", estatus: "Activo", lote: "Lote C", fechaEntrada: "2025-10-18", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "48", raza: "Holstein", comentario: "" },
  { id: "38", codigo: "BCR-003", especie: "Bovino", categoria: "Becerro", estatus: "Activo", lote: "Lote D", fechaEntrada: "2025-06-22", causaEntrada: "Nacimiento", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "38", raza: "Pardo Suizo", comentario: "" },
  { id: "39", codigo: "BCR-004", especie: "Bovino", categoria: "Becerro", estatus: "Activo", lote: "Lote D", fechaEntrada: "2025-03-14", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-01", peso: "30", raza: "Jersey", comentario: "" },
  { id: "40", codigo: "MU-001", especie: "Bovino", categoria: "Maute", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-09-01", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-15", peso: "240", raza: "Holstein", comentario: "" },
  { id: "41", codigo: "MU-002", especie: "Bovino", categoria: "Maute", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-06-15", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-01", peso: "225", raza: "Pardo Suizo", comentario: "" },
  { id: "42", codigo: "MU-003", especie: "Bovino", categoria: "Maute", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-01-20", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-15", peso: "210", raza: "Holstein", comentario: "" },
  { id: "43", codigo: "T-001", especie: "Bovino", categoria: "Toro", estatus: "Activo", lote: "Lote D", fechaEntrada: "2023-02-14", causaEntrada: "Compra", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "720", raza: "Holstein", comentario: "Semental principal." },
  { id: "44", codigo: "T-002", especie: "Bovino", categoria: "Toro", estatus: "Activo", lote: "Lote D", fechaEntrada: "2022-08-30", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-15", peso: "680", raza: "Pardo Suizo", comentario: "Reserva." },
  { id: "45", codigo: "T-003", especie: "Bovino", categoria: "Toro", estatus: "Inactivo", lote: "Lote D", fechaEntrada: "2021-05-10", causaEntrada: "Compra", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "—", peso: "650", raza: "Holstein", comentario: "Retirado del servicio." },
];

/* ------------------------------------------------------------------ */
/*  Report computation helpers                                         */
/* ------------------------------------------------------------------ */

function reportCategoria() {
  const map: Record<string, number> = {};
  ANIMALS.forEach((a) => { map[a.categoria] = (map[a.categoria] || 0) + 1; });
  return Object.entries(map)
    .sort((a, b) => b[1] - a[1])
    .map(([cat, count]) => ({ categoria: cat, cantidad: count, pct: ((count / ANIMALS.length) * 100).toFixed(1) }));
}

function reportLote() {
  const map: Record<string, Animal[]> = {};
  ANIMALS.forEach((a) => { (map[a.lote] = map[a.lote] || []).push(a); });
  return Object.entries(map).sort().map(([lote, animals]) => ({
    lote,
    total: animals.length,
    activos: animals.filter((a) => a.estatus === "Activo").length,
    inactivos: animals.filter((a) => a.estatus === "Inactivo").length,
  }));
}

function reportReproductivo() {
  const vientres = ANIMALS.filter((a) => a.categoria === "Vaca" || a.categoria === "Novilla");
  const map: Record<string, number> = {};
  vientres.forEach((a) => { map[a.estatusReproductivo] = (map[a.estatusReproductivo] || 0) + 1; });
  return { total: vientres.length, ...map };
}

function reportProductivo() {
  const vacas = ANIMALS.filter((a) => a.categoria === "Vaca");
  const map: Record<string, number> = {};
  vacas.forEach((a) => { map[a.estatusProductivo] = (map[a.estatusProductivo] || 0) + 1; });
  return { total: vacas.length, ...map };
}

function reportPeso() {
  const byCategory: Record<string, { count: number; total: number; min: number; max: number }> = {};
  ANIMALS.forEach((a) => {
    const p = parseFloat(a.peso);
    if (isNaN(p)) return;
    if (!byCategory[a.categoria]) byCategory[a.categoria] = { count: 0, total: 0, min: Infinity, max: -Infinity };
    const c = byCategory[a.categoria];
    c.count++;
    c.total += p;
    if (p < c.min) c.min = p;
    if (p > c.max) c.max = p;
  });
  return Object.entries(byCategory).map(([cat, d]) => ({
    categoria: cat,
    count: d.count,
    promedio: Math.round(d.total / d.count),
    min: d.min === Infinity ? 0 : d.min,
    max: d.max === -Infinity ? 0 : d.max,
  }));
}

function reportRaza() {
  const map: Record<string, number> = {};
  ANIMALS.forEach((a) => { map[a.raza] = (map[a.raza] || 0) + 1; });
  return Object.entries(map).sort((a, b) => b[1] - a[1]).map(([raza, count]) => ({
    raza,
    cantidad: count,
    pct: ((count / ANIMALS.length) * 100).toFixed(1),
  }));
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

/* ------------------------------------------------------------------ */
/*  Movimientos (Ingreso / Baja)                                       */
/* ------------------------------------------------------------------ */

interface Movimiento {
  id: string;
  fecha: string;
  hora: string;
  codigo: string;
  especie: string;
  categoria: string;
  tipo: "Ingreso" | "Baja";
  causa: string;
  tecnico: string;
  comentario: string;
}

const MOCK_MOVIMIENTOS: Movimiento[] = [
  { id: "m1", fecha: "2024-03-12", hora: "08:30", codigo: "V-001", especie: "Bovino", categoria: "Vaca", tipo: "Ingreso", causa: "Compra", tecnico: "Carlos Méndez", comentario: "Compra a proveedor El Cedral" },
  { id: "m2", fecha: "2024-01-20", hora: "09:15", codigo: "V-002", especie: "Bovino", categoria: "Vaca", tipo: "Ingreso", causa: "Ingreso", tecnico: "María García", comentario: "Traslado desde finca La Esperanza" },
  { id: "m3", fecha: "2023-11-05", hora: "10:00", codigo: "V-003", especie: "Bovino", categoria: "Vaca", tipo: "Ingreso", causa: "Compra", tecnico: "Carlos Méndez", comentario: "Subasta ganadera de Barinas" },
  { id: "m4", fecha: "2023-08-14", hora: "06:45", codigo: "V-004", especie: "Bovino", categoria: "Vaca", tipo: "Ingreso", causa: "Nacimiento", tecnico: "Juan Pérez", comentario: "Parto normal sin complicaciones" },
  { id: "m5", fecha: "2023-06-01", hora: "11:20", codigo: "V-005", especie: "Bovino", categoria: "Vaca", tipo: "Ingreso", causa: "Compra", tecnico: "María García", comentario: "" },
  { id: "m6", fecha: "2023-04-22", hora: "07:30", codigo: "V-006", especie: "Bovino", categoria: "Vaca", tipo: "Ingreso", causa: "Ingreso", tecnico: "Carlos Méndez", comentario: "Reubicación desde Lote C" },
  { id: "m7", fecha: "2022-07-15", hora: "14:00", codigo: "V-010", especie: "Bovino", categoria: "Vaca", tipo: "Ingreso", causa: "Compra", tecnico: "Juan Pérez", comentario: "" },
  { id: "m8", fecha: "2026-01-15", hora: "09:00", codigo: "V-010", especie: "Bovino", categoria: "Vaca", tipo: "Baja", causa: "Venta", tecnico: "Juan Pérez", comentario: "Venta a ganadero de Mérida" },
  { id: "m9", fecha: "2026-02-20", hora: "10:30", codigo: "V-016", especie: "Bovino", categoria: "Vaca", tipo: "Baja", causa: "Sacrificio", tecnico: "Carlos Méndez", comentario: "Baja por edad avanzada y baja producción" },
  { id: "m10", fecha: "2026-03-10", hora: "07:00", codigo: "T-003", especie: "Bovino", categoria: "Toro", tipo: "Baja", causa: "Venta", tecnico: "María García", comentario: "Venta a hato vecino" },
  { id: "m11", fecha: "2026-04-05", hora: "08:15", codigo: "N-007", especie: "Bovino", categoria: "Novilla", tipo: "Baja", causa: "Venta", tecnico: "Carlos Méndez", comentario: "Excedente de reemplazo" },
  { id: "m12", fecha: "2026-05-12", hora: "11:45", codigo: "MT-005", especie: "Bovino", categoria: "Mauta", tipo: "Baja", causa: "Consumo", tecnico: "María García", comentario: "Destinada al consumo interno" },
  { id: "m13", fecha: "2026-06-01", hora: "06:30", codigo: "MU-001", especie: "Bovino", categoria: "Maute", tipo: "Baja", causa: "Venta", tecnico: "Juan Pérez", comentario: "" },
  { id: "m14", fecha: "2024-06-10", hora: "07:00", codigo: "N-001", especie: "Bovino", categoria: "Novilla", tipo: "Ingreso", causa: "Nacimiento", tecnico: "Carlos Méndez", comentario: "Nacimiento en finca" },
  { id: "m15", fecha: "2024-09-01", hora: "08:00", codigo: "MU-001", especie: "Bovino", categoria: "Maute", tipo: "Ingreso", causa: "Nacimiento", tecnico: "Carlos Méndez", comentario: "" },
  { id: "m16", fecha: "2025-11-20", hora: "05:30", codigo: "BC-001", especie: "Bovino", categoria: "Becerra", tipo: "Ingreso", causa: "Nacimiento", tecnico: "María García", comentario: "Hija de V-001" },
  { id: "m17", fecha: "2025-12-05", hora: "06:00", codigo: "BCR-001", especie: "Bovino", categoria: "Becerro", tipo: "Ingreso", causa: "Nacimiento", tecnico: "María García", comentario: "Hijo de V-004" },
  { id: "m18", fecha: "2026-06-20", hora: "09:30", codigo: "BCR-004", especie: "Bovino", categoria: "Becerro", tipo: "Baja", causa: "Sacrificio", tecnico: "Juan Pérez", comentario: "Baja por enfermedad" },
];

function reportMovimientos() {
  return MOCK_MOVIMIENTOS.sort((a, b) => `${b.fecha}${b.hora}`.localeCompare(`${a.fecha}${a.hora}`));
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
<tr style="font-weight:700;background:#f8fafc"><td>Total</td><td class="right">${ANIMALS.length}</td><td class="right">100%</td></tr>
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
<tr style="font-weight:700;background:#f8fafc"><td>Total</td><td class="right">${ANIMALS.length}</td><td class="right">100%</td></tr>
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
/*  Component                                                          */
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

function ReportCard({ report }: { report: (typeof REPORTS)[number] }) {
  const Icon = report.icon;

  const getBody = (): string => {
    switch (report.key) {
      case "categoria": {
        const d = reportCategoria();
        return `<table><tr><th>Categoría</th><th class="right">Cantidad</th><th class="right">%</th></tr>${d.map((r) => `<tr><td>${r.categoria}</td><td class="right">${r.cantidad}</td><td class="right">${r.pct}%</td></tr>`).join("")}<tr style="font-weight:700;background:#f8fafc"><td>Total</td><td class="right">${ANIMALS.length}</td><td class="right">100%</td></tr></table>`;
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
        return `<table><tr><th>Raza</th><th class="right">Cantidad</th><th class="right">%</th></tr>${d.map((r) => `<tr><td>${r.raza}</td><td class="right">${r.cantidad}</td><td class="right">${r.pct}%</td></tr>`).join("")}<tr style="font-weight:700;background:#f8fafc"><td>Total</td><td class="right">${ANIMALS.length}</td><td class="right">100%</td></tr></table>`;
      }
      case "movimientos": {
        const movs = reportMovimientos();
        return `<table><tr><th>Fecha</th><th>Hora</th><th>Código</th><th>Especie</th><th>Tipo</th><th>Causa</th><th>Técnico</th><th>Comentario</th></tr>${movs.map((m) => `<tr><td>${m.fecha}</td><td>${m.hora}</td><td>${m.codigo}</td><td>${m.especie}</td><td><span class="badge ${m.tipo === "Ingreso" ? "badge-green" : "badge-red"}">${m.tipo}</span></td><td>${m.causa}</td><td>${m.tecnico}</td><td>${m.comentario || "—"}</td></tr>`).join("")}</table>`;
      }
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 flex flex-col gap-4 hover:shadow-md transition-shadow">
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
        <Button
          variant="ghost"
          size="sm"
          onClick={() => printSingle(report.title, getBody())}
          className="text-slate-400 hover:text-emerald-600 hover:bg-emerald-50"
        >
          <Printer className="w-4 h-4" />
        </Button>
      </div>
      <ReportPreview key={report.key} reportKey={report.key} />
    </div>
  );
}

function ReportPreview({ reportKey }: { reportKey: string }) {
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
      case "peso": return reportPeso();
      case "raza": return reportRaza();
      case "movimientos": return reportMovimientos();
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

      {reportKey === "peso" && (data as { categoria: string; count: number; promedio: number; min: number; max: number }[]).map((r) => (
        <div key={r.categoria} className="grid grid-cols-4 gap-2 text-center">
          <span className="text-xs text-slate-600 font-medium">{r.categoria}</span>
          <span className="text-xs text-slate-400">{r.count} anim.</span>
          <span className="text-xs text-slate-700 font-semibold">{r.promedio} kg prom.</span>
          <span className="text-xs text-slate-400">{r.min}–{r.max} kg</span>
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

      {reportKey === "movimientos" && (() => {
        const movs = data as Movimiento[];
        const ingresos = movs.filter((m) => m.tipo === "Ingreso").length;
        const bajas = movs.filter((m) => m.tipo === "Baja").length;
        return (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <Badge className="bg-emerald-100 text-emerald-700 text-xs border-0">Ingresos: {ingresos}</Badge>
              <Badge className="bg-red-100 text-red-700 text-xs border-0">Bajas: {bajas}</Badge>
            </div>
            <div className="max-h-[180px] overflow-y-auto rounded-lg border border-slate-100">
              <table className="w-full text-xs">
                <thead className="sticky top-0 bg-slate-50">
                  <tr>
                    <th className="text-left p-2 text-slate-500 font-semibold">Fecha</th>
                    <th className="text-left p-2 text-slate-500 font-semibold">Hora</th>
                    <th className="text-left p-2 text-slate-500 font-semibold">Código</th>
                    <th className="text-left p-2 text-slate-500 font-semibold">Tipo</th>
                    <th className="text-left p-2 text-slate-500 font-semibold">Causa</th>
                  </tr>
                </thead>
                <tbody>
                  {movs.slice(0, 8).map((m) => (
                    <tr key={m.id} className="border-t border-slate-50">
                      <td className="p-2 text-slate-500">{m.fecha}</td>
                      <td className="p-2 text-slate-500">{m.hora}</td>
                      <td className="p-2 font-medium text-slate-700">{m.codigo}</td>
                      <td className="p-2">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${m.tipo === "Ingreso" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
                          {m.tipo}
                        </span>
                      </td>
                      <td className="p-2 text-slate-500">{m.causa}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {movs.length > 8 && <p className="text-[11px] text-slate-400 text-center">... y {movs.length - 8} registros más</p>}
          </div>
        );
      })()}
    </div>
  );
}

export function ReportCenter() {
  return (
    <section aria-label="Centro de reportes" className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-800">Centro de Reportes</h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Consulte e imprima los reportes del hato.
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
          <ReportCard key={r.key} report={r} />
        ))}
      </div>
    </section>
  );
}