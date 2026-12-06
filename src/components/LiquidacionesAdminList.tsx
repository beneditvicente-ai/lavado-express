"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Fila = {
  lavadorId: string;
  nombre: string;
  aliasPago: string | null;
  pendiente: number;
};

export function LiquidacionesAdminList({ filas }: { filas: Fila[] }) {
  const router = useRouter();
  const [procesando, setProcesando] = useState<string | null>(null);
  const [mensaje, setMensaje] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function marcarLiquidado(lavadorId: string, nombre: string) {
    const confirmar = window.confirm(
      `¿Confirmás que ya le transferiste a ${nombre} lo que le corresponde? Esto marca sus lavados pendientes como pagados.`
    );
    if (!confirmar) return;

    setError(null);
    setMensaje(null);
    setProcesando(lavadorId);

    const supabase = createClient();
    const { data, error } = await supabase.rpc("marcar_liquidado_lavador", {
      p_lavador_id: lavadorId,
    });

    setProcesando(null);

    if (error) {
      setError(error.message);
      return;
    }

    setMensaje(`Marcado: $${Number(data ?? 0).toLocaleString("es-AR")} liquidado a ${nombre}.`);
    router.refresh();
  }

  const conPendiente = filas.filter((f) => f.pendiente > 0);

  if (conPendiente.length === 0) {
    return (
      <div className="border rounded-md p-4">
        <p className="text-sm text-neutral-500">No hay nada pendiente de liquidar por ahora.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {mensaje && <p className="text-sm text-green-600">{mensaje}</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}

      {conPendiente.map((f) => (
        <div key={f.lavadorId} className="border rounded-md p-3 flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium">{f.nombre}</p>
            <p className="text-xs text-neutral-500">
              {f.aliasPago ? `Alias: ${f.aliasPago}` : "⚠️ Todavía no cargó un alias"}
            </p>
            <p className="text-sm font-semibold mt-0.5">${f.pendiente.toLocaleString("es-AR")}</p>
          </div>
          <button
            onClick={() => marcarLiquidado(f.lavadorId, f.nombre)}
            disabled={procesando === f.lavadorId}
            className="bg-neutral-900 text-white rounded-md px-3 py-1.5 text-sm disabled:opacity-50 flex-shrink-0"
          >
            {procesando === f.lavadorId ? "..." : "Marcar liquidado"}
          </button>
        </div>
      ))}
    </div>
  );
}
