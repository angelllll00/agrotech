"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ESPECIES, getCategorias } from "@/data/species";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface AnimalFormData {
  codigo: string;
  especie: string;
  categoria: string;
  estatus: string;
  lote: string;
  fechaEntrada: string;
  causaEntrada: string;
  tecnico: string;
  comentario: string;
  estatusReproductivo: string;
  estatusProductivo: string;
  proximaRevision: string;
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function AddAnimalForm() {
  const [keepData, setKeepData] = useState(false);
  const [form, setForm] = useState<AnimalFormData>({
    codigo: "",
    especie: "",
    categoria: "",
    estatus: "",
    lote: "",
    fechaEntrada: "",
    causaEntrada: "",
    tecnico: "",
    comentario: "",
    estatusReproductivo: "",
    estatusProductivo: "",
    proximaRevision: "",
  });

  const categoriasDisponibles = form.especie ? getCategorias(form.especie) : [];

  const handleChange = (
    field: keyof AnimalFormData,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleEspecieChange = (value: string) => {
    setForm((prev) => ({ ...prev, especie: value, categoria: "" }));
  };

  const handleReset = () => {
    if (keepData) return;
    setForm({
      codigo: "",
      especie: "",
      categoria: "",
      estatus: "",
      lote: "",
      fechaEntrada: "",
      causaEntrada: "",
      tecnico: "",
      comentario: "",
      estatusReproductivo: "",
      estatusProductivo: "",
      proximaRevision: "",
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Animal data:", form);
  };

  return (
    <section
      aria-label="Formulario de registro de animal"
      className="bg-white rounded-xl border border-slate-100 shadow-sm"
    >
      {/* Title bar */}
      <div className="px-6 pt-6 pb-4 border-b border-slate-100">
        <h2 className="text-lg font-semibold text-slate-800">
          Agregar Animal
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Complete los campos para registrar un nuevo semoviente en el sistema.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-6">
        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Código */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="codigo" className="text-slate-500 text-xs font-medium">
              Código
            </Label>
            <Input
              id="codigo"
              placeholder="Ej. V-001"
              value={form.codigo}
              onChange={(e) => handleChange("codigo", e.target.value)}
              className="bg-slate-50/50 border-slate-200 focus-visible:border-emerald-400 focus-visible:ring-emerald-400/30"
            />
          </div>

          {/* Especie */}
          <div className="flex flex-col gap-1.5">
            <Label className="text-slate-500 text-xs font-medium">
              Especie <span className="text-red-500">*</span>
            </Label>
            <Select
              value={form.especie}
              onValueChange={handleEspecieChange}
            >
              <SelectTrigger className="w-full bg-slate-50/50 border-slate-200 focus:ring-emerald-400/30">
                <SelectValue placeholder="Seleccione especie..." />
              </SelectTrigger>
              <SelectContent>
                {ESPECIES.map((e) => (
                  <SelectItem key={e} value={e}>{e}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Categoría (depends on especie) */}
          <div className="flex flex-col gap-1.5">
            <Label className="text-slate-500 text-xs font-medium">
              Categoría <span className="text-red-500">*</span>
            </Label>
            <Select
              value={form.categoria}
              onValueChange={(v) => handleChange("categoria", v)}
              disabled={!form.especie}
            >
              <SelectTrigger className={`w-full bg-slate-50/50 border-slate-200 focus:ring-emerald-400/30 ${!form.especie ? "opacity-50 cursor-not-allowed" : ""}`}>
                <SelectValue placeholder={form.especie ? "Seleccione categoría..." : "Seleccione especie primero"} />
              </SelectTrigger>
              <SelectContent>
                {categoriasDisponibles.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Estatus */}
          <div className="flex flex-col gap-1.5">
            <Label className="text-slate-500 text-xs font-medium">
              Estatus
            </Label>
            <Select
              value={form.estatus}
              onValueChange={(v) => handleChange("estatus", v)}
            >
              <SelectTrigger className="w-full bg-slate-50/50 border-slate-200 focus:ring-emerald-400/30">
                <SelectValue placeholder="Seleccione..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="activo">Activo</SelectItem>
                <SelectItem value="inactivo">Inactivo</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Lote */}
          <div className="flex flex-col gap-1.5">
            <Label className="text-slate-500 text-xs font-medium">
              Lote
            </Label>
            <Select
              value={form.lote}
              onValueChange={(v) => handleChange("lote", v)}
            >
              <SelectTrigger className="w-full bg-slate-50/50 border-slate-200 focus:ring-emerald-400/30">
                <SelectValue placeholder="Seleccione..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="lote-a">Lote A</SelectItem>
                <SelectItem value="lote-b">Lote B</SelectItem>
                <SelectItem value="lote-c">Lote C</SelectItem>
                <SelectItem value="lote-d">Lote D</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Fecha de Entrada */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="fechaEntrada" className="text-slate-500 text-xs font-medium">
              Fecha de Entrada
            </Label>
            <Input
              id="fechaEntrada"
              type="date"
              value={form.fechaEntrada}
              onChange={(e) => handleChange("fechaEntrada", e.target.value)}
              className="bg-slate-50/50 border-slate-200 focus-visible:border-emerald-400 focus-visible:ring-emerald-400/30"
            />
          </div>

          {/* Causa de Entrada */}
          <div className="flex flex-col gap-1.5">
            <Label className="text-slate-500 text-xs font-medium">
              Causa de Entrada
            </Label>
            <Select
              value={form.causaEntrada}
              onValueChange={(v) => handleChange("causaEntrada", v)}
            >
              <SelectTrigger className="w-full bg-slate-50/50 border-slate-200 focus:ring-emerald-400/30">
                <SelectValue placeholder="Seleccione..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ingreso">Ingreso</SelectItem>
                <SelectItem value="nacimiento">Nacimiento</SelectItem>
                <SelectItem value="compra">Compra</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Técnico */}
          <div className="flex flex-col gap-1.5">
            <Label className="text-slate-500 text-xs font-medium">
              Técnico
            </Label>
            <Select
              value={form.tecnico}
              onValueChange={(v) => handleChange("tecnico", v)}
            >
              <SelectTrigger className="w-full bg-slate-50/50 border-slate-200 focus:ring-emerald-400/30">
                <SelectValue placeholder="Seleccione..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tech-1">Carlos Méndez</SelectItem>
                <SelectItem value="tech-2">María García</SelectItem>
                <SelectItem value="tech-3">Juan Pérez</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Estatus Reproductivo */}
          <div className="flex flex-col gap-1.5">
            <Label className="text-slate-500 text-xs font-medium">
              Estatus Reproductivo
            </Label>
            <Select
              value={form.estatusReproductivo}
              onValueChange={(v) => handleChange("estatusReproductivo", v)}
            >
              <SelectTrigger className="w-full bg-slate-50/50 border-slate-200 focus:ring-emerald-400/30">
                <SelectValue placeholder="Seleccione..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="vacia">Vacía</SelectItem>
                <SelectItem value="pregnada">Preñada</SelectItem>
                <SelectItem value="en-espera">En espera</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Estatus Productivo */}
          <div className="flex flex-col gap-1.5">
            <Label className="text-slate-500 text-xs font-medium">
              Estatus Productivo
            </Label>
            <Select
              value={form.estatusProductivo}
              onValueChange={(v) => handleChange("estatusProductivo", v)}
            >
              <SelectTrigger className="w-full bg-slate-50/50 border-slate-200 focus:ring-emerald-400/30">
                <SelectValue placeholder="Seleccione..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="seca">Seca</SelectItem>
                <SelectItem value="ordeno">Ordeño</SelectItem>
                <SelectItem value="criando">Criando</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Próxima revisión */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="proximaRevision" className="text-slate-500 text-xs font-medium">
              Próxima revisión
            </Label>
            <Input
              id="proximaRevision"
              type="date"
              value={form.proximaRevision}
              onChange={(e) => handleChange("proximaRevision", e.target.value)}
              className="bg-slate-50/50 border-slate-200 focus-visible:border-emerald-400 focus-visible:ring-emerald-400/30"
            />
          </div>

          {/* Comentario — spans full width */}
          <div className="flex flex-col gap-1.5 md:col-span-2 lg:col-span-2">
            <Label htmlFor="comentario" className="text-slate-500 text-xs font-medium">
              Comentario
            </Label>
            <Textarea
              id="comentario"
              placeholder="Observaciones adicionales..."
              value={form.comentario}
              onChange={(e) => handleChange("comentario", e.target.value)}
              className="bg-slate-50/50 border-slate-200 focus-visible:border-emerald-400 focus-visible:ring-emerald-400/30 min-h-[80px]"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <Switch
              id="keepData"
              checked={keepData}
              onCheckedChange={setKeepData}
              className="data-[state=checked]:bg-emerald-500"
            />
            <Label htmlFor="keepData" className="text-sm text-slate-500 cursor-pointer">
              Mantener datos
            </Label>
          </div>
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              className="rounded-lg border-slate-200 text-slate-600 hover:bg-slate-50"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={!form.especie || !form.categoria}
              className="rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm"
            >
              Guardar
            </Button>
          </div>
        </div>
      </form>
    </section>
  );
}