"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface CreateLotDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateLotDialog({ open, onOpenChange }: CreateLotDialogProps) {
  const [form, setForm] = useState({
    nombre: "",
    categoria: "",
    capacidad: "",
    ubicacion: "",
    responsable: "",
    descripcion: "",
  });

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ready for Supabase integration
    console.log("New lot:", form);
    onOpenChange(false);
  };

  const handleReset = () => {
    setForm({
      nombre: "",
      categoria: "",
      capacidad: "",
      ubicacion: "",
      responsable: "",
      descripcion: "",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-slate-800">
            Crear Lote de Rebaño
          </DialogTitle>
          <DialogDescription className="text-slate-400">
            Agregue un nuevo lote para organizar los animales de su rebaño.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 py-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <Label className="text-slate-500 text-xs font-medium">
                Nombre del Lote
              </Label>
              <Input
                placeholder="Ej. Lote A — Vacas en Ordeño"
                value={form.nombre}
                onChange={(e) => handleChange("nombre", e.target.value)}
                className="bg-slate-50/50 border-slate-200 focus-visible:border-emerald-400 focus-visible:ring-emerald-400/30"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="text-slate-500 text-xs font-medium">
                Categoría
              </Label>
              <Select
                value={form.categoria}
                onValueChange={(v) => handleChange("categoria", v)}
              >
                <SelectTrigger className="w-full bg-slate-50/50 border-slate-200 focus:ring-emerald-400/30">
                  <SelectValue placeholder="Seleccione..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="vaca">Vacas</SelectItem>
                  <SelectItem value="novilla">Novillas</SelectItem>
                  <SelectItem value="toro">Toros</SelectItem>
                  <SelectItem value="becerro-becerra">Becerros / Becerras</SelectItem>
                  <SelectItem value="maute-mauta">Mautes / Mautas</SelectItem>
                  <SelectItem value="mixto">Mixto</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="text-slate-500 text-xs font-medium">
                Capacidad
              </Label>
              <Input
                type="number"
                placeholder="Ej. 25"
                value={form.capacidad}
                onChange={(e) => handleChange("capacidad", e.target.value)}
                className="bg-slate-50/50 border-slate-200 focus-visible:border-emerald-400 focus-visible:ring-emerald-400/30"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="text-slate-500 text-xs font-medium">
                Ubicación / Potrero
              </Label>
              <Input
                placeholder="Ej. Potrero Norte"
                value={form.ubicacion}
                onChange={(e) => handleChange("ubicacion", e.target.value)}
                className="bg-slate-50/50 border-slate-200 focus-visible:border-emerald-400 focus-visible:ring-emerald-400/30"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="text-slate-500 text-xs font-medium">
                Responsable
              </Label>
              <Input
                placeholder="Nombre del responsable"
                value={form.responsable}
                onChange={(e) => handleChange("responsable", e.target.value)}
                className="bg-slate-50/50 border-slate-200 focus-visible:border-emerald-400 focus-visible:ring-emerald-400/30"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-slate-500 text-xs font-medium">
              Descripción
            </Label>
            <Textarea
              placeholder="Describa el propósito o características del lote..."
              value={form.descripcion}
              onChange={(e) => handleChange("descripcion", e.target.value)}
              className="bg-slate-50/50 border-slate-200 focus-visible:border-emerald-400 focus-visible:ring-emerald-400/30 min-h-[70px]"
            />
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                handleReset();
                onOpenChange(false);
              }}
              className="rounded-lg border-slate-200 text-slate-600 hover:bg-slate-50"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              className="rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm"
            >
              Crear Lote
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}