"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function AliasPagoForm({
  lavadorId,
  aliasInicial,
}: {
  lavadorId: string;
  aliasInicial: string | null;
}) {
  const router = useRouter();
  const [alias, setAlias] = useState(aliasInicial ?? "");
  const [error, setError] = useState<string | null>(null);
  const [guardando, setGuardando] = useState(false);
  const [guardado, setGuardado] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setGuardado(false);
    setGuardando(true);

    const supabase = createClient();
    const { error } = await supabase
      .from("lavadores")
      .update({ alias_pago: alias.trim() || null })
      .eq("id", lavadorId);

    setGuardando(false);

    if (error) {
      setError(error.message);
      return;
    }

    setGuardado(true);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="border rounded-md p-4 space-y-3">
      <h2 className="font-medium">Alias para que te paguen</h2>
      <p className="text-sm text-neutral-500">
        Cargá tu alias o CBU/CVU de Mercado Pago o de tu banco. Por ahora, el admin te transfiere
        a mano lo que te corresponde de cada lavado a este alias — todavía no es automático.
      </p>

      <div className="space-y-1">
        <label className="text-sm font-medium">Alias / CBU / CVU</label>
        <input
          value={alias}
          onChange={(e) => setAlias(e.target.value)}
          placeholder="ej: javier.lavados.mp"
          className="w-full border rounded-md px-3 py-2"
        />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
      {guardado && !error && <p className="text-sm text-green-600">Guardado.</p>}

      <button
        type="submit"
        disabled={guardando}
        className="bg-neutral-900 text-white rounded-md px-4 py-2 disabled:opacity-50"
      >
        {guardando ? "Guardando..." : "Guardar alias"}
      </button>
    </form>
  );
}
