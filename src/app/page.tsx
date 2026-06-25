import { Header } from "@/components/dashboard/Header";
import { KpiCards } from "@/components/dashboard/KpiCards";
import { DonutCharts } from "@/components/dashboard/DonutCharts";
import { AddAnimalForm } from "@/components/dashboard/AddAnimalForm";

export default function Home() {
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
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-sm text-slate-500">
              <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold">
                AL
              </div>
              <span>Angel Lezama</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Dashboard content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
        <Header />
        <KpiCards />
        <DonutCharts />
        <AddAnimalForm />
      </div>
    </main>
  );
}