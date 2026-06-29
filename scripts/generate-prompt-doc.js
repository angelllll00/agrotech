const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, PageNumber, AlignmentType, HeadingLevel, WidthType,
  BorderStyle, ShadingType, SectionType, TableLayoutType,
} = require("docx");
const fs = require("fs");

// ── Palette: DM-1 Deep Cyan (tech) ──
const P = {
  bg: "162235", titleColor: "FFFFFF", subtitleColor: "B0B8C0",
  metaColor: "90989F", footerColor: "687078", accent: "1B6B7A",
  body: "1A1F2E", secondary: "5A6677",
};
const t = { headerBg: "1B6B7A", headerText: "FFFFFF", innerLine: "C8DDE2", surface: "EDF3F5" };
const c = (hex) => hex.replace("#", "");
const NB = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const noBorders = { top: NB, bottom: NB, left: NB, right: NB };
const allNoBorders = { top: NB, bottom: NB, left: NB, right: NB, insideHorizontal: NB, insideVertical: NB };

// ── Utility functions ──
function calcTitleLayout(title, maxWidthTwips, preferredPt = 40, minPt = 24) {
  const charWidth = (pt) => pt * 20;
  const charsPerLine = (pt) => Math.floor(maxWidthTwips / charWidth(pt));
  let titlePt = preferredPt;
  let lines;
  while (titlePt >= minPt) {
    const cpl = charsPerLine(titlePt);
    if (cpl < 2) { titlePt -= 2; continue; }
    lines = splitTitleLines(title, cpl);
    if (lines.length <= 3) break;
    titlePt -= 2;
  }
  if (!lines || lines.length > 3) {
    lines = splitTitleLines(title, charsPerLine(minPt));
    titlePt = minPt;
  }
  return { titlePt, titleLines: lines };
}

function splitTitleLines(title, charsPerLine) {
  if (title.length <= charsPerLine) return [title];
  const breakAfter = new Set([" ","\t",".","(",",",")",";",":","!","?","-","_"]);
  const lines = [];
  let remaining = title;
  while (remaining.length > charsPerLine) {
    let breakAt = -1;
    for (let i = charsPerLine; i >= Math.floor(charsPerLine * 0.6); i--) {
      if (i < remaining.length && breakAfter.has(remaining[i - 1])) { breakAt = i; break; }
    }
    if (breakAt === -1) {
      const limit = Math.min(remaining.length, Math.ceil(charsPerLine * 1.3));
      for (let i = charsPerLine + 1; i < limit; i++) {
        if (breakAfter.has(remaining[i - 1])) { breakAt = i; break; }
      }
    }
    if (breakAt === -1) breakAt = charsPerLine;
    lines.push(remaining.slice(0, breakAt).trim());
    remaining = remaining.slice(breakAt).trim();
  }
  if (remaining) lines.push(remaining);
  if (lines.length > 1 && lines[lines.length - 1].length <= 2) {
    const last = lines.pop();
    lines[lines.length - 1] += last;
  }
  return lines;
}

function calcCoverSpacing(params) {
  const { titleLineCount = 1, titlePt = 36, hasSubtitle = false, hasEnglishLabel = false, metaLineCount = 0, fixedHeight = 800 } = params;
  const SAFETY = 1200;
  const usableHeight = 16838 - SAFETY;
  const titleHeight = titleLineCount * (titlePt * 23 + 200);
  const subtitleHeight = hasSubtitle ? (12 * 23 + 600) : 0;
  const englishLabelHeight = hasEnglishLabel ? (9 * 23 + 600) : 0;
  const metaHeight = metaLineCount * (10 * 23 + 100);
  const implicitParaHeight = 3 * 300;
  const contentHeight = titleHeight + subtitleHeight + englishLabelHeight + metaHeight + fixedHeight + implicitParaHeight;
  const remainingSpace = Math.max(usableHeight - contentHeight, 400);
  const FOOTER_MIN = 800;
  const rawTop = Math.floor(remainingSpace * 0.45);
  const rawBottom = Math.floor(remainingSpace * 0.45);
  const bottomSpacing = Math.max(rawBottom, FOOTER_MIN);
  const topSpacing = Math.max(rawTop - Math.max(0, FOOTER_MIN - rawBottom), 400);
  return { topSpacing, bottomSpacing };
}

// ── Component builders ──
function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 400, after: 200, line: 312 },
    children: [new TextRun({ text, bold: true, color: c(P.body), font: { ascii: "Calibri", eastAsia: "SimHei" }, size: 32 })],
  });
}
function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 300, after: 160, line: 312 },
    children: [new TextRun({ text, bold: true, color: c(P.accent), font: { ascii: "Calibri", eastAsia: "SimHei" }, size: 28 })],
  });
}
function bd(text) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED, spacing: { after: 120, line: 312 },
    children: [new TextRun({ text, size: 24, color: c(P.body), font: { ascii: "Calibri", eastAsia: "Microsoft YaHei" } })],
  });
}
function bdB(label, text) {
  return new Paragraph({ spacing: { after: 100, line: 312 },
    children: [
      new TextRun({ text: label, bold: true, size: 24, color: c(P.body), font: { ascii: "Calibri" } }),
      new TextRun({ text, size: 24, color: c(P.body), font: { ascii: "Calibri", eastAsia: "Microsoft YaHei" } }),
    ],
  });
}
function cb(code) {
  return new Paragraph({ spacing: { before: 80, after: 80, line: 276 }, indent: { left: 360 },
    shading: { type: ShadingType.CLEAR, fill: "F1F5F9" },
    children: [new TextRun({ text: code, size: 20, color: "334155", font: "Courier New" })],
  });
}
function tbl(headers, rows) {
  const cw = Math.floor(100 / headers.length);
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: { top: { style: BorderStyle.SINGLE, size: 2, color: c(t.innerLine) }, bottom: { style: BorderStyle.SINGLE, size: 2, color: c(t.innerLine) }, insideHorizontal: { style: BorderStyle.SINGLE, size: 1, color: c(t.innerLine) }, insideVertical: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
    rows: [
      new TableRow({ tableHeader: true, cantSplit: true,
        children: headers.map(h => new TableCell({ width: { size: cw, type: WidthType.PERCENTAGE }, shading: { type: ShadingType.CLEAR, fill: c(t.headerBg) }, margins: { top: 60, bottom: 60, left: 120, right: 120 },
          children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, size: 20, color: c(t.headerText), font: { ascii: "Calibri" } })] })] })),
      }),
      ...rows.map((row, i) => new TableRow({ cantSplit: true,
        children: row.map(cell => new TableCell({ width: { size: cw, type: WidthType.PERCENTAGE }, shading: i % 2 === 1 ? { type: ShadingType.CLEAR, fill: c(t.surface) } : undefined, margins: { top: 50, bottom: 50, left: 120, right: 120 },
          children: [new Paragraph({ children: [new TextRun({ text: cell, size: 20, color: c(P.body), font: { ascii: "Calibri", eastAsia: "Microsoft YaHei" } })] })] })),
      })),
    ],
  });
}

// ── Cover R1 ──
function buildCoverR1(config) {
  const padL = 1200, padR = 800;
  const availableWidth = 11906 - padL - padR - 300;
  const { titlePt, titleLines } = calcTitleLayout(config.title, availableWidth, 38, 24);
  const titleSize = titlePt * 2;
  const spacing = calcCoverSpacing({ titleLineCount: titleLines.length, titlePt, hasSubtitle: !!config.subtitle, hasEnglishLabel: true, metaLineCount: (config.metaLines || []).length, fixedHeight: 400 });
  const accentLeft = { style: BorderStyle.SINGLE, size: 8, color: config.accent, space: 12 };
  const children = [];
  children.push(new Paragraph({ spacing: { before: spacing.topSpacing } }));
  if (config.englishLabel) {
    children.push(new Paragraph({ indent: { left: padL, right: padR }, spacing: { after: 500 }, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: config.accent, space: 8 } },
      children: [new TextRun({ text: config.englishLabel.split("").join("  "), size: 18, color: config.accent, font: { ascii: "Calibri" }, characterSpacing: 40 })] }));
  }
  for (let i = 0; i < titleLines.length; i++) {
    children.push(new Paragraph({ indent: { left: padL }, spacing: { after: i < titleLines.length - 1 ? 100 : 300, line: Math.ceil(titlePt * 23), lineRule: "atLeast" },
      children: [new TextRun({ text: titleLines[i], size: titleSize, bold: true, color: config.titleColor, font: { eastAsia: "SimHei", ascii: "Arial" } })] }));
  }
  if (config.subtitle) {
    children.push(new Paragraph({ indent: { left: padL }, spacing: { after: 800 },
      children: [new TextRun({ text: config.subtitle, size: 24, color: config.subtitleColor, font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })] }));
  }
  for (const line of (config.metaLines || [])) {
    children.push(new Paragraph({ indent: { left: padL + 200 }, spacing: { after: 80 }, border: { left: accentLeft },
      children: [new TextRun({ text: line, size: 24, color: config.metaColor, font: { eastAsia: "Microsoft YaHei", ascii: "Arial" } })] }));
  }
  children.push(new Paragraph({ spacing: { before: spacing.bottomSpacing } }));
  children.push(new Paragraph({ indent: { left: padL, right: padR }, border: { top: { style: BorderStyle.SINGLE, size: 2, color: config.accent, space: 8 } }, spacing: { before: 200 },
    children: [
      new TextRun({ text: config.footerLeft || "", size: 16, color: config.footerColor, font: { ascii: "Arial" } }),
      new TextRun({ text: "                                        ", size: 16 }),
      new TextRun({ text: config.footerRight || "", size: 16, color: config.footerColor, font: { ascii: "Arial" } }),
    ] }));
  return [new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, layout: TableLayoutType.FIXED, borders: allNoBorders,
    rows: [new TableRow({ height: { value: 16838, rule: "exact" }, children: [new TableCell({ shading: { type: ShadingType.CLEAR, fill: config.bg }, borders: noBorders, children })] })] })];
}

// ── Content ──
const bodyContent = [
  h1("1. Descripcion General"),
  bd("Crea una aplicacion web llamada AgroTech, un sistema integral de gestion ganadera (Gestion Ganadera) para el seguimiento de inventario de animales, estados reproductivos, productivos, produccion de leche y aumento de peso. La aplicacion esta disenada para funcionar en Cloudflare Pages con backend en Supabase, aunque actualmente funciona con datos mock (estado local)."),
  bd("El sistema organiza toda su interfaz en 5 pestanas principales ubicadas debajo de la barra de navegacion superior: Inicio, Datos, Tecnicos, Ganado y Reportes. Cada pestana agrupa funcionalidades relacionadas, evitando que el usuario tenga que desplazarse verticalmente por una pagina larga."),

  h2("1.1 Estructura de Navegacion"),
  bd("La barra superior es un nav sticky con fondo blanco/80% y backdrop-blur. Contiene un logo cuadrado redondeado de color esmeralda (#10b981) con la letra 'A' blanca y el texto 'AgroTech' en font-semibold slate-800. Debajo del nav, una segunda barra sticky (top-14) contiene las 5 pestanas de navegacion principal. Cada pestana tiene un icono de Lucide React y una etiqueta de texto (el texto se oculta en pantallas pequenas con hidden sm:inline). La pestana activa se distingue con un borde inferior de color esmeralda (#10b981) y texto en emerald-600."),
  tbl(
    ["Pestana", "Icono Lucide", "Contenido"],
    [
      ["Inicio", "Home", "3 botones de accion + formulario de registro de animales"],
      ["Datos", "BarChart3", "3 graficos de dona (Inventario, Reproductivo, Productivo)"],
      ["Tecnicos", "Users", "Tabla CRUD completa de tecnicos"],
      ["Ganado", "ClipboardList", "Inventario tabulado con filtros, busqueda y paginacion"],
      ["Reportes", "FileText", "Centro de reportes con impresion general e individual"],
    ]
  ),

  h1("2. Stack Tecnologico"),
  tbl(
    ["Tecnologia", "Version / Detalle", "Uso"],
    [
      ["Next.js (App Router)", "16", "Framework principal, 'use client' en todos los componentes"],
      ["TypeScript", "Strict", "Tipado en todos los componentes y datos"],
      ["Tailwind CSS", "4 (strict, sin CSS custom)", "Estilos basados en clases de utilidad"],
      ["shadcn/ui", "Dialog, Sheet, Select, Switch, Badge, Table, Button, Input, Label, Textarea, Separator, Chart, Tabs", "Biblioteca de componentes UI"],
      ["Recharts", "PieChart, Pie, Cell, ResponsiveContainer", "Graficos de dona con ChartContainer de shadcn"],
      ["Lucide React", "Multiple iconos", "Iconografia consistente en toda la app"],
      ["Supabase", "Pendiente (mock actual)", "Backend futuro para persistencia"],
      ["Bun", "Runtime", "Servidor de desarrollo en localhost:3000"],
    ]
  ),
  bd("La paleta de colores general es: bg-slate-50 como fondo de la pagina, emerald-500 (#10b981) como acento principal, bg-white con shadow-sm rounded-xl para las tarjetas, y text-slate-800 para los titulos principales. Los patrones de grid responsivos usan grid-cols-1 sm:grid-cols-2 lg:grid-cols-3/4/5."),

  h1("3. Pestana Inicio"),
  bd("La pestana Inicio contiene dos secciones principales: el Header con los 3 botones de accion rapida, y el formulario de registro de animales (AddAnimalForm) que aparece directamente debajo."),

  h2("3.1 Header y Botones de Accion"),
  bd("El Header muestra el titulo 'Panel de Gestion Ganadera' (text-2xl font-bold text-slate-800) con un subtitulo descriptivo (text-sm text-slate-500). Debajo, un grid de 3 columnas (grid-cols-1 sm:grid-cols-3 gap-3) contiene los 3 botones de accion. Cada boton es un componente Button variant='outline' con altura automatica (h-auto py-4 px-4), estructura vertical (flex-col items-center gap-2), borde rounded-xl, y fondo blanco. Al hacer hover, cambia a bg-emerald-50 con border-emerald-200 y text-emerald-700. Cada boton tiene un icono dentro de un cuadrado de 40x40px con fondo emerald-50 e icono emerald-500."),
  tbl(
    ["Boton", "Icono", "Texto", "Subtexto", "Accion"],
    [
      ["Boton 1", "Settings", "Configure su rebano", "Configurar", "Abre HerdConfigDialog"],
      ["Boton 2", "Layers", "Cree los lotes de su rebano", "Agregar", "Abre CreateLotDialog"],
      ["Boton 3", "PlusCircle", "Registre sus animales", "Agregar", "Scroll al formulario (id='animal-form-section')"],
    ]
  ),

  h2("3.2 HerdConfigDialog"),
  bd("Un Dialog de shadcn/ui con max-w-xl, max-h-[90vh] overflow-y-auto. Contiene un formulario con 7 campos: Nombre de la Finca (Input texto), Propietario (Input texto), Ubicacion (Input texto), Telefono (Input texto), Tipo de Ganado (Select con opciones: Doble Proposito, Lechero, Carne, Mixto), Capacidad Maxima (Input numero), y Observaciones (Textarea). Todos los inputs usan bg-slate-50/50 border-slate-200 con focus-visible en emerald. Los primeros 6 campos estan en un grid 2x2 (sm:grid-cols-2). El footer tiene botones Cancelar (variant outline) y 'Guardar Configuracion' (bg-emerald-500). Al enviar, imprime en consola y cierra el dialogo."),

  h2("3.3 CreateLotDialog"),
  bd("Similar a HerdConfigDialog pero con max-w-lg. Campos: Nombre del Lote (Input, span 2 columnas), Categoria (Select: Vacas, Novillas, Toros, Becerros/Becerras, Mautes/Mautas, Mixto), Capacidad (Input numero), Ubicacion/Potrero (Input texto), Responsable (Input texto), y Descripcion (Textarea). Al enviar, imprime en consola y cierra."),

  h2("3.4 AddAnimalForm"),
  bd("Seccion con id='animal-form-section', borde rounded-xl, fondo blanco. Titulo: 'Agregar Animal' con descripcion. Formulario de 11 campos en grid 3x3 (grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5), con el campo Comentario abarcando 2 columnas (md:col-span-2 lg:col-span-2)."),
  tbl(
    ["Campo", "Tipo", "Opciones / Placeholder"],
    [
      ["Codigo", "Input texto", "Ej. V-001"],
      ["Categoria", "Select", "Vaca, Novilla, Toro, Becerra, Becerro, Mauta, Maute"],
      ["Estatus", "Select", "Activo, Inactivo"],
      ["Lote", "Select", "Lote A, Lote B, Lote C, Lote D"],
      ["Fecha de Entrada", "Input date", ""],
      ["Causa de Entrada", "Select", "Ingreso, Nacimiento, Compra"],
      ["Tecnico", "Select", "Carlos Mendez, Maria Garcia, Juan Perez"],
      ["Estatus Reproductivo", "Select", "Vacia, Prenada, En espera"],
      ["Estatus Productivo", "Select", "Seca, Ordeno, Criando"],
      ["Proxima revision", "Input date", ""],
      ["Comentario", "Textarea", "Observaciones adicionales... (2 columnas)"],
    ]
  ),
  bd("El footer del formulario tiene un Switch ('Mantener datos') a la izquierda y los botones Cancelar + Guardar a la derecha, separados por un borde superior (border-t border-slate-100). El Switch usa data-[state=checked]:bg-emerald-500."),

  h1("4. Pestana Datos (Graficos)"),
  bd("La pestana Datos contiene el componente DonutCharts que renderiza 3 graficos de dona usando Recharts con el wrapper ChartContainer de shadcn/ui. Los graficos se muestran en un grid de 3 columnas (grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4). Cada grafico esta dentro de una tarjeta (bg-white rounded-xl border-slate-100 shadow-sm p-5) con titulo, grafico cuadrado (maxWidth 220px, aspectRatio 1/1) y una leyenda personalizada debajo."),
  h2("4.1 Graficos Detallados"),
  tbl(
    ["Grafico", "Datos", "Total", "Etiqueta Centro"],
    [
      ["Inventario Actual", "7 categorias con colores unicos", "45", "Semovientes"],
      ["Situacion Reproductiva", "Vacia (8, rojo), Prenada (7, verde), En espera (5, amarillo)", "20", "Vientres"],
      ["Situacion Productiva", "Seca (5, gris), Ordeno (9, verde), Criando (3, azul)", "17", "Vacas"],
    ]
  ),
  bd("Cada dona tiene un label central (position absolute, pointer-events-none) que muestra el numero total en text-2xl font-bold y la etiqueta en text-xs text-slate-400. Los colores del inventario son: Becerra #34d399, Mauta #6ee7b7, Novilla #a7f3d0, Vaca #059669, Becerro #10b981, Maute #d1fae5, Toro #064e3b."),

  h1("5. Pestana Tecnicos"),
  bd("La pestana Tecnicos contiene el componente TecnicosManager con funcionalidad CRUD completa (crear, leer, actualizar, eliminar) para gestionar el personal tecnico asignado al hato."),
  h2("5.1 Modelo de Datos"),
  cb("interface Tecnico { id: string; nombre: string; especialidad: string; telefono: string; email: string; activo: boolean; }"),
  bd("Datos iniciales: Carlos Mendez (Reproduccion), Maria Garcia (Nutricion), Juan Perez (Sanidad). Especialidades disponibles: Reproduccion, Nutricion, Sanidad, General, Genetica, Manejo. Cada una con un color de badge unico (pink, amber, emerald, sky, purple, teal)."),
  h2("5.2 Funcionalidades"),
  bdB("Busqueda: ", "Input con icono Search, placeholder 'Buscar por nombre, especialidad o email...'. Filtra por nombre, especialidad o email (case-insensitive)."),
  bdB("Filtro inactivos: ", "Checkbox nativo con accent-emerald-500 y label 'Mostrar inactivos'. Por defecto solo muestra activos. Muestra badges de conteo 'X activos' e 'Y inactivos'."),
  bdB("Tabla: ", "6 columnas: Nombre (avatar circular de iniciales en bg-emerald-100 text-emerald-600), Especialidad (Badge coloreado), Telefono, Email, Estatus (punto verde/rojo con Activo/Inactivo), Acciones (Pencil + Trash2)."),
  bdB("Agregar/Editar: ", "Dialog (max-w-md) con: Nombre completo (Input), Especialidad (Select de 6 opciones), Telefono (Input), Email (Input). Al editar, agrega Switch 'Tecnico activo'. Validacion: nombre y especialidad obligatorios (disabled si estan vacios)."),
  bdB("Eliminar: ", "Dialog (max-w-sm) con icono AlertTriangle rojo. Muestra resumen del tecnico en cuadro bg-red-50 border-red-100 con avatar rojo, nombre, especialidad y telefono. Botones Cancelar y Eliminar (bg-red-500)."),

  h1("6. Pestana Ganado (Inventario)"),
  bd("La pestana Ganado contiene el componente LivestockTable que muestra 45 animales en 7 categorias. Usa pestaas por categoria con paginacion de maximo 10 animales por pagina, busqueda y 4 filtros desplegables."),
  h2("6.1 Modelo de Datos"),
  cb("interface Animal { id: string; codigo: string; categoria: string; estatus: string; lote: string; fechaEntrada: string; causaEntrada: string; tecnico: string; estatusReproductivo: string; estatusProductivo: string; proximaRevision: string; peso: string; raza: string; comentario: string; }"),
  cb("type RemovalReason = 'venta' | 'consumo' | 'sacrificio' | 'otro';"),
  h2("6.2 Distribucion de Animales (45 total)"),
  tbl(
    ["Categoria", "Cantidad", "Codigos", "Razas"],
    [
      ["Vaca", "17", "V-001 a V-017", "Holstein, Pardo Suizo, Jersey"],
      ["Novilla", "7", "N-001 a N-007", "Holstein, Pardo Suizo, Jersey"],
      ["Becerra", "6", "BC-001 a BC-006", "Holstein, Pardo Suizo, Jersey"],
      ["Mauta", "5", "MT-001 a MT-005", "Pardo Suizo, Holstein, Jersey"],
      ["Becerro", "4", "BCR-001 a BCR-004", "Holstein, Pardo Suizo, Jersey"],
      ["Maute", "3", "MU-001 a MU-003", "Holstein, Pardo Suizo"],
      ["Toro", "3", "T-001 a T-003", "Holstein, Pardo Suizo"],
    ]
  ),
  h2("6.3 Pestaas por Categoria"),
  bd("Se generan dinamicamente (solo categorias con animales). Cada pestana muestra un punto de color circular (w-2 h-2 rounded-full) y el conteo. Colores: Vaca emerald-500, Novilla teal-500, Toro amber-500, Becerra pink-500, Becerro orange-500, Mauta purple-500, Maute indigo-500. TabsList usa bg-slate-100 con TabsTrigger que al activarse cambia a bg-white shadow-sm text-slate-800."),
  h2("6.4 Tabla de Datos"),
  bd("8 columnas: Codigo (font-semibold tabular-nums, 100px), Lote (hidden md:table-cell), Raza, Peso (hidden sm:table-cell, tabular-nums + 'kg'), Reproductivo (hidden lg:table-cell, badge), Productivo (hidden lg:table-cell, badge), Estatus (punto verde/gris + texto), Ver (boton ojo). Filas clickeables (cursor-pointer hover:bg-emerald-50/40). Al hacer clic se abre AnimalDetailSheet."),
  bd("Badges reproductivos: Vacia (bg-red-50 text-red-600), Prenada (bg-emerald-50 text-emerald-600), En espera (bg-amber-50 text-amber-600), N/A (bg-slate-100 text-slate-400). Productivos: Ordeno (bg-emerald-50 text-emerald-600), Seca (bg-slate-100 text-slate-500), Criando (bg-sky-50 text-sky-600)."),
  h2("6.5 Filtros y Busqueda"),
  bd("Busqueda con Search, placeholder contextual por categoria. Boton 'Filtros' con badge circular emerald mostrando cuenta activa. Al activar, 4 dropdowns en grid 2x2 (lg:grid-cols-4): Lote (dinamico), Estatus (Activo/Inactivo), Reproductivo, Productivo. Filtros activos como chips removibles con X. Enlace 'Limpiar todo'."),
  h2("6.6 Paginacion"),
  bd("Maximo 10 animales por pagina. Muestra 'Mostrando X-Y de Z' a la izquierda. Numeros de pagina en botones 28x28px; activo con bg-emerald-500 text-white. Flechas ChevronLeft/ChevronRight en botones outline 28x28px."),
  h2("6.7 AnimalDetailSheet"),
  bd("Sheet derecho (side='right', sm:max-w-md). Cabecera bg-emerald-500: codigo, badges de categoria y estatus. Cuerpo con 3 secciones separadas por Separator: Datos Generales (grid 2x2 con 8 InfoRows), Estado Reproductivo (badge con color), Estado Productivo (badge con color). Si hay comentario, cuadro bg-slate-50 rounded-lg p-3. Footer: boton rojo 'Dar de Baja' con UserMinus que dispara RemoveAnimalDialog."),
  h2("6.8 RemoveAnimalDialog"),
  bd("Dialog (max-w-md), titulo rojo con AlertTriangle. Select de motivo: Venta, Consumo, Sacrificio, Otro (con emoji). Si 'Otro', aparece Input obligatorio 'Especifique el motivo'. Resumen del animal en cuadro bg-red-50 border-red-100. Botones Cancelar y 'Confirmar Baja' (bg-red-500, disabled si no es valido). Al confirmar, elimina del array y registra en log de bajas con fecha."),

  h1("7. Pestana Reportes"),
  bd("La pestana Reportes contiene el componente ReportCenter con 6 reportes predefinidos. Vista principal: grilla de tarjetas (grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4). Cada tarjeta con icono coloreado, titulo y descripcion. Al hacer clic, vista detallada con navegacion."),
  h2("7.1 Reportes Disponibles"),
  tbl(
    ["Reporte", "Icono", "Color", "Descripcion"],
    [
      ["Inventario por Categoria", "PieChart", "emerald", "Tarjetas de porcentaje por tipo + tabla con pesos"],
      ["Animales por Lote", "Users", "sky", "Cantidad y peso prom/min/max por lote"],
      ["Situacion Reproductiva", "TrendingUp", "pink", "Tarjetas estadisticas de vientres + tabla de codigos"],
      ["Situacion Productiva", "BarChart3", "amber", "Tarjetas de vacas + tabla con codigos y pesos"],
      ["Analisis de Peso", "Weight", "purple", "Tabla con peso prom, min, max y rango por categoria"],
      ["Distribucion por Raza", "FileText", "teal", "Tarjetas con barras de progreso + tabla de porcentajes"],
    ]
  ),
  h2("7.2 Vista Detallada y Navegacion"),
  bd("Barra superior: boton ArrowLeft, icono+titulo del reporte, badge 'N registros', boton 'Imprimir'. Contenido renderizado por componente especifico. Barra inferior con 'Anterior', puntos indicadores (w-2 h-2 rounded-full, activo en emerald-500), y 'Siguiente'. Navegacion sin volver a la grilla."),
  h2("7.3 Impresion"),
  bdB("Imprimir General: ", "Genera ventana nueva con HTML formateado con los 6 reportes completos, cada uno con page-break-after:always. Encabezado: 'Reporte General del Hato', linea decorativa esmeralda, fecha. Cada reporte con su titulo, descripcion y tablas con CSS de impresion profesional. Pie de pagina con fecha."),
  bdB("Imprimir Individual: ", "Cada tarjeta tiene boton Printer (opacity-0 group-hover:opacity-100) que abre impresion de ese solo reporte. La vista detallada tambien tiene boton 'Imprimir'. Ambos usan printSingleReport() que genera HTML en ventana nueva y lanza window.print()."),

  h1("8. Estructura de Archivos"),
  tbl(
    ["Ruta", "Descripcion"],
    [
      ["src/app/layout.tsx", "Layout raiz con lang='es', metadata AgroTech, fuentes Geist, Toaster"],
      ["src/app/page.tsx", "Componente principal con nav sticky + 5 Tabs (Inicio, Datos, Tecnicos, Ganado, Reportes)"],
      ["src/app/globals.css", "Estilos globales de Tailwind CSS 4"],
      ["src/data/mockAnimals.ts", "Interface Animal, 45 animales mock, tipo RemovalReason, RemovedAnimal"],
      ["src/components/dashboard/Header.tsx", "Titulo + 3 botones de accion + HerdConfigDialog + CreateLotDialog"],
      ["src/components/dashboard/DonutCharts.tsx", "3 graficos de dona con Recharts (Inventario, Reproductivo, Productivo)"],
      ["src/components/dashboard/TecnicosManager.tsx", "CRUD completo de tecnicos (tabla, dialogos add/edit/delete)"],
      ["src/components/dashboard/LivestockTable.tsx", "Inventario con pestaas por categoria, 4 filtros, busqueda, paginacion 10/pag"],
      ["src/components/dashboard/AnimalDetailSheet.tsx", "Sheet lateral con detalle completo del animal + boton Dar de Baja"],
      ["src/components/dashboard/RemoveAnimalDialog.tsx", "Dialog de baja con motivo (venta/consumo/sacrificio/otro)"],
      ["src/components/dashboard/AddAnimalForm.tsx", "Formulario de 11 campos para registrar animal nuevo"],
      ["src/components/dashboard/HerdConfigDialog.tsx", "Dialog de configuracion del rebano (7 campos)"],
      ["src/components/dashboard/CreateLotDialog.tsx", "Dialog de creacion de lotes (6 campos)"],
      ["src/components/dashboard/ReportCenter.tsx", "6 reportes con impresion general e individual"],
    ]
  ),

  h1("9. Convenciones de Estilo y Diseno"),
  bd("Todas las tarjetas: bg-white rounded-xl border-slate-100 shadow-sm hover:shadow-md transition-shadow. Titulos de seccion: text-base font-semibold text-slate-800. Subtitulos: text-sm text-slate-400. Badges de conteo: variant='secondary' text-xs tabular-nums. Inputs: bg-slate-50/50 border-slate-200 focus-visible:border-emerald-400 focus-visible:ring-emerald-400/30. Botones primarios: bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm rounded-lg. Botones de accion en tablas: p-1.5 rounded-lg hover:bg-emerald-100 text-slate-400 hover:text-emerald-600."),
  bd("Dialogos destructivos: titulo text-red-600 con AlertTriangle, cuadro bg-red-50 border-red-100, boton bg-red-500 hover:bg-red-600. Dialogos de info: icono Stethoscope emerald-500, boton bg-emerald-500. La app es completamente responsiva: textos ocultos en movil (hidden sm:inline), columnas progresivas en tablas (hidden sm/md/lg:table-cell), grids adaptativos de 1 a 5 columnas."),

  h1("10. Datos Mock"),
  bd("El archivo src/data/mockAnimals.ts exporta INITIAL_ANIMALS (45 objetos Animal), interface Animal con 14 campos, tipo RemovalReason, y interface RemovedAnimal. Los 4 lotes: Lote A (vacas en ordeno), Lote B (vacas y novillas), Lote C (becerras, becerros, novillas), Lote D (toros, mautes, mautas). Los 3 tecnicos: Carlos Mendez, Maria Garcia, Juan Perez. Las 3 razas: Holstein (mayoria), Pardo Suizo, Jersey. Pesos de 30kg (Becerro mas ligero) a 720kg (Toro mas pesado). Estados coherentes: becerros/mautes con N/A en reproductivo y productivo."),
];

// ── Build document ──
const doc = new Document({
  styles: {
    default: {
      document: {
        run: { font: { ascii: "Calibri", eastAsia: "Microsoft YaHei" }, size: 24, color: c(P.body) },
        paragraph: { spacing: { line: 312 } },
      },
      heading1: { run: { font: { ascii: "Calibri", eastAsia: "SimHei" }, size: 32, bold: true, color: c(P.body) }, paragraph: { spacing: { before: 400, after: 200, line: 312 } } },
      heading2: { run: { font: { ascii: "Calibri", eastAsia: "SimHei" }, size: 28, bold: true, color: c(P.accent) }, paragraph: { spacing: { before: 300, after: 160, line: 312 } } },
    },
  },
  sections: [
    {
      properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 0, bottom: 0, left: 0, right: 0 } } },
      children: buildCoverR1({
        title: "Prompt: AgroTech - Gestion Ganadera",
        englishLabel: "SPECIFICATION PROMPT",
        subtitle: "Documento completo para replicar el dashboard de gestion ganadera",
        metaLines: ["Next.js 16 | TypeScript | Tailwind CSS 4 | shadcn/ui", "5 pestanas: Inicio, Datos, Tecnicos, Ganado, Reportes"],
        footerLeft: "AgroTech",
        footerRight: "Junio 2026",
        bg: P.bg, accent: P.accent, titleColor: P.titleColor, subtitleColor: P.subtitleColor, metaColor: P.metaColor, footerColor: P.footerColor,
      }),
    },
    {
      properties: {
        type: SectionType.NEXT_PAGE,
        page: { size: { width: 11906, height: 16838 }, margin: { top: 1440, bottom: 1440, left: 1701, right: 1417 } },
      },
      headers: { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "AgroTech - Especificacion de Prompt", size: 18, color: c(P.secondary), font: { ascii: "Calibri" } })] })] }) },
      footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ children: [PageNumber.CURRENT], size: 18, color: c(P.secondary) })] })] }) },
      children: bodyContent,
    },
  ],
});

const OUTPUT = "/home/z/my-project/download/Prompt_AgroTech_Gestion_Ganadera.docx";
Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync(OUTPUT, buf);
  console.log("OK:", OUTPUT);
});