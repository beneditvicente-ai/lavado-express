"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Tier = {
  id: string;
  nombre: string;
  lavados_min: number;
  rating_min: number;
  comision_pct: number;
  orden: number;
};

export function ComisionTiersForm({ tiersIniciales }: { tiersIniciales: Tier[] }) {
  const router = useRouter();
  const [tiers, setTiers] = useState(tiersIniciales);
  const [guardando, setGuardando] = useState(false);
  const [guardado, setGuardado] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function actualizarCampo(id: string, campo: "lavados_min" | "rating_min" | "comision_pct", valor: string) {
    setTiers((prev) =>
      prev.map((t) => (t.id === id ? { ...t, [campo]: valor === "" ? 0 : Number(valor) } : t))
    );
  }

  async function guardar() {
    setError(null);
    setGuardado(false);
    setGuardando(true);

    const supabase = createClient();
    const resultados = await Promise.all(
      tiers.map((t) =>
        supabase
          .from("comision_tiers")
          .update({
            lavados_min: t.lavados_min,
            rating_min: t.rating_min,
            comision_pct: t.comision_pct,
          })
          .eq("id", t.id)
      )
    );

    setGuardando(false);

    const primerError = resultados.find((r) => r.error)?.error;
    if (primerError) {
      setError(primerError.message);
      return;
    }

    setGuardado(true);
    router.refresh();
  }

  return (
    <div className="border rounded-md p-4 space-y-3">
      <h2 className="font-medium">Comisiones por categoría</h2>
      <p className="text-sm text-neutral-500">
        Un lavador entra en la primera categoría (de arriba hacia abajo) que cumpla, según sus
        lavados completados y su rating promedio.
      </p>

      <div className="space-y-2">
        {tiers.map((t) => (
          <div key={t.id} className="border rounded-md p-3 space-y-2">
            <p className="font-medium text-sm">{t.nombre}</p>
            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1">
                <label className="text-xs text-neutral-500">Lavados mín.</label>
                <input
                  type="number"
                  min={0}
                  value={t.lavados_min}
                  onChange={(e) => actualizarCampo(t.id, "lavados_min", e.target.value)}
                  className="w-full border rounded-md px-2 py-1.5 text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-neutral-500">Rating mín.</label>
                <input
                  type="number"
                  min={0}
                  max={5}
                  step="0.1"
                  value={t.rating_min}
                  onChange={(e) => actualizarCampo(t.id, "rating_min", e.target.value)}
                  className="w-full border rounded-md px-2 py-1.5 text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-neutral-500">Comisión %</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  step="0.1"
                  value={t.comision_pct}
                  onChange={(e) => actualizarCampo(t.id, "comision_pct", e.target.value)}
                  className="w-full border rounded-md px-2 py-1.5 text-sm"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
      {guardado && !error && <p className="text-sm text-green-600">Guardado.</p>}

      <button
        onClick={guardar}
        disabled={guardando}
        className="bg-neutral-900 text-white rounded-md px-4 py-2 text-sm disabled:opacity-50"
      >
        {guardando ? "Guardando..." : "Guardar cambios"}
      </button>
    </div>
  );
}
