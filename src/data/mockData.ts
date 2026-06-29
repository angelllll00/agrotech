import type { Animal } from "@/components/dashboard/AnimalDetailSheet";

/* ------------------------------------------------------------------ */
/*  Bovinos (45)                                                       */
/* ------------------------------------------------------------------ */

const BOVINOS: Animal[] = [
  // --- Vacas (17) ---
  { id: "1", codigo: "V-001", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote A", fechaEntrada: "2024-03-12", causaEntrada: "Compra", tecnico: "Carlos Méndez", estatusReproductivo: "Preñada", estatusProductivo: "Ordeño", proximaRevision: "2026-07-15", peso: "485", raza: "Holstein", comentario: "Alta productora, tercer parto." },
  { id: "2", codigo: "V-002", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote A", fechaEntrada: "2024-01-20", causaEntrada: "Ingreso", tecnico: "María García", estatusReproductivo: "Preñada", estatusProductivo: "Ordeño", proximaRevision: "2026-07-20", peso: "502", raza: "Holstein", comentario: "" },
  { id: "3", codigo: "V-003", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote A", fechaEntrada: "2023-11-05", causaEntrada: "Compra", tecnico: "Carlos Méndez", estatusReproductivo: "Vacía", estatusProductivo: "Ordeño", proximaRevision: "2026-07-10", peso: "470", raza: "Pardo Suizo", comentario: "En servicio reproductivo." },
  { id: "4", codigo: "V-004", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote A", fechaEntrada: "2023-08-14", causaEntrada: "Nacimiento", tecnico: "Juan Pérez", estatusReproductivo: "Preñada", estatusProductivo: "Ordeño", proximaRevision: "2026-07-25", peso: "495", raza: "Holstein", comentario: "" },
  { id: "5", codigo: "V-005", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote A", fechaEntrada: "2023-06-01", causaEntrada: "Compra", tecnico: "María García", estatusReproductivo: "Vacía", estatusProductivo: "Seca", proximaRevision: "2026-08-01", peso: "460", raza: "Jersey", comentario: "Periodo seco iniciado." },
  { id: "6", codigo: "V-006", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote B", fechaEntrada: "2023-04-22", causaEntrada: "Ingreso", tecnico: "Carlos Méndez", estatusReproductivo: "En espera", estatusProductivo: "Ordeño", proximaRevision: "2026-07-18", peso: "478", raza: "Holstein", comentario: "" },
  { id: "7", codigo: "V-007", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote B", fechaEntrada: "2023-02-10", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "Preñada", estatusProductivo: "Criando", proximaRevision: "2026-08-05", peso: "455", raza: "Pardo Suizo", comentario: "Con cría al pie." },
  { id: "8", codigo: "V-008", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote B", fechaEntrada: "2022-12-18", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "Vacía", estatusProductivo: "Ordeño", proximaRevision: "2026-07-22", peso: "490", raza: "Holstein", comentario: "" },
  { id: "9", codigo: "V-009", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote B", fechaEntrada: "2022-09-30", causaEntrada: "Ingreso", tecnico: "Carlos Méndez", estatusReproductivo: "Preñada", estatusProductivo: "Ordeño", proximaRevision: "2026-07-28", peso: "510", raza: "Holstein", comentario: "Excelente producción." },
  { id: "10", codigo: "V-010", especie: "Bovino", categoria: "Vaca", estatus: "Inactivo", lote: "Lote C", fechaEntrada: "2022-07-15", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "Vacía", estatusProductivo: "Seca", proximaRevision: "2026-08-10", peso: "430", raza: "Jersey", comentario: "En observación veterinaria." },
  { id: "11", codigo: "V-011", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote B", fechaEntrada: "2022-05-20", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "En espera", estatusProductivo: "Ordeño", proximaRevision: "2026-07-15", peso: "475", raza: "Holstein", comentario: "" },
  { id: "12", codigo: "V-012", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote A", fechaEntrada: "2022-03-01", causaEntrada: "Compra", tecnico: "Carlos Méndez", estatusReproductivo: "Preñada", estatusProductivo: "Ordeño", proximaRevision: "2026-07-20", peso: "500", raza: "Pardo Suizo", comentario: "" },
  { id: "13", codigo: "V-013", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote C", fechaEntrada: "2021-12-10", causaEntrada: "Ingreso", tecnico: "Juan Pérez", estatusReproductivo: "Vacía", estatusProductivo: "Criando", proximaRevision: "2026-08-15", peso: "465", raza: "Holstein", comentario: "Cría de 3 meses." },
  { id: "14", codigo: "V-014", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote C", fechaEntrada: "2021-09-25", causaEntrada: "Compra", tecnico: "María García", estatusReproductivo: "Preñada", estatusProductivo: "Ordeño", proximaRevision: "2026-07-12", peso: "488", raza: "Holstein", comentario: "" },
  { id: "15", codigo: "V-015", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote B", fechaEntrada: "2021-06-14", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "Vacía", estatusProductivo: "Seca", proximaRevision: "2026-08-20", peso: "445", raza: "Jersey", comentario: "Preparación para servicio." },
  { id: "16", codigo: "V-016", especie: "Bovino", categoria: "Vaca", estatus: "Inactivo", lote: "Lote C", fechaEntrada: "2021-01-08", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "Vacía", estatusProductivo: "Seca", proximaRevision: "—", peso: "420", raza: "Pardo Suizo", comentario: "Baja temporal por lesión." },
  { id: "17", codigo: "V-017", especie: "Bovino", categoria: "Vaca", estatus: "Activo", lote: "Lote A", fechaEntrada: "2020-11-20", causaEntrada: "Ingreso", tecnico: "María García", estatusReproductivo: "Preñada", estatusProductivo: "Ordeño", proximaRevision: "2026-07-30", peso: "515", raza: "Holstein", comentario: "Matriarca del hato." },

  // --- Novillas (7) ---
  { id: "18", codigo: "N-001", especie: "Bovino", categoria: "Novilla", estatus: "Activo", lote: "Lote B", fechaEntrada: "2024-06-10", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "Vacía", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "320", raza: "Holstein", comentario: "Primer servicio próximo." },
  { id: "19", codigo: "N-002", especie: "Bovino", categoria: "Novilla", estatus: "Activo", lote: "Lote B", fechaEntrada: "2024-04-15", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "En espera", estatusProductivo: "N/A", proximaRevision: "2026-07-25", peso: "305", raza: "Pardo Suizo", comentario: "" },
  { id: "20", codigo: "N-003", especie: "Bovino", categoria: "Novilla", estatus: "Activo", lote: "Lote C", fechaEntrada: "2024-01-22", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "Vacía", estatusProductivo: "N/A", proximaRevision: "2026-08-10", peso: "340", raza: "Holstein", comentario: "Comprada para reemplazo." },
  { id: "21", codigo: "N-004", especie: "Bovino", categoria: "Novilla", estatus: "Activo", lote: "Lote C", fechaEntrada: "2023-10-05", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "Vacía", estatusProductivo: "N/A", proximaRevision: "2026-08-15", peso: "295", raza: "Jersey", comentario: "" },
  { id: "22", codigo: "N-005", especie: "Bovino", categoria: "Novilla", estatus: "Activo", lote: "Lote C", fechaEntrada: "2023-07-18", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "En espera", estatusProductivo: "N/A", proximaRevision: "2026-07-20", peso: "280", raza: "Holstein", comentario: "En desarrollo." },
  { id: "23", codigo: "N-006", especie: "Bovino", categoria: "Novilla", estatus: "Activo", lote: "Lote D", fechaEntrada: "2023-03-30", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "Vacía", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "310", raza: "Pardo Suizo", comentario: "" },
  { id: "24", codigo: "N-007", especie: "Bovino", categoria: "Novilla", estatus: "Inactivo", lote: "Lote D", fechaEntrada: "2022-12-01", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "Vacía", estatusProductivo: "N/A", proximaRevision: "—", peso: "275", raza: "Holstein", comentario: "En cuarentena." },

  // --- Becerras (6) ---
  { id: "25", codigo: "BC-001", especie: "Bovino", categoria: "Becerra", estatus: "Activo", lote: "Lote C", fechaEntrada: "2025-11-20", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "145", raza: "Holstein", comentario: "Hija de V-001." },
  { id: "26", codigo: "BC-002", especie: "Bovino", categoria: "Becerra", estatus: "Activo", lote: "Lote C", fechaEntrada: "2025-09-15", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-15", peso: "130", raza: "Holstein", comentario: "" },
  { id: "27", codigo: "BC-003", especie: "Bovino", categoria: "Becerra", estatus: "Activo", lote: "Lote D", fechaEntrada: "2025-07-08", causaEntrada: "Nacimiento", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "115", raza: "Pardo Suizo", comentario: "" },
  { id: "28", codigo: "BC-004", especie: "Bovino", categoria: "Becerra", estatus: "Activo", lote: "Lote D", fechaEntrada: "2025-04-22", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-15", peso: "98", raza: "Jersey", comentario: "" },
  { id: "29", codigo: "BC-005", especie: "Bovino", categoria: "Becerra", estatus: "Activo", lote: "Lote D", fechaEntrada: "2025-02-10", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-01", peso: "85", raza: "Holstein", comentario: "" },
  { id: "30", codigo: "BC-006", especie: "Bovino", categoria: "Becerra", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-12-01", causaEntrada: "Nacimiento", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-15", peso: "70", raza: "Holstein", comentario: "" },

  // --- Mautas (5) ---
  { id: "31", codigo: "MT-001", especie: "Bovino", categoria: "Mauta", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-08-15", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "210", raza: "Pardo Suizo", comentario: "" },
  { id: "32", codigo: "MT-002", especie: "Bovino", categoria: "Mauta", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-05-20", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-15", peso: "195", raza: "Holstein", comentario: "" },
  { id: "33", codigo: "MT-003", especie: "Bovino", categoria: "Mauta", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-02-28", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-01", peso: "220", raza: "Holstein", comentario: "" },
  { id: "34", codigo: "MT-004", especie: "Bovino", categoria: "Mauta", estatus: "Activo", lote: "Lote D", fechaEntrada: "2023-11-10", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-15", peso: "185", raza: "Jersey", comentario: "" },
  { id: "35", codigo: "MT-005", especie: "Bovino", categoria: "Mauta", estatus: "Inactivo", lote: "Lote D", fechaEntrada: "2023-08-01", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "—", peso: "175", raza: "Holstein", comentario: "En tratamiento." },

  // --- Becerros (4) ---
  { id: "36", codigo: "BCR-001", especie: "Bovino", categoria: "Becerro", estatus: "Activo", lote: "Lote C", fechaEntrada: "2025-12-05", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-07-20", peso: "55", raza: "Holstein", comentario: "Hijo de V-004." },
  { id: "37", codigo: "BCR-002", especie: "Bovino", categoria: "Becerro", estatus: "Activo", lote: "Lote C", fechaEntrada: "2025-10-18", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "48", raza: "Holstein", comentario: "" },
  { id: "38", codigo: "BCR-003", especie: "Bovino", categoria: "Becerro", estatus: "Activo", lote: "Lote D", fechaEntrada: "2025-06-22", causaEntrada: "Nacimiento", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "38", raza: "Pardo Suizo", comentario: "" },
  { id: "39", codigo: "BCR-004", especie: "Bovino", categoria: "Becerro", estatus: "Activo", lote: "Lote D", fechaEntrada: "2025-03-14", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-01", peso: "30", raza: "Jersey", comentario: "" },

  // --- Mautes (3) ---
  { id: "40", codigo: "MU-001", especie: "Bovino", categoria: "Maute", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-09-01", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-15", peso: "240", raza: "Holstein", comentario: "" },
  { id: "41", codigo: "MU-002", especie: "Bovino", categoria: "Maute", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-06-15", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-01", peso: "225", raza: "Pardo Suizo", comentario: "" },
  { id: "42", codigo: "MU-003", especie: "Bovino", categoria: "Maute", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-01-20", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-15", peso: "210", raza: "Holstein", comentario: "" },

  // --- Toros (3) ---
  { id: "43", codigo: "T-001", especie: "Bovino", categoria: "Toro", estatus: "Activo", lote: "Lote D", fechaEntrada: "2023-02-14", causaEntrada: "Compra", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "720", raza: "Holstein", comentario: "Semental principal." },
  { id: "44", codigo: "T-002", especie: "Bovino", categoria: "Toro", estatus: "Activo", lote: "Lote D", fechaEntrada: "2022-08-30", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-15", peso: "680", raza: "Pardo Suizo", comentario: "Reserva." },
  { id: "45", codigo: "T-003", especie: "Bovino", categoria: "Toro", estatus: "Inactivo", lote: "Lote D", fechaEntrada: "2021-05-10", causaEntrada: "Compra", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "—", peso: "650", raza: "Holstein", comentario: "Retirado del servicio." },
];

/* ------------------------------------------------------------------ */
/*  Bufalinos (6)                                                       */
/* ------------------------------------------------------------------ */

const BUFALINOS: Animal[] = [
  { id: "61", codigo: "BF-001", especie: "Bufalino", categoria: "Búfala", estatus: "Activo", lote: "Lote E", fechaEntrada: "2023-04-10", causaEntrada: "Compra", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "Ordeño", proximaRevision: "2026-08-01", peso: "620", raza: "Murrah", comentario: "Alta producción de leche." },
  { id: "62", codigo: "BF-002", especie: "Bufalino", categoria: "Búfala", estatus: "Activo", lote: "Lote E", fechaEntrada: "2022-09-18", causaEntrada: "Compra", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "Ordeño", proximaRevision: "2026-07-20", peso: "595", raza: "Murrah", comentario: "Segunda lactancia." },
  { id: "63", codigo: "BF-003", especie: "Bufalino", categoria: "Búfala", estatus: "Activo", lote: "Lote E", fechaEntrada: "2022-03-05", causaEntrada: "Ingreso", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "Seca", proximaRevision: "2026-08-15", peso: "570", raza: "Jaffrabadi", comentario: "Periodo seco." },
  { id: "64", codigo: "BF-004", especie: "Bufalino", categoria: "Búfalo", estatus: "Activo", lote: "Lote E", fechaEntrada: "2023-01-20", causaEntrada: "Compra", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-10", peso: "750", raza: "Murrah", comentario: "Semental." },
  { id: "65", codigo: "BF-005", especie: "Bufalino", categoria: "Ternera", estatus: "Activo", lote: "Lote E", fechaEntrada: "2025-10-12", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "120", raza: "Murrah", comentario: "Hija de BF-001." },
  { id: "66", codigo: "BF-006", especie: "Bufalino", categoria: "Ternero", estatus: "Activo", lote: "Lote E", fechaEntrada: "2026-02-28", causaEntrada: "Nacimiento", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-15", peso: "85", raza: "Murrah", comentario: "Hijo de BF-002." },
];

/* ------------------------------------------------------------------ */
/*  Equinos (6)                                                        */
/* ------------------------------------------------------------------ */

const EQUINOS: Animal[] = [
  { id: "67", codigo: "EQ-001", especie: "Equino", categoria: "Caballo", estatus: "Activo", lote: "Lote F", fechaEntrada: "2022-06-15", causaEntrada: "Compra", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "450", raza: "Pura Sangre", comentario: "Semental principal." },
  { id: "68", codigo: "EQ-002", especie: "Equino", categoria: "Caballo", estatus: "Activo", lote: "Lote F", fechaEntrada: "2023-11-20", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-07-20", peso: "420", raza: "Criollo", comentario: "Caballo de trabajo." },
  { id: "69", codigo: "EQ-003", especie: "Equino", categoria: "Yegua", estatus: "Activo", lote: "Lote F", fechaEntrada: "2021-09-10", causaEntrada: "Compra", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-15", peso: "400", raza: "Pura Sangre", comentario: "Dos crías previas." },
  { id: "70", codigo: "EQ-004", especie: "Equino", categoria: "Yegua", estatus: "Activo", lote: "Lote F", fechaEntrada: "2023-03-08", causaEntrada: "Ingreso", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-07-25", peso: "380", raza: "Criollo", comentario: "" },
  { id: "71", codigo: "EQ-005", especie: "Equino", categoria: "Potro", estatus: "Activo", lote: "Lote F", fechaEntrada: "2025-05-22", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "180", raza: "Pura Sangre", comentario: "Hijo de EQ-003." },
  { id: "72", codigo: "EQ-006", especie: "Equino", categoria: "Potranca", estatus: "Activo", lote: "Lote F", fechaEntrada: "2026-01-15", causaEntrada: "Nacimiento", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-15", peso: "95", raza: "Criollo", comentario: "Hija de EQ-004." },
];

/* ------------------------------------------------------------------ */
/*  Ovinos (6)                                                         */
/* ------------------------------------------------------------------ */

const OVINOS: Animal[] = [
  { id: "73", codigo: "OV-001", especie: "Ovino", categoria: "Oveja", estatus: "Activo", lote: "Lote G", fechaEntrada: "2023-07-12", causaEntrada: "Compra", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "55", raza: "Merino", comentario: "Reproductora principal." },
  { id: "74", codigo: "OV-002", especie: "Ovino", categoria: "Oveja", estatus: "Activo", lote: "Lote G", fechaEntrada: "2023-02-28", causaEntrada: "Compra", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-07-20", peso: "50", raza: "Pelibuey", comentario: "" },
  { id: "75", codigo: "OV-003", especie: "Ovino", categoria: "Carnero", estatus: "Activo", lote: "Lote G", fechaEntrada: "2022-10-15", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-15", peso: "75", raza: "Merino", comentario: "Semental." },
  { id: "76", codigo: "OV-004", especie: "Ovino", categoria: "Borrega", estatus: "Activo", lote: "Lote G", fechaEntrada: "2024-08-05", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "35", raza: "Pelibuey", comentario: "" },
  { id: "77", codigo: "OV-005", especie: "Ovino", categoria: "Cordero", estatus: "Activo", lote: "Lote G", fechaEntrada: "2026-03-10", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-15", peso: "18", raza: "Merino", comentario: "Hijo de OV-001." },
  { id: "78", codigo: "OV-006", especie: "Ovino", categoria: "Borrego", estatus: "Activo", lote: "Lote G", fechaEntrada: "2025-06-18", causaEntrada: "Nacimiento", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-01", peso: "40", raza: "Merino", comentario: "" },
];

/* ------------------------------------------------------------------ */
/*  Caprinos (5)                                                       */
/* ------------------------------------------------------------------ */

const CAPRINOS: Animal[] = [
  { id: "79", codigo: "CP-001", especie: "Caprino", categoria: "Cabra", estatus: "Activo", lote: "Lote H", fechaEntrada: "2023-05-20", causaEntrada: "Compra", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "45", raza: "Alpina", comentario: "Reproductora." },
  { id: "80", codigo: "CP-002", especie: "Caprino", categoria: "Cabra", estatus: "Activo", lote: "Lote H", fechaEntrada: "2022-12-10", causaEntrada: "Compra", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-07-20", peso: "42", raza: "Saanen", comentario: "Alta producción lechera." },
  { id: "81", codigo: "CP-003", especie: "Caprino", categoria: "Macho Cabrío", estatus: "Activo", lote: "Lote H", fechaEntrada: "2023-01-15", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-15", peso: "65", raza: "Alpina", comentario: "Semental." },
  { id: "82", codigo: "CP-004", especie: "Caprino", categoria: "Cabrita", estatus: "Activo", lote: "Lote H", fechaEntrada: "2026-02-10", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "12", raza: "Saanen", comentario: "Hija de CP-002." },
  { id: "83", codigo: "CP-005", especie: "Caprino", categoria: "Cabrito", estatus: "Activo", lote: "Lote H", fechaEntrada: "2026-04-20", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-15", peso: "10", raza: "Alpina", comentario: "Hijo de CP-001." },
];

/* ------------------------------------------------------------------ */
/*  Porcinos (6)                                                       */
/* ------------------------------------------------------------------ */

const PORCINOS: Animal[] = [
  { id: "84", codigo: "PC-001", especie: "Porcino", categoria: "Cerda", estatus: "Activo", lote: "Lote I", fechaEntrada: "2023-06-01", causaEntrada: "Compra", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "180", raza: "Landrace", comentario: "Tres camadas previas." },
  { id: "85", codigo: "PC-002", especie: "Porcino", categoria: "Cerda", estatus: "Activo", lote: "Lote I", fechaEntrada: "2022-11-20", causaEntrada: "Compra", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-07-20", peso: "165", raza: "Yorkshire", comentario: "En gestación." },
  { id: "86", codigo: "PC-003", especie: "Porcino", categoria: "Verraco", estatus: "Activo", lote: "Lote I", fechaEntrada: "2023-02-10", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-15", peso: "280", raza: "Duroc", comentario: "Semental principal." },
  { id: "87", codigo: "PC-004", especie: "Porcino", categoria: "Lechona", estatus: "Activo", lote: "Lote I", fechaEntrada: "2026-01-15", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "25", raza: "Landrace", comentario: "Hija de PC-001." },
  { id: "88", codigo: "PC-005", especie: "Porcino", categoria: "Lechón", estatus: "Activo", lote: "Lote I", fechaEntrada: "2026-04-01", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-15", peso: "15", raza: "Duroc", comentario: "Hijo de PC-002." },
  { id: "89", codigo: "PC-006", especie: "Porcino", categoria: "Cochino", estatus: "Activo", lote: "Lote I", fechaEntrada: "2025-09-10", causaEntrada: "Nacimiento", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-01", peso: "85", raza: "Yorkshire", comentario: "En fase de engorde." },
];

/* ------------------------------------------------------------------ */
/*  Felinos (8)                                                        */
/* ------------------------------------------------------------------ */

const FELINOS: Animal[] = [
  { id: "46", codigo: "F-001", especie: "Felino", categoria: "Gato", estatus: "Activo", lote: "Lote A", fechaEntrada: "2024-05-10", causaEntrada: "Compra", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "4.5", raza: "Persa", comentario: "Macho reproductor." },
  { id: "47", codigo: "F-002", especie: "Felino", categoria: "Gato", estatus: "Activo", lote: "Lote B", fechaEntrada: "2024-02-18", causaEntrada: "Ingreso", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-15", peso: "5.2", raza: "Siamés", comentario: "" },
  { id: "48", codigo: "F-003", especie: "Felino", categoria: "Gata", estatus: "Activo", lote: "Lote A", fechaEntrada: "2023-09-22", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-07-20", peso: "3.8", raza: "Persa", comentario: "En gestación." },
  { id: "49", codigo: "F-004", especie: "Felino", categoria: "Gata", estatus: "Activo", lote: "Lote A", fechaEntrada: "2023-06-15", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "3.5", raza: "Maine Coon", comentario: "Dos camadas previas." },
  { id: "50", codigo: "F-005", especie: "Felino", categoria: "Gata", estatus: "Inactivo", lote: "Lote B", fechaEntrada: "2022-12-01", causaEntrada: "Compra", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "—", peso: "3.2", raza: "Siamés", comentario: "En tratamiento veterinario." },
  { id: "51", codigo: "F-006", especie: "Felino", categoria: "Gato", estatus: "Activo", lote: "Lote C", fechaEntrada: "2026-01-10", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-10", peso: "0.8", raza: "Persa", comentario: "Hijo de F-003." },
  { id: "52", codigo: "F-007", especie: "Felino", categoria: "Gata", estatus: "Activo", lote: "Lote C", fechaEntrada: "2026-01-10", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-10", peso: "0.7", raza: "Persa", comentario: "Hija de F-003." },
  { id: "53", codigo: "F-008", especie: "Felino", categoria: "Gato", estatus: "Activo", lote: "Lote C", fechaEntrada: "2026-03-20", causaEntrada: "Nacimiento", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "1.1", raza: "Maine Coon", comentario: "Hijo de F-004." },
];

/* ------------------------------------------------------------------ */
/*  Caninos (7)                                                        */
/* ------------------------------------------------------------------ */

const CANINOS: Animal[] = [
  { id: "54", codigo: "C-001", especie: "Canino", categoria: "Perro", estatus: "Activo", lote: "Lote A", fechaEntrada: "2023-08-12", causaEntrada: "Compra", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "28", raza: "Pastor Alemán", comentario: "Perro guardián principal." },
  { id: "55", codigo: "C-002", especie: "Canino", categoria: "Perro", estatus: "Activo", lote: "Lote B", fechaEntrada: "2023-03-25", causaEntrada: "Ingreso", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-07-20", peso: "32", raza: "Rottweiler", comentario: "Guardián nocturno." },
  { id: "56", codigo: "C-003", especie: "Canino", categoria: "Perra", estatus: "Activo", lote: "Lote A", fechaEntrada: "2022-11-10", causaEntrada: "Compra", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-15", peso: "24", raza: "Pastor Alemán", comentario: "En celo." },
  { id: "57", codigo: "C-004", especie: "Canino", categoria: "Perra", estatus: "Activo", lote: "Lote B", fechaEntrada: "2022-05-18", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-07-25", peso: "22", raza: "Labrador", comentario: "Primera camada upcoming." },
  { id: "58", codigo: "C-005", especie: "Canino", categoria: "Cachorro", estatus: "Activo", lote: "Lote C", fechaEntrada: "2026-02-14", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-10", peso: "8", raza: "Pastor Alemán", comentario: "Hijo de C-003." },
  { id: "59", codigo: "C-006", especie: "Canino", categoria: "Cachorro", estatus: "Activo", lote: "Lote C", fechaEntrada: "2026-02-14", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-10", peso: "7.5", raza: "Pastor Alemán", comentario: "Hijo de C-003." },
  { id: "60", codigo: "C-007", especie: "Canino", categoria: "Cachorra", estatus: "Activo", lote: "Lote C", fechaEntrada: "2026-04-05", causaEntrada: "Nacimiento", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "5.2", raza: "Labrador", comentario: "Hija de C-004." },
];

/* ------------------------------------------------------------------ */
/*  All animals combined                                               */
/* ------------------------------------------------------------------ */

export const ALL_ANIMALS: Animal[] = [...BOVINOS, ...BUFALINOS, ...EQUINOS, ...OVINOS, ...CAPRINOS, ...PORCINOS, ...FELINOS, ...CANINOS];

/* ------------------------------------------------------------------ */
/*  Movimientos                                                        */
/* ------------------------------------------------------------------ */

export interface Movimiento {
  id: string;
  fecha: string;
  hora: string;
  codigo: string;
  especie: string;
  categoria: string;
  tipo: "Ingreso" | "Baja";
  causa: string;
  tecnico: string;
  comentario: string;
}

export const MOCK_MOVIMIENTOS: Movimiento[] = [
  // Ingresos Bovinos
  { id: "m1", fecha: "2024-03-12", hora: "08:30", codigo: "V-001", especie: "Bovino", categoria: "Vaca", tipo: "Ingreso", causa: "Compra", tecnico: "Carlos Méndez", comentario: "Compra a proveedor El Cedral" },
  { id: "m2", fecha: "2024-01-20", hora: "09:15", codigo: "V-002", especie: "Bovino", categoria: "Vaca", tipo: "Ingreso", causa: "Ingreso", tecnico: "María García", comentario: "Traslado desde finca La Esperanza" },
  { id: "m3", fecha: "2023-11-05", hora: "10:00", codigo: "V-003", especie: "Bovino", categoria: "Vaca", tipo: "Ingreso", causa: "Compra", tecnico: "Carlos Méndez", comentario: "Subasta ganadera de Barinas" },
  { id: "m4", fecha: "2023-08-14", hora: "06:45", codigo: "V-004", especie: "Bovino", categoria: "Vaca", tipo: "Ingreso", causa: "Nacimiento", tecnico: "Juan Pérez", comentario: "Parto normal sin complicaciones" },
  { id: "m5", fecha: "2023-06-01", hora: "11:20", codigo: "V-005", especie: "Bovino", categoria: "Vaca", tipo: "Ingreso", causa: "Compra", tecnico: "María García", comentario: "" },
  { id: "m6", fecha: "2023-04-22", hora: "07:30", codigo: "V-006", especie: "Bovino", categoria: "Vaca", tipo: "Ingreso", causa: "Ingreso", tecnico: "Carlos Méndez", comentario: "Reubicación desde Lote C" },
  { id: "m14", fecha: "2024-06-10", hora: "07:00", codigo: "N-001", especie: "Bovino", categoria: "Novilla", tipo: "Ingreso", causa: "Nacimiento", tecnico: "Carlos Méndez", comentario: "Nacimiento en finca" },
  { id: "m15", fecha: "2024-09-01", hora: "08:00", codigo: "MU-001", especie: "Bovino", categoria: "Maute", tipo: "Ingreso", causa: "Nacimiento", tecnico: "Carlos Méndez", comentario: "" },
  { id: "m16", fecha: "2025-11-20", hora: "05:30", codigo: "BC-001", especie: "Bovino", categoria: "Becerra", tipo: "Ingreso", causa: "Nacimiento", tecnico: "María García", comentario: "Hija de V-001" },
  { id: "m17", fecha: "2025-12-05", hora: "06:00", codigo: "BCR-001", especie: "Bovino", categoria: "Becerro", tipo: "Ingreso", causa: "Nacimiento", tecnico: "María García", comentario: "Hijo de V-004" },
  // Bajas Bovinos
  { id: "m8", fecha: "2026-01-15", hora: "09:00", codigo: "V-010", especie: "Bovino", categoria: "Vaca", tipo: "Baja", causa: "Venta", tecnico: "Juan Pérez", comentario: "Venta a ganadero de Mérida" },
  { id: "m9", fecha: "2026-02-20", hora: "10:30", codigo: "V-016", especie: "Bovino", categoria: "Vaca", tipo: "Baja", causa: "Sacrificio", tecnico: "Carlos Méndez", comentario: "Baja por edad avanzada y baja producción" },
  { id: "m10", fecha: "2026-03-10", hora: "07:00", codigo: "T-003", especie: "Bovino", categoria: "Toro", tipo: "Baja", causa: "Venta", tecnico: "María García", comentario: "Venta a hato vecino" },
  { id: "m11", fecha: "2026-04-05", hora: "08:15", codigo: "N-007", especie: "Bovino", categoria: "Novilla", tipo: "Baja", causa: "Venta", tecnico: "Carlos Méndez", comentario: "Excedente de reemplazo" },
  { id: "m12", fecha: "2026-05-12", hora: "11:45", codigo: "MT-005", especie: "Bovino", categoria: "Mauta", tipo: "Baja", causa: "Consumo", tecnico: "María García", comentario: "Destinada al consumo interno" },
  { id: "m13", fecha: "2026-06-01", hora: "06:30", codigo: "MU-001", especie: "Bovino", categoria: "Maute", tipo: "Baja", causa: "Venta", tecnico: "Juan Pérez", comentario: "" },
  { id: "m18", fecha: "2026-06-20", hora: "09:30", codigo: "BCR-004", especie: "Bovino", categoria: "Becerro", tipo: "Baja", causa: "Sacrificio", tecnico: "Juan Pérez", comentario: "Baja por enfermedad" },
  // Ingresos Felinos
  { id: "m19", fecha: "2024-05-10", hora: "10:00", codigo: "F-001", especie: "Felino", categoria: "Gato", tipo: "Ingreso", causa: "Compra", tecnico: "María García", comentario: "Criador certificado" },
  { id: "m20", fecha: "2024-02-18", hora: "11:30", codigo: "F-002", especie: "Felino", categoria: "Gato", tipo: "Ingreso", causa: "Ingreso", tecnico: "Carlos Méndez", comentario: "Rescate" },
  { id: "m21", fecha: "2023-09-22", hora: "09:45", codigo: "F-003", especie: "Felino", categoria: "Gata", tipo: "Ingreso", causa: "Compra", tecnico: "Juan Pérez", comentario: "Hembra reproductora" },
  { id: "m22", fecha: "2026-01-10", hora: "07:00", codigo: "F-006", especie: "Felino", categoria: "Gato", tipo: "Ingreso", causa: "Nacimiento", tecnico: "María García", comentario: "Camada de F-003" },
  { id: "m23", fecha: "2026-01-10", hora: "07:05", codigo: "F-007", especie: "Felino", categoria: "Gata", tipo: "Ingreso", causa: "Nacimiento", tecnico: "María García", comentario: "Camada de F-003" },
  { id: "m24", fecha: "2026-03-20", hora: "06:30", codigo: "F-008", especie: "Felino", categoria: "Gato", tipo: "Ingreso", causa: "Nacimiento", tecnico: "Juan Pérez", comentario: "Camada de F-004" },
  // Bajas Felinos
  { id: "m25", fecha: "2026-05-28", hora: "14:00", codigo: "F-005", especie: "Felino", categoria: "Gata", tipo: "Baja", causa: "Sacrificio", tecnico: "Carlos Méndez", comentario: "Complicaciones de salud" },
  // Ingresos Caninos
  { id: "m26", fecha: "2023-08-12", hora: "08:30", codigo: "C-001", especie: "Canino", categoria: "Perro", tipo: "Ingreso", causa: "Compra", tecnico: "Carlos Méndez", comentario: "Entrenado para guardia" },
  { id: "m27", fecha: "2023-03-25", hora: "09:00", codigo: "C-002", especie: "Canino", categoria: "Perro", tipo: "Ingreso", causa: "Ingreso", tecnico: "Juan Pérez", comentario: "Donación" },
  { id: "m28", fecha: "2022-11-10", hora: "10:15", codigo: "C-003", especie: "Canino", categoria: "Perra", tipo: "Ingreso", causa: "Compra", tecnico: "María García", comentario: "Reproductora" },
  { id: "m29", fecha: "2026-02-14", hora: "06:00", codigo: "C-005", especie: "Canino", categoria: "Cachorro", tipo: "Ingreso", causa: "Nacimiento", tecnico: "María García", comentario: "Camada de C-003" },
  { id: "m30", fecha: "2026-02-14", hora: "06:05", codigo: "C-006", especie: "Canino", categoria: "Cachorro", tipo: "Ingreso", causa: "Nacimiento", tecnico: "María García", comentario: "Camada de C-003" },
  { id: "m31", fecha: "2026-04-05", hora: "07:30", codigo: "C-007", especie: "Canino", categoria: "Cachorra", tipo: "Ingreso", causa: "Nacimiento", tecnico: "Juan Pérez", comentario: "Camada de C-004" },
  // Bajas Caninos
  { id: "m32", fecha: "2026-06-10", hora: "10:00", codigo: "C-005", especie: "Canino", categoria: "Cachorro", tipo: "Baja", causa: "Venta", tecnico: "Carlos Méndez", comentario: "Venta a finca vecina" },
  // Ingresos Bufalinos
  { id: "m33", fecha: "2023-04-10", hora: "09:00", codigo: "BF-001", especie: "Bufalino", categoria: "Búfala", tipo: "Ingreso", causa: "Compra", tecnico: "Carlos Méndez", comentario: "Importada de Colombia" },
  { id: "m34", fecha: "2022-09-18", hora: "08:30", codigo: "BF-002", especie: "Bufalino", categoria: "Búfala", tipo: "Ingreso", causa: "Compra", tecnico: "María García", comentario: "Fería ganadera de Portuguesa" },
  { id: "m35", fecha: "2025-10-12", hora: "06:00", codigo: "BF-005", especie: "Bufalino", categoria: "Ternera", tipo: "Ingreso", causa: "Nacimiento", tecnico: "María García", comentario: "Parto normal" },
  // Ingresos Equinos
  { id: "m36", fecha: "2022-06-15", hora: "10:00", codigo: "EQ-001", especie: "Equino", categoria: "Caballo", tipo: "Ingreso", causa: "Compra", tecnico: "Carlos Méndez", comentario: "Caballo de silla" },
  { id: "m37", fecha: "2025-05-22", hora: "05:30", codigo: "EQ-005", especie: "Equino", categoria: "Potro", tipo: "Ingreso", causa: "Nacimiento", tecnico: "María García", comentario: "Cría de Yegua EQ-003" },
  // Ingresos Ovinos
  { id: "m38", fecha: "2023-07-12", hora: "08:00", codigo: "OV-001", especie: "Ovino", categoria: "Oveja", tipo: "Ingreso", causa: "Compra", tecnico: "María García", comentario: "Lote de 3 ovejas Merino" },
  { id: "m39", fecha: "2026-03-10", hora: "07:00", codigo: "OV-005", especie: "Ovino", categoria: "Cordero", tipo: "Ingreso", causa: "Nacimiento", tecnico: "Carlos Méndez", comentario: "Parto gemelar" },
  // Bajas Ovinos
  { id: "m40", fecha: "2026-05-15", hora: "09:00", codigo: "OV-002", especie: "Ovino", categoria: "Oveja", tipo: "Baja", causa: "Venta", tecnico: "Juan Pérez", comentario: "Venta a hato vecino" },
  // Ingresos Caprinos
  { id: "m41", fecha: "2023-05-20", hora: "09:30", codigo: "CP-001", especie: "Caprino", categoria: "Cabra", tipo: "Ingreso", causa: "Compra", tecnico: "María García", comentario: "Lote de 2 cabras Alpinas" },
  { id: "m42", fecha: "2026-02-10", hora: "06:30", codigo: "CP-004", especie: "Caprino", categoria: "Cabrita", tipo: "Ingreso", causa: "Nacimiento", tecnico: "María García", comentario: "Nacimiento sin complicaciones" },
  // Ingresos Porcinos
  { id: "m43", fecha: "2023-06-01", hora: "08:00", codigo: "PC-001", especie: "Porcino", categoria: "Cerda", tipo: "Ingreso", causa: "Compra", tecnico: "María García", comentario: "Granja El Porvenir" },
  { id: "m44", fecha: "2023-02-10", hora: "09:00", codigo: "PC-003", especie: "Porcino", categoria: "Verraco", tipo: "Ingreso", causa: "Compra", tecnico: "Juan Pérez", comentario: "Semental Duroc certificado" },
  { id: "m45", fecha: "2026-01-15", hora: "07:00", codigo: "PC-004", especie: "Porcino", categoria: "Lechona", tipo: "Ingreso", causa: "Nacimiento", tecnico: "María García", comentario: "Camada de 6 lechones" },
  // Bajas Porcinos
  { id: "m46", fecha: "2026-06-18", hora: "10:30", codigo: "PC-006", especie: "Porcino", categoria: "Cochino", tipo: "Baja", causa: "Venta", tecnico: "Carlos Méndez", comentario: "Venta para sacrificio" },
];