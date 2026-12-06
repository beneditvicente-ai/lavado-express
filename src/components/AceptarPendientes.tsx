"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { DocumentoLegal } from "@/lib/legal";

type Pendiente = { documento: DocumentoLegal; titulo: string; ruta: string; version: string };

// Pantalla bloqueante: se muestra en vez del resto de la app cuando el
// usuario tiene algun documento legal sin aceptar (nunca lo acepto, o lo
// acepto en una version vieja porque cambio). No deja pasar hasta que
// tilda todos los checkboxes y confirma.
export function AceptarPendientes({ pendientes }: { pendientes: Pendiente[] }) {
  const router = useRouter();
  const [marcados, setMarcados] = useState<Set<string>>(new Set());
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const todosMarcados = pendientes.every((p) => marcados.has(p.documento));

  async function continuar() {
    setError(null);
    setEnviando(true);
    const res = await fetch("/api/legal/aceptar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ documentos: pendientes.map((p) => p.documento) }),
    });
    setEnviando(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "No se pudo registrar la aceptación");
      return;
    }

    router.refresh();
  }

  return (
    <main className="flex-1 max-w-md mx-auto w-full p-6 flex flex-col justify-center space-y-4 min-h-[70vh]">
      <h1 className="text-xl font-semibold text-foreground">Actualizamos nuestros términos</h1>
      <p className="text-sm text-foreground-muted">
        Para seguir usando Lavado Express, revisá y aceptá los siguientes documentos actualizados.
      </p>

      <div className="space-y-2">
        {pendientes.map((p) => (
          <label
            key={p.documento}
            className="flex items-start gap-2 text-sm border border-border rounded-xl p-3 bg-surface-raised"
          >
            <input
              type="checkbox"
              checked={marcados.has(p.documento)}
              onChange={() =>
                setMarcados((prev) => {
                  const next = new Set(prev);
                  if (next.has(p.documento)) next.delete(p.documento);
                  else next.add(p.documento);
                  return next;
                })
              }
              className="mt-0.5"
            />
            <span className="text-foreground">
              Leí y acepto{" "}
              <a href={p.ruta} target="_blank" rel="noopener noreferrer" className="underline">
                {p.titulo}
              </a>
            </span>
          </label>
        ))}
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <button
        onClick={continuar}
        disabled={!todosMarcados || enviando}
        className="w-full bg-accent text-accent-foreground rounded-full px-6 py-3 font-semibold disabled:opacity-50"
      >
        {enviando ? "Guardando..." : "Aceptar y continuar"}
      </button>
    </main>
  );
}
