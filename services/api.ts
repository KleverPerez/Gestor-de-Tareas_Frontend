import { Tarea } from "@/types/tarea";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

if (!API_URL) {
  throw new Error("NEXT_PUBLIC_API_URL no está definida");
}

export async function obtenerTareas(): Promise<Tarea[]> {
  const res = await fetch(`${API_URL}/api/tareas/`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Error al obtener tareas");
  }

  return res.json();
}

export async function obtenerTarea(id: number): Promise<Tarea> {
  const res = await fetch(`${API_URL}/api/tareas/${id}/`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Error al obtener la tarea");
  }

  return res.json();
}

export async function crearTarea(data: Omit<Tarea, "id">): Promise<Tarea> {
  const res = await fetch(`${API_URL}/api/tareas/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Error al crear la tarea");
  }

  return res.json();
}

export async function actualizarTarea(
  id: number,
  data: Omit<Tarea, "id">
): Promise<Tarea> {
  const res = await fetch(`${API_URL}/api/tareas/${id}/`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Error al actualizar la tarea");
  }

  return res.json();
}

export async function eliminarTarea(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/api/tareas/${id}/`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Error al eliminar la tarea");
  }
}
