"use client";

import { useState, useRef, useCallback } from "react";
import { Home as HomeIcon, BarChart3, Users, ClipboardList, FileText } from "lucide-react";
import { Header } from "@/components/dashboard/Header";
import { DonutCharts } from "@/components/dashboard/DonutCharts";
import { LivestockTable } from "@/components/dashboard/LivestockTable";
import { AddAnimalForm } from "@/components/dashboard/AddAnimalForm";
import { TecnicosManager } from "@/components/dashboard/TecnicosManager";
import { ReportCenter } from "@/components/dashboard/ReportCenter";

const TABS = [
  { key: "inicio", label: "Inicio", icon: HomeIcon },
  { key: "datos", label: "Datos", icon: BarChart3 },
  { key: "tecnicos", label: "Técnicos", icon: Users },
  { key: "ganado", label: "Ganado", icon: ClipboardList },
  { key: "reportes", label: "Reportes", icon: FileText },
] as const;

type TabKey = (typeof TABS)[number]["key"];

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabKey>("inicio");
  const formRef = useRef<HTMLDivElement>(null);

  const scrollToForm = useCallback(() => {
    setActiveTab("inicio");
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  }, []);

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Top nav bar */}
      <nav className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="text-base font-semibold text-slate-800 tracking-tight">
              AgroTech
            </span>
          </div>
        </div>
      </nav>

      {/* Tab bar */}
      <div className="sticky top-14 z-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto no-scrollbar">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                    isActive
                      ? "border-emerald-500 text-emerald-600"
                      : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tab content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "inicio" && (
          <div className="flex flex-col gap-8">
            <Header onScrollToForm={scrollToForm} />
            <div ref={formRef}>
              <AddAnimalForm />
            </div>
          </div>
        )}

        {activeTab === "datos" && <DonutCharts />}

        {activeTab === "tecnicos" && <TecnicosManager />}

        {activeTab === "ganado" && <LivestockTable />}

        {activeTab === "reportes" && <ReportCenter />}
      </div>
    </main>
  );
}