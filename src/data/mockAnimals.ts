export interface Animal {
  id: string;
  codigo: string;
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

export const INITIAL_ANIMALS: Animal[] = [
  // --- Vacas (17) ---
  { id: "1", codigo: "V-001", categoria: "Vaca", estatus: "Activo", lote: "Lote A", fechaEntrada: "2024-03-12", causaEntrada: "Compra", tecnico: "Carlos Méndez", estatusReproductivo: "Preñada", estatusProductivo: "Ordeño", proximaRevision: "2026-07-15", peso: "485", raza: "Holstein", comentario: "Alta productora, tercer parto." },
  { id: "2", codigo: "V-002", categoria: "Vaca", estatus: "Activo", lote: "Lote A", fechaEntrada: "2024-01-20", causaEntrada: "Ingreso", tecnico: "María García", estatusReproductivo: "Preñada", estatusProductivo: "Ordeño", proximaRevision: "2026-07-20", peso: "502", raza: "Holstein", comentario: "" },
  { id: "3", codigo: "V-003", categoria: "Vaca", estatus: "Activo", lote: "Lote A", fechaEntrada: "2023-11-05", causaEntrada: "Compra", tecnico: "Carlos Méndez", estatusReproductivo: "Vacía", estatusProductivo: "Ordeño", proximaRevision: "2026-07-10", peso: "470", raza: "Pardo Suizo", comentario: "En servicio reproductivo." },
  { id: "4", codigo: "V-004", categoria: "Vaca", estatus: "Activo", lote: "Lote A", fechaEntrada: "2023-08-14", causaEntrada: "Nacimiento", tecnico: "Juan Pérez", estatusReproductivo: "Preñada", estatusProductivo: "Ordeño", proximaRevision: "2026-07-25", peso: "495", raza: "Holstein", comentario: "" },
  { id: "5", codigo: "V-005", categoria: "Vaca", estatus: "Activo", lote: "Lote A", fechaEntrada: "2023-06-01", causaEntrada: "Compra", tecnico: "María García", estatusReproductivo: "Vacía", estatusProductivo: "Seca", proximaRevision: "2026-08-01", peso: "460", raza: "Jersey", comentario: "Periodo seco iniciado." },
  { id: "6", codigo: "V-006", categoria: "Vaca", estatus: "Activo", lote: "Lote B", fechaEntrada: "2023-04-22", causaEntrada: "Ingreso", tecnico: "Carlos Méndez", estatusReproductivo: "En espera", estatusProductivo: "Ordeño", proximaRevision: "2026-07-18", peso: "478", raza: "Holstein", comentario: "" },
  { id: "7", codigo: "V-007", categoria: "Vaca", estatus: "Activo", lote: "Lote B", fechaEntrada: "2023-02-10", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "Preñada", estatusProductivo: "Criando", proximaRevision: "2026-08-05", peso: "455", raza: "Pardo Suizo", comentario: "Con cría al pie." },
  { id: "8", codigo: "V-008", categoria: "Vaca", estatus: "Activo", lote: "Lote B", fechaEntrada: "2022-12-18", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "Vacía", estatusProductivo: "Ordeño", proximaRevision: "2026-07-22", peso: "490", raza: "Holstein", comentario: "" },
  { id: "9", codigo: "V-009", categoria: "Vaca", estatus: "Activo", lote: "Lote B", fechaEntrada: "2022-09-30", causaEntrada: "Ingreso", tecnico: "Carlos Méndez", estatusReproductivo: "Preñada", estatusProductivo: "Ordeño", proximaRevision: "2026-07-28", peso: "510", raza: "Holstein", comentario: "Excelente producción." },
  { id: "10", codigo: "V-010", categoria: "Vaca", estatus: "Inactivo", lote: "Lote C", fechaEntrada: "2022-07-15", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "Vacía", estatusProductivo: "Seca", proximaRevision: "2026-08-10", peso: "430", raza: "Jersey", comentario: "En observación veterinaria." },
  { id: "11", codigo: "V-011", categoria: "Vaca", estatus: "Activo", lote: "Lote B", fechaEntrada: "2022-05-20", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "En espera", estatusProductivo: "Ordeño", proximaRevision: "2026-07-15", peso: "475", raza: "Holstein", comentario: "" },
  { id: "12", codigo: "V-012", categoria: "Vaca", estatus: "Activo", lote: "Lote A", fechaEntrada: "2022-03-01", causaEntrada: "Compra", tecnico: "Carlos Méndez", estatusReproductivo: "Preñada", estatusProductivo: "Ordeño", proximaRevision: "2026-07-20", peso: "500", raza: "Pardo Suizo", comentario: "" },
  { id: "13", codigo: "V-013", categoria: "Vaca", estatus: "Activo", lote: "Lote C", fechaEntrada: "2021-12-10", causaEntrada: "Ingreso", tecnico: "Juan Pérez", estatusReproductivo: "Vacía", estatusProductivo: "Criando", proximaRevision: "2026-08-15", peso: "465", raza: "Holstein", comentario: "Cría de 3 meses." },
  { id: "14", codigo: "V-014", categoria: "Vaca", estatus: "Activo", lote: "Lote C", fechaEntrada: "2021-09-25", causaEntrada: "Compra", tecnico: "María García", estatusReproductivo: "Preñada", estatusProductivo: "Ordeño", proximaRevision: "2026-07-12", peso: "488", raza: "Holstein", comentario: "" },
  { id: "15", codigo: "V-015", categoria: "Vaca", estatus: "Activo", lote: "Lote B", fechaEntrada: "2021-06-14", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "Vacía", estatusProductivo: "Seca", proximaRevision: "2026-08-20", peso: "445", raza: "Jersey", comentario: "Preparación para servicio." },
  { id: "16", codigo: "V-016", categoria: "Vaca", estatus: "Inactivo", lote: "Lote C", fechaEntrada: "2021-01-08", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "Vacía", estatusProductivo: "Seca", proximaRevision: "—", peso: "420", raza: "Pardo Suizo", comentario: "Baja temporal por lesión." },
  { id: "17", codigo: "V-017", categoria: "Vaca", estatus: "Activo", lote: "Lote A", fechaEntrada: "2020-11-20", causaEntrada: "Ingreso", tecnico: "María García", estatusReproductivo: "Preñada", estatusProductivo: "Ordeño", proximaRevision: "2026-07-30", peso: "515", raza: "Holstein", comentario: "Matriarca del hato." },

  // --- Novillas (7) ---
  { id: "18", codigo: "N-001", categoria: "Novilla", estatus: "Activo", lote: "Lote B", fechaEntrada: "2024-06-10", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "Vacía", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "320", raza: "Holstein", comentario: "Primer servicio próximo." },
  { id: "19", codigo: "N-002", categoria: "Novilla", estatus: "Activo", lote: "Lote B", fechaEntrada: "2024-04-15", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "En espera", estatusProductivo: "N/A", proximaRevision: "2026-07-25", peso: "305", raza: "Pardo Suizo", comentario: "" },
  { id: "20", codigo: "N-003", categoria: "Novilla", estatus: "Activo", lote: "Lote C", fechaEntrada: "2024-01-22", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "Vacía", estatusProductivo: "N/A", proximaRevision: "2026-08-10", peso: "340", raza: "Holstein", comentario: "Comprada para reemplazo." },
  { id: "21", codigo: "N-004", categoria: "Novilla", estatus: "Activo", lote: "Lote C", fechaEntrada: "2023-10-05", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "Vacía", estatusProductivo: "N/A", proximaRevision: "2026-08-15", peso: "295", raza: "Jersey", comentario: "" },
  { id: "22", codigo: "N-005", categoria: "Novilla", estatus: "Activo", lote: "Lote C", fechaEntrada: "2023-07-18", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "En espera", estatusProductivo: "N/A", proximaRevision: "2026-07-20", peso: "280", raza: "Holstein", comentario: "En desarrollo." },
  { id: "23", codigo: "N-006", categoria: "Novilla", estatus: "Activo", lote: "Lote D", fechaEntrada: "2023-03-30", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "Vacía", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "310", raza: "Pardo Suizo", comentario: "" },
  { id: "24", codigo: "N-007", categoria: "Novilla", estatus: "Inactivo", lote: "Lote D", fechaEntrada: "2022-12-01", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "Vacía", estatusProductivo: "N/A", proximaRevision: "—", peso: "275", raza: "Holstein", comentario: "En cuarentena." },

  // --- Becerras (6) ---
  { id: "25", codigo: "BC-001", categoria: "Becerra", estatus: "Activo", lote: "Lote C", fechaEntrada: "2025-11-20", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "145", raza: "Holstein", comentario: "Hija de V-001." },
  { id: "26", codigo: "BC-002", categoria: "Becerra", estatus: "Activo", lote: "Lote C", fechaEntrada: "2025-09-15", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-15", peso: "130", raza: "Holstein", comentario: "" },
  { id: "27", codigo: "BC-003", categoria: "Becerra", estatus: "Activo", lote: "Lote D", fechaEntrada: "2025-07-08", causaEntrada: "Nacimiento", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "115", raza: "Pardo Suizo", comentario: "" },
  { id: "28", codigo: "BC-004", categoria: "Becerra", estatus: "Activo", lote: "Lote D", fechaEntrada: "2025-04-22", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-15", peso: "98", raza: "Jersey", comentario: "" },
  { id: "29", codigo: "BC-005", categoria: "Becerra", estatus: "Activo", lote: "Lote D", fechaEntrada: "2025-02-10", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-01", peso: "85", raza: "Holstein", comentario: "" },
  { id: "30", codigo: "BC-006", categoria: "Becerra", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-12-01", causaEntrada: "Nacimiento", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-15", peso: "70", raza: "Holstein", comentario: "" },

  // --- Mautas (5) ---
  { id: "31", codigo: "MT-001", categoria: "Mauta", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-08-15", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "210", raza: "Pardo Suizo", comentario: "" },
  { id: "32", codigo: "MT-002", categoria: "Mauta", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-05-20", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-15", peso: "195", raza: "Holstein", comentario: "" },
  { id: "33", codigo: "MT-003", categoria: "Mauta", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-02-28", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-01", peso: "220", raza: "Holstein", comentario: "" },
  { id: "34", codigo: "MT-004", categoria: "Mauta", estatus: "Activo", lote: "Lote D", fechaEntrada: "2023-11-10", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-15", peso: "185", raza: "Jersey", comentario: "" },
  { id: "35", codigo: "MT-005", categoria: "Mauta", estatus: "Inactivo", lote: "Lote D", fechaEntrada: "2023-08-01", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "—", peso: "175", raza: "Holstein", comentario: "En tratamiento." },

  // --- Becerros (4) ---
  { id: "36", codigo: "BCR-001", categoria: "Becerro", estatus: "Activo", lote: "Lote C", fechaEntrada: "2025-12-05", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-07-20", peso: "55", raza: "Holstein", comentario: "Hijo de V-004." },
  { id: "37", codigo: "BCR-002", categoria: "Becerro", estatus: "Activo", lote: "Lote C", fechaEntrada: "2025-10-18", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "48", raza: "Holstein", comentario: "" },
  { id: "38", codigo: "BCR-003", categoria: "Becerro", estatus: "Activo", lote: "Lote D", fechaEntrada: "2025-06-22", causaEntrada: "Nacimiento", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-01", peso: "38", raza: "Pardo Suizo", comentario: "" },
  { id: "39", codigo: "BCR-004", categoria: "Becerro", estatus: "Activo", lote: "Lote D", fechaEntrada: "2025-03-14", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-01", peso: "30", raza: "Jersey", comentario: "" },

  // --- Mautes (3) ---
  { id: "40", codigo: "MU-001", categoria: "Maute", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-09-01", causaEntrada: "Nacimiento", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-09-15", peso: "240", raza: "Holstein", comentario: "" },
  { id: "41", codigo: "MU-002", categoria: "Maute", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-06-15", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-01", peso: "225", raza: "Pardo Suizo", comentario: "" },
  { id: "42", codigo: "MU-003", categoria: "Maute", estatus: "Activo", lote: "Lote D", fechaEntrada: "2024-01-20", causaEntrada: "Nacimiento", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-10-15", peso: "210", raza: "Holstein", comentario: "" },

  // --- Toros (3) ---
  { id: "43", codigo: "T-001", categoria: "Toro", estatus: "Activo", lote: "Lote D", fechaEntrada: "2023-02-14", causaEntrada: "Compra", tecnico: "Carlos Méndez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-01", peso: "720", raza: "Holstein", comentario: "Semental principal." },
  { id: "44", codigo: "T-002", categoria: "Toro", estatus: "Activo", lote: "Lote D", fechaEntrada: "2022-08-30", causaEntrada: "Compra", tecnico: "Juan Pérez", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "2026-08-15", peso: "680", raza: "Pardo Suizo", comentario: "Reserva." },
  { id: "45", codigo: "T-003", categoria: "Toro", estatus: "Inactivo", lote: "Lote D", fechaEntrada: "2021-05-10", causaEntrada: "Compra", tecnico: "María García", estatusReproductivo: "N/A", estatusProductivo: "N/A", proximaRevision: "—", peso: "650", raza: "Holstein", comentario: "Retirado del servicio." },
];

export type RemovalReason = "venta" | "consumo" | "sacrificio" | "otro";

export interface RemovedAnimal {
  animal: Animal;
  reason: RemovalReason;
  customReason: string;
  removedAt: string;
}