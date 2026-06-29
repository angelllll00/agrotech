---
Task ID: 1
Agent: Main Agent
Task: Add Felino/Canino species, rewrite DonutCharts, LivestockTable, and ReportCenter

Work Log:
- Updated /src/data/species.ts: Added Felino (Gato, Gata, Gatito, Gatita) and Canino (Perro, Perra, Cachorro, Cachorra) with color palettes
- Created /src/data/mockData.ts: Shared mock data with 45 Bovinos + 8 Felinos + 7 Caninos (60 total), plus 32 Movimientos including all species
- Rewrote DonutCharts.tsx: Species overview donut + per-species category breakdowns for Inventario, Reproductiva, and Productiva
- Rewrote LivestockTable.tsx: Species tabs (Todos/Bovino/Felino/Canino) with colored indicators, category sub-tabs filtered by species, shared data from mockData.ts
- Rewrote ReportCenter.tsx: Cards show preview summaries, clicking opens a Dialog with full detailed view (tables, progress bars, movements list), print button per report and general
- Updated AnimalDetailSheet.tsx: Added badge colors for Gato, Gata, Gatito, Gatita, Perro, Perra, Cachorro, Cachorra
- Fixed package.json build script (removed stale standalone cp commands)
- Build passes with 0 errors

Stage Summary:
- 3 species (Bovino, Felino, Canino) with 15 categories total
- 60 mock animals, 32 mock movements
- DonutCharts shows species-level overview + per-species category breakdowns
- LivestockTable has species tabs + category sub-tabs
- ReportCenter cards are clickable previews that expand to full detail dialogs
- All components use shared data from /src/data/mockData.ts