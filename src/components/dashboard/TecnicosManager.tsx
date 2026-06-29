"use client";

import { useState, useMemo } from "react";
import { Search, Plus, Pencil, Trash2, X, UserCheck, UserX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface Tecnico {
  id: string;
  nombre: string;
  especialidad: string;
  telefono: string;
  email: string;
  estatus: "Activo" | "Inactivo";
}

interface TecnicoFormData {
  nombre: string;
  especialidad: string;
  telefono: string;
  email: string;
  cedula: string;
  estatus: "Activo" | "Inactivo";
}

const emptyForm: TecnicoFormData = {
  nombre: "",
  especialidad: "",
  telefono: "",
  email: "",
  cedula: "",
  estatus: "Activo",
};

/* ------------------------------------------------------------------ */
/*  Initial mock data                                                  */
/* ------------------------------------------------------------------ */

const INITIAL_TECNICOS: Tecnico[] = [
  { id: "1", nombre: "Carlos Méndez", especialidad: "Reproducción", telefono: "0412-555-1001", email: "carlos.mendez@correo.com", estatus: "Activo" },
  { id: "2", nombre: "María García", especialidad: "Nutrición", telefono: "0414-555-1002", email: "maria.garcia@correo.com", estatus: "Activo" },
  { id: "3", nombre: "Juan Pérez", especialidad: "Sanidad", telefono: "0416-555-1003", email: "juan.perez@correo.com", estatus: "Activo" },
  { id: "4", nombre: "Ana Rodríguez", especialidad: "Reproducción", telefono: "0424-555-1004", email: "ana.rodriguez@correo.com", estatus: "Inactivo" },
  { id: "5", nombre: "Luis Martínez", especialidad: "Genética", telefono: "0412-555-1005", email: "luis.martinez@correo.com", estatus: "Activo" },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function TecnicosManager() {
  const [tecnicos, setTecnicos] = useState<Tecnico[]>(INITIAL_TECNICOS);
  const [search, setSearch] = useState("");
  const [filterEstatus, setFilterEstatus] = useState<string>("all");

  // Add dialog
  const [addOpen, setAddOpen] = useState(false);
  const [addForm, setAddForm] = useState<TecnicoFormData>(emptyForm);

  // Edit dialog
  const [editOpen, setEditOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<TecnicoFormData>(emptyForm);

  // Delete dialog
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Tecnico | null>(null);

  const filtered = useMemo(() => {
    return tecnicos.filter((t) => {
      if (search && !t.nombre.toLowerCase().includes(search.toLowerCase()) && !t.especialidad.toLowerCase().includes(search.toLowerCase())) return false;
      if (filterEstatus !== "all" && t.estatus !== filterEstatus) return false;
      return true;
    });
  }, [tecnicos, search, filterEstatus]);

  const handleAdd = () => {
    if (!addForm.nombre.trim()) return;
    const newTecnico: Tecnico = {
      id: String(Date.now()),
      nombre: addForm.nombre,
      especialidad: addForm.especialidad,
      telefono: addForm.telefono,
      email: addForm.email,
      estatus: addForm.estatus,
    };
    setTecnicos((prev) => [...prev, newTecnico]);
    setAddForm(emptyForm);
    setAddOpen(false);
  };

  const openEdit = (t: Tecnico) => {
    setEditId(t.id);
    setEditForm({
      nombre: t.nombre,
      especialidad: t.especialidad,
      telefono: t.telefono,
      email: t.email,
      cedula: "",
      estatus: t.estatus,
    });
    setEditOpen(true);
  };

  const handleEdit = () => {
    if (!editId || !editForm.nombre.trim()) return;
    setTecnicos((prev) =>
      prev.map((t) =>
        t.id === editId
          ? { ...t, nombre: editForm.nombre, especialidad: editForm.especialidad, telefono: editForm.telefono, email: editForm.email, estatus: editForm.estatus }
          : t
      )
    );
    setEditOpen(false);
    setEditId(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setTecnicos((prev) => prev.filter((t) => t.id !== deleteTarget.id));
    setDeleteOpen(false);
    setDeleteTarget(null);
  };

  return (
    <section aria-label="Gestión de técnicos" className="flex flex-col gap-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-800">Gestión de Técnicos</h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Administre el personal técnico del hato.
          </p>
        </div>
        <Button
          onClick={() => { setAddForm(emptyForm); setAddOpen(true); }}
          className="rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm gap-2"
        >
          <Plus className="w-4 h-4" />
          Agregar Técnico
        </Button>
      </div>

      {/* Search + Filter */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <Input
            placeholder="Buscar por nombre o especialidad..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-slate-50/50 border-slate-200 focus-visible:border-emerald-400 focus-visible:ring-emerald-400/30 h-9"
          />
        </div>
        <Select value={filterEstatus} onValueChange={setFilterEstatus}>
          <SelectTrigger className="w-full sm:w-[160px] h-9 bg-slate-50/50 border-slate-200">
            <SelectValue placeholder="Estatus" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="Activo">Activo</SelectItem>
            <SelectItem value="Inactivo">Inactivo</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow className="border-slate-100 hover:bg-transparent">
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Nombre</TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider hidden sm:table-cell">Especialidad</TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">Teléfono</TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Email</TableHead>
                <TableHead className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Estatus</TableHead>
                <TableHead className="w-[100px]">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-32 text-center">
                    <p className="text-sm text-slate-400">No se encontraron técnicos.</p>
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((t) => (
                  <TableRow key={t.id} className="border-slate-50 hover:bg-slate-50/50">
                    <TableCell className="font-medium text-slate-800 text-sm">{t.nombre}</TableCell>
                    <TableCell className="text-slate-600 text-sm hidden sm:table-cell">{t.especialidad}</TableCell>
                    <TableCell className="text-slate-500 text-sm hidden md:table-cell">{t.telefono}</TableCell>
                    <TableCell className="text-slate-500 text-sm hidden lg:table-cell">{t.email}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={`text-xs ${t.estatus === "Activo" ? "bg-emerald-50 text-emerald-600 border-emerald-200" : "bg-slate-50 text-slate-400 border-slate-200"}`}
                      >
                        {t.estatus === "Activo" ? <UserCheck className="w-3 h-3 mr-1" /> : <UserX className="w-3 h-3 mr-1" />}
                        {t.estatus}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => openEdit(t)}
                          className="p-1.5 rounded-lg hover:bg-emerald-100 text-slate-400 hover:text-emerald-600 transition-colors"
                          aria-label={`Editar ${t.nombre}`}
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => { setDeleteTarget(t); setDeleteOpen(true); }}
                          className="p-1.5 rounded-lg hover:bg-red-100 text-slate-400 hover:text-red-600 transition-colors"
                          aria-label={`Eliminar ${t.nombre}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
        {filtered.length > 0 && (
          <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-400">{filtered.length} técnico(s)</span>
            <Badge variant="secondary" className="text-xs">
              {tecnicos.filter((t) => t.estatus === "Activo").length} activos / {tecnicos.filter((t) => t.estatus === "Inactivo").length} inactivos
            </Badge>
          </div>
        )}
      </div>

      {/* Add Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Agregar Técnico</DialogTitle>
            <DialogDescription>Complete los datos del nuevo técnico.</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-2">
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs text-slate-500">Nombre completo</Label>
              <Input value={addForm.nombre} onChange={(e) => setAddForm({ ...addForm, nombre: e.target.value })} placeholder="Ej. Pedro López" className="bg-slate-50/50 border-slate-200" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs text-slate-500">Especialidad</Label>
              <Select value={addForm.especialidad} onValueChange={(v) => setAddForm({ ...addForm, especialidad: v })}>
                <SelectTrigger className="bg-slate-50/50 border-slate-200"><SelectValue placeholder="Seleccione..." /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Reproducción">Reproducción</SelectItem>
                  <SelectItem value="Nutrición">Nutrición</SelectItem>
                  <SelectItem value="Sanidad">Sanidad</SelectItem>
                  <SelectItem value="Genética">Genética</SelectItem>
                  <SelectItem value="Manejo">Manejo</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <Label className="text-xs text-slate-500">Teléfono</Label>
                <Input value={addForm.telefono} onChange={(e) => setAddForm({ ...addForm, telefono: e.target.value })} placeholder="0412-000-0000" className="bg-slate-50/50 border-slate-200" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className="text-xs text-slate-500">Cédula</Label>
                <Input value={addForm.cedula} onChange={(e) => setAddForm({ ...addForm, cedula: e.target.value })} placeholder="V-00000000" className="bg-slate-50/50 border-slate-200" />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs text-slate-500">Email</Label>
              <Input type="email" value={addForm.email} onChange={(e) => setAddForm({ ...addForm, email: e.target.value })} placeholder="correo@ejemplo.com" className="bg-slate-50/50 border-slate-200" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs text-slate-500">Estatus</Label>
              <Select value={addForm.estatus} onValueChange={(v) => setAddForm({ ...addForm, estatus: v as "Activo" | "Inactivo" })}>
                <SelectTrigger className="bg-slate-50/50 border-slate-200"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Activo">Activo</SelectItem>
                  <SelectItem value="Inactivo">Inactivo</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddOpen(false)} className="rounded-lg border-slate-200">Cancelar</Button>
            <Button onClick={handleAdd} className="rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white">Guardar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Editar Técnico</DialogTitle>
            <DialogDescription>Modifique los datos del técnico.</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-2">
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs text-slate-500">Nombre completo</Label>
              <Input value={editForm.nombre} onChange={(e) => setEditForm({ ...editForm, nombre: e.target.value })} className="bg-slate-50/50 border-slate-200" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs text-slate-500">Especialidad</Label>
              <Select value={editForm.especialidad} onValueChange={(v) => setEditForm({ ...editForm, especialidad: v })}>
                <SelectTrigger className="bg-slate-50/50 border-slate-200"><SelectValue placeholder="Seleccione..." /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Reproducción">Reproducción</SelectItem>
                  <SelectItem value="Nutrición">Nutrición</SelectItem>
                  <SelectItem value="Sanidad">Sanidad</SelectItem>
                  <SelectItem value="Genética">Genética</SelectItem>
                  <SelectItem value="Manejo">Manejo</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <Label className="text-xs text-slate-500">Teléfono</Label>
                <Input value={editForm.telefono} onChange={(e) => setEditForm({ ...editForm, telefono: e.target.value })} className="bg-slate-50/50 border-slate-200" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className="text-xs text-slate-500">Cédula</Label>
                <Input value={editForm.cedula} onChange={(e) => setEditForm({ ...editForm, cedula: e.target.value })} className="bg-slate-50/50 border-slate-200" />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs text-slate-500">Email</Label>
              <Input type="email" value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} className="bg-slate-50/50 border-slate-200" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs text-slate-500">Estatus</Label>
              <Select value={editForm.estatus} onValueChange={(v) => setEditForm({ ...editForm, estatus: v as "Activo" | "Inactivo" })}>
                <SelectTrigger className="bg-slate-50/50 border-slate-200"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Activo">Activo</SelectItem>
                  <SelectItem value="Inactivo">Inactivo</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditOpen(false)} className="rounded-lg border-slate-200">Cancelar</Button>
            <Button onClick={handleEdit} className="rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white">Actualizar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Eliminar Técnico</DialogTitle>
            <DialogDescription>
              ¿Está seguro de que desea eliminar a <strong>{deleteTarget?.nombre}</strong>? Esta acción no se puede deshacer.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setDeleteOpen(false); setDeleteTarget(null); }} className="rounded-lg border-slate-200">Cancelar</Button>
            <Button onClick={handleDelete} className="rounded-lg bg-red-500 hover:bg-red-600 text-white">Eliminar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}