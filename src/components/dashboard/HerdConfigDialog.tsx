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

interface HerdConfigDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function HerdConfigDialog({ open, onOpenChange }: HerdConfigDialogProps) {
  const [form, setForm] = useState({
    nombreFinca: "",
    propietario: "",
    ubicacion: "",
    telefono: "",
    tipoGanado: "",
    capacidadMaxima: "",
    observaciones: "",
  });

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ready for Supabase integration
    console.log("Herd config:", form);
    onOpenChange(false);
  };

  const handleReset = () => {
    setForm({
      nombreFinca: "",
      propietario: "",
      ubicacion: "",
      telefono: "",
      tipoGanado: "",
      capacidadMaxima: "",
      observaciones: "",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-slate-800">
            Configurar Rebaño
          </DialogTitle>
          <DialogDescription className="text-slate-400">
            Defina los datos generales de su finca y configuración del rebaño.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 py-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <Label className="text-slate-500 text-xs font-medium">
                Nombre de la Finca
              </Label>
              <Input
                placeholder="Ej. Hacienda El Progreso"
                value={form.nombreFinca}
                onChange={(e) => handleChange("nombreFinca", e.target.value)}
                className="bg-slate-50/50 border-slate-200 focus-visible:border-emerald-400 focus-visible:ring-emerald-400/30"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="text-slate-500 text-xs font-medium">
                Propietario
              </Label>
              <Input
                placeholder="Nombre del propietario"
                value={form.propietario}
                onChange={(e) => handleChange("propietario", e.target.value)}
                className="bg-slate-50/50 border-slate-200 focus-visible:border-emerald-400 focus-visible:ring-emerald-400/30"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="text-slate-500 text-xs font-medium">
                Ubicación
              </Label>
              <Input
                placeholder="Municipio, Estado"
                value={form.ubicacion}
                onChange={(e) => handleChange("ubicacion", e.target.value)}
                className="bg-slate-50/50 border-slate-200 focus-visible:border-emerald-400 focus-visible:ring-emerald-400/30"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="text-slate-500 text-xs font-medium">
                Teléfono
              </Label>
              <Input
                placeholder="+58 000-000-0000"
                value={form.telefono}
                onChange={(e) => handleChange("telefono", e.target.value)}
                className="bg-slate-50/50 border-slate-200 focus-visible:border-emerald-400 focus-visible:ring-emerald-400/30"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="text-slate-500 text-xs font-medium">
                Tipo de Ganado
              </Label>
              <Select
                value={form.tipoGanado}
                onValueChange={(v) => handleChange("tipoGanado", v)}
              >
                <SelectTrigger className="w-full bg-slate-50/50 border-slate-200 focus:ring-emerald-400/30">
                  <SelectValue placeholder="Seleccione..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="doble-proposito">Doble Propósito</SelectItem>
                  <SelectItem value="lechero">Lechero</SelectItem>
                  <SelectItem value="carne">Carne</SelectItem>
                  <SelectItem value="mixto">Mixto</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="text-slate-500 text-xs font-medium">
                Capacidad Máxima
              </Label>
              <Input
                type="number"
                placeholder="Ej. 100"
                value={form.capacidadMaxima}
                onChange={(e) => handleChange("capacidadMaxima", e.target.value)}
                className="bg-slate-50/50 border-slate-200 focus-visible:border-emerald-400 focus-visible:ring-emerald-400/30"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className="text-slate-500 text-xs font-medium">
              Observaciones
            </Label>
            <Textarea
              placeholder="Notas adicionales sobre la finca..."
              value={form.observaciones}
              onChange={(e) => handleChange("observaciones", e.target.value)}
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
              Guardar Configuración
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}