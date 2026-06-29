"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import type { Animal } from "./AnimalDetailSheet";

interface RemoveAnimalDialogProps {
  animal: Animal | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm?: (data: { causa: string; fecha: string; comentario: string }) => void;
}

export function RemoveAnimalDialog({ animal, open, onOpenChange, onConfirm }: RemoveAnimalDialogProps) {
  const [causa, setCausa] = useState<string>("");
  const [fecha, setFecha] = useState<string>(new Date().toISOString().split("T")[0]);
  const [comentario, setComentario] = useState<string>("");
  const [customReason, setCustomReason] = useState<string>("");

  const handleConfirm = () => {
    const finalCausa = causa === "Otro" ? customReason : causa;
    onConfirm?.({ causa: finalCausa, fecha, comentario });
    setCausa("");
    setFecha(new Date().toISOString().split("T")[0]);
    setComentario("");
    setCustomReason("");
    onOpenChange(false);
  };

  const handleOpenChange = (v: boolean) => {
    if (!v) {
      setCausa("");
      setFecha(new Date().toISOString().split("T")[0]);
      setComentario("");
      setCustomReason("");
    }
    onOpenChange(v);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-red-600">Dar de Baja Animal</DialogTitle>
          <DialogDescription>
            Registre la baja de <strong>{animal?.codigo}</strong> ({animal?.categoria})
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4 py-2">
          {/* Causa */}
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs text-slate-500">Causa de baja</Label>
            <Select value={causa} onValueChange={setCausa}>
              <SelectTrigger className="bg-slate-50/50 border-slate-200">
                <SelectValue placeholder="Seleccione la causa..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Venta">Venta</SelectItem>
                <SelectItem value="Consumo">Consumo</SelectItem>
                <SelectItem value="Sacrificio">Sacrificio</SelectItem>
                <SelectItem value="Otro">Otro</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Custom reason (conditional) */}
          {causa === "Otro" && (
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs text-slate-500">Especifique la causa</Label>
              <Input
                value={customReason}
                onChange={(e) => setCustomReason(e.target.value)}
                placeholder="Describa la causa..."
                className="bg-slate-50/50 border-slate-200"
              />
            </div>
          )}

          {/* Fecha */}
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs text-slate-500">Fecha de baja</Label>
            <Input
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              className="bg-slate-50/50 border-slate-200"
            />
          </div>

          {/* Comentario */}
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs text-slate-500">Comentarios</Label>
            <Textarea
              value={comentario}
              onChange={(e) => setComentario(e.target.value)}
              placeholder="Observaciones adicionales..."
              className="bg-slate-50/50 border-slate-200 min-h-[80px]"
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => handleOpenChange(false)}
            className="rounded-lg border-slate-200"
          >
            Cancelar
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={!causa || (causa === "Otro" && !customReason.trim())}
            className="rounded-lg bg-red-500 hover:bg-red-600 text-white"
          >
            Confirmar Baja
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}