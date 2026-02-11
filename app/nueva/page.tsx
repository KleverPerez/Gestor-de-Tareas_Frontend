"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { crearTarea } from "@/services/api";

export default function Nueva() {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const router = useRouter();

  const guardar = async () => {
    await crearTarea({
      titulo,
      descripcion,
      completada: false,
    });

    router.push("/");
  };

  return (
    <div className="container">
      <h1>➕ Nueva Tarea</h1>

      <input
        placeholder="Título"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
      />

      <textarea
        placeholder="Descripción"
        rows={4}
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
      />

      <button onClick={guardar} className="btn btn-primary">
        Guardar
      </button>
    </div>
  );
}
