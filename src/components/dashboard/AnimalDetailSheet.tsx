"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { RemoveAnimalDialog } from "./RemoveAnimalDialog";

export interface Animal {
  id: string;
  codigo: string;
  especie: string;
  categoria: string;
  estatus: string;
  lote: string;
  fechaEntrada: string;
  causaEntrada: string;
  tecnico: string;
  estatusReproductivo: string;
  estatusProductivo: string;
  proximaRevision: string;
  peso: string;
  raza: string;
  comentario: string;
}

interface AnimalDetailSheetProps {
  animal: Animal | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onRemove?: (id: string, data: { causa: string; fecha: string; comentario: string }) => void;
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">
        {label}
      </span>
      <span className="text-sm text-slate-700 font-medium">{value || "—"}</span>
    </div>
  );
}

const categoriaColor: Record<string, string> = {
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

const reproductivoColor: Record<string, string> = {
  "Vacía": "bg-red-50 text-red-600 border-red-200",
  "Preñada": "bg-emerald-50 text-emerald-600 border-emerald-200",
  "En espera": "bg-amber-50 text-amber-600 border-amber-200",
  "N/A": "bg-slate-50 text-slate-400 border-slate-200",
};

const productivoColor: Record<string, string> = {
  "Ordeño": "bg-emerald-50 text-emerald-600 border-emerald-200",
  "Seca": "bg-slate-100 text-slate-500 border-slate-200",
  "Criando": "bg-sky-50 text-sky-600 border-sky-200",
  "N/A": "bg-slate-50 text-slate-400 border-slate-200",
};

export function AnimalDetailSheet({
  animal,
  open,
  onOpenChange,
  onRemove,
}: AnimalDetailSheetProps) {
  const [removeOpen, setRemoveOpen] = useState(false);

  if (!animal) return null;

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent
          side="right"
          className="sm:max-w-md w-full overflow-y-auto p-0"
        >
          {/* Header */}
          <div className="bg-emerald-500 px-6 pt-8 pb-6">
            <SheetHeader>
              <SheetTitle className="text-white text-xl">
                {animal.codigo}
              </SheetTitle>
              <SheetDescription className="text-emerald-100 text-sm">
                Detalle completo del semoviente
              </SheetDescription>
            </SheetHeader>
            <div className="flex gap-2 mt-4">
              <Badge className={`${categoriaColor[animal.categoria] || "bg-slate-100 text-slate-600"} border-0 text-xs font-semibold`}>
                {animal.categoria}
              </Badge>
              <Badge
                variant="outline"
                className={animal.estatus === "Activo"
                  ? "bg-emerald-100/80 text-emerald-700 border-emerald-300 text-xs"
                  : "bg-slate-100 text-slate-500 border-slate-300 text-xs"
                }
              >
                {animal.estatus}
              </Badge>
            </div>
          </div>

          {/* Body */}
          <div className="p-6 flex flex-col gap-5">
            {/* General */}
            <div>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                Datos Generales
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <InfoRow label="Código" value={animal.codigo} />
                <InfoRow label="Especie" value={animal.especie} />
                <InfoRow label="Lote" value={animal.lote} />
                <InfoRow label="Raza" value={animal.raza} />
                <InfoRow label="Peso (kg)" value={animal.peso} />
                <InfoRow label="Fecha de Entrada" value={animal.fechaEntrada} />
                <InfoRow label="Causa de Entrada" value={animal.causaEntrada} />
                <InfoRow label="Técnico" value={animal.tecnico} />
                <InfoRow label="Próxima Revisión" value={animal.proximaRevision} />
              </div>
            </div>

            <Separator />

            {/* Reproductivo */}
            <div>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                Estado Reproductivo
              </h4>
              <Badge
                variant="outline"
                className={`${reproductivoColor[animal.estatusReproductivo] || reproductivoColor["N/A"]} text-sm px-3 py-1`}
              >
                {animal.estatusReproductivo}
              </Badge>
            </div>

            <Separator />

            {/* Productivo */}
            <div>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                Estado Productivo
              </h4>
              <Badge
                variant="outline"
                className={`${productivoColor[animal.estatusProductivo] || productivoColor["N/A"]} text-sm px-3 py-1`}
              >
                {animal.estatusProductivo}
              </Badge>
            </div>

            {animal.comentario && (
              <>
                <Separator />
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                    Comentario
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 rounded-lg p-3">
                    {animal.comentario}
                  </p>
                </div>
              </>
            )}

            {/* Dar de Baja button */}
            <Separator />
            <Button
              variant="outline"
              className="w-full rounded-lg border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 hover:border-red-300 transition-colors gap-2"
              onClick={() => setRemoveOpen(true)}
            >
              Dar de Baja
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      <RemoveAnimalDialog
        animal={animal}
        open={removeOpen}
        onOpenChange={setRemoveOpen}
        onConfirm={(data) => {
          onRemove?.(animal.id, data);
        }}
      />
    </>
  );
}