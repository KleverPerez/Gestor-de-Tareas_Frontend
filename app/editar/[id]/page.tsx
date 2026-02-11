"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { obtenerTarea, actualizarTarea } from "@/services/api";

export default function Editar() {
  const { id } = useParams();
  const router = useRouter();

  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");

  useEffect(() => {
    const cargar = async () => {
      if (!id) return;
      const data = await obtenerTarea(Number(id));
      setTitulo(data.titulo);
      setDescripcion(data.descripcion);
    };
    cargar();
  }, [id]);

  const actualizar = async () => {
    await actualizarTarea(Number(id), {
      titulo,
      descripcion,
      completada: false,
    });

    router.push("/");
  };

  return (
    <div className="container">
      <h1>✏ Editar Tarea</h1>

      <input
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
      />

      <textarea
        rows={4}
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
      />

      <button onClick={actualizar} className="btn btn-primary">
        Actualizar
      </button>
    </div>
  );
}
