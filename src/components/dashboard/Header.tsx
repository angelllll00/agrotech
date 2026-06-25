"use client";

import { useState } from "react";
import { Settings, Layers, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HerdConfigDialog } from "./HerdConfigDialog";
import { CreateLotDialog } from "./CreateLotDialog";

interface HeaderProps {
  onScrollToForm?: () => void;
}

export function Header({ onScrollToForm }: HeaderProps) {
  const [configOpen, setConfigOpen] = useState(false);
  const [lotOpen, setLotOpen] = useState(false);

  return (
    <>
      <header className="flex flex-col gap-5">
        {/* Welcome */}
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Bienvenido</h1>
          <p className="text-sm text-slate-500 mt-1">
            Angel Lezama — Panel de Gestión Ganadera
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => setConfigOpen(true)}
            className="h-auto py-4 px-4 flex flex-col items-center gap-2 rounded-xl border-slate-200 bg-white hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-700 transition-colors w-full"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-emerald-50 text-emerald-500">
              <Settings className="w-5 h-5" />
            </div>
            <div className="text-center">
              <span className="text-sm font-semibold text-slate-700">
                Configure su rebaño
              </span>
              <p className="text-xs text-slate-400 mt-0.5">Configurar</p>
            </div>
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => setLotOpen(true)}
            className="h-auto py-4 px-4 flex flex-col items-center gap-2 rounded-xl border-slate-200 bg-white hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-700 transition-colors w-full"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-emerald-50 text-emerald-500">
              <Layers className="w-5 h-5" />
            </div>
            <div className="text-center">
              <span className="text-sm font-semibold text-slate-700">
                Cree los lotes de su rebaño
              </span>
              <p className="text-xs text-slate-400 mt-0.5">Agregar</p>
            </div>
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => onScrollToForm?.()}
            className="h-auto py-4 px-4 flex flex-col items-center gap-2 rounded-xl border-slate-200 bg-white hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-700 transition-colors w-full"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-emerald-50 text-emerald-500">
              <PlusCircle className="w-5 h-5" />
            </div>
            <div className="text-center">
              <span className="text-sm font-semibold text-slate-700">
                Registre sus animales
              </span>
              <p className="text-xs text-slate-400 mt-0.5">Agregar</p>
            </div>
          </Button>
        </div>
      </header>

      {/* Dialogs */}
      <HerdConfigDialog open={configOpen} onOpenChange={setConfigOpen} />
      <CreateLotDialog open={lotOpen} onOpenChange={setLotOpen} />
    </>
  );
}