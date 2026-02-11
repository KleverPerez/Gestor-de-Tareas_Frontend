"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { obtenerTareas, eliminarTarea } from "@/services/api";
import { Tarea } from "@/types/tarea";

export default function Home() {
  const [tareas, setTareas] = useState<Tarea[]>([]);

  useEffect(() => {
    const cargar = async () => {
      const data = await obtenerTareas();
      setTareas(data);
    };
    cargar();
  }, []);

  const borrar = async (id: number) => {
    await eliminarTarea(id);
    setTareas(await obtenerTareas());
  };

  return (
    <div className="container">
      <h1>📋 Gestor de Tareas</h1>

      <div style={{ marginBottom: "20px", textAlign: "center" }}>
        <Link href="/nueva" className="btn btn-primary">
          ➕ Nueva Tarea
        </Link>
      </div>

      {tareas.length === 0 && (
        <p style={{ textAlign: "center", opacity: 0.7 }}>
          No hay tareas registradas
        </p>
      )}

      {tareas.map((t) => (
        <div key={t.id} className="card">
          <div className="card-title">{t.titulo}</div>
          <div className="card-desc">{t.descripcion}</div>

          <div className="card-actions">
            <Link
              href={`/editar/${t.id}`}
              className="btn btn-secondary"
            >
              ✏ Editar
            </Link>

            <button
              onClick={() => borrar(t.id)}
              className="btn btn-danger"
            >
              🗑 Eliminar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
