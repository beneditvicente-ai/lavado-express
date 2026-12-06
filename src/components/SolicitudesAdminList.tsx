"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";

type Solicitud = {
  id: string;
  bio: string | null;
  zona: string | null;
  creado_en: string;
  email: string | null;
  usuario: { nombre: string; apellido: string; telefono: string | null } | null;
  fotos: { tipo: string; url: string }[];
  companeros: string[];
  precios: { servicio: string; precio: number }[];
  zonas: string[];
};

export function SolicitudesAdminList({ solicitudes }: { solicitudes: Solicitud[] }) {
  const router = useRouter();
  const [procesando, setProcesando] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fotoAmpliada, setFotoAmpliada] = useState<{ url: string; tipo: string } | null>(null);

  async function aprobar(id: string) {
    setError(null);
    setProcesando(id);
    const supabase = createClient();
    const { error } = await supabase.rpc("aprobar_solicitud_lavador", {
      p_solicitud_id: id,
    });
    setProcesando(null);
    if (error) return setError(error.message);
    router.refresh();
  }

  async function rechazar(id: string) {
    const motivo = window.prompt("Motivo del rechazo (opcional):") ?? "";
    setError(null);
    setProcesando(id);
    const supabase = createClient();
    const { error } = await supabase.rpc("rechazar_solicitud_lavador", {
      p_solicitud_id: id,
      p_motivo: motivo,
    });
    setProcesando(null);
    if (error) return setError(error.message);
    router.refresh();
  }

  if (solicitudes.length === 0) {
    return <p className="text-neutral-500">No hay postulaciones pendientes.</p>;
  }

  return (
    <div className="space-y-3">
      {error && <p className="text-sm text-red-600">{error}</p>}
      {solicitudes.map((s) => (
        <div key={s.id} className="border rounded-md p-4 space-y-2">
          <p className="font-medium">
            {s.usuario?.nombre} {s.usuario?.apellido}
          </p>
          <p className="text-sm text-neutral-600">{s.bio}</p>
          <p className="text-sm text-neutral-500">Zona (texto): {s.zona}</p>
          <p className="text-sm text-neutral-500">
            Contacto: {s.usuario?.telefono || "—"} · {s.email || "—"}
          </p>

          {s.fotos.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {s.fotos.map((f, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setFotoAmpliada(f)}
                  className="block"
                  aria-label={`Ampliar foto de ${f.tipo}`}
                >
                  <Image
                    src={f.url}
                    alt={f.tipo}
                    title={f.tipo}
                    width={56}
                    height={56}
                    className="w-14 h-14 object-cover rounded-md border hover:opacity-80 transition-opacity"
                  />
                </button>
              ))}
            </div>
          )}

          {s.companeros.length > 0 && (
            <p className="text-sm text-neutral-500">Equipo: {s.companeros.join(", ")}</p>
          )}

          {s.precios.length > 0 && (
            <p className="text-sm text-neutral-500">
              Precios: {s.precios.map((p) => `${p.servicio} $${p.precio.toLocaleString("es-AR")}`).join(" · ")}
            </p>
          )}

          {s.zonas.length > 0 && (
            <p className="text-sm text-neutral-500">Zonas de cobertura: {s.zonas.join(", ")}</p>
          )}

          <p className="text-xs text-neutral-400">
            {new Date(s.creado_en).toLocaleDateString("es-AR")}
          </p>
          <div className="flex gap-2 pt-2">
            <button
              onClick={() => aprobar(s.id)}
              disabled={procesando === s.id}
              className="bg-neutral-900 text-white rounded-md px-3 py-1.5 text-sm disabled:opacity-50"
            >
              Aprobar
            </button>
            <button
              onClick={() => rechazar(s.id)}
              disabled={procesando === s.id}
              className="border rounded-md px-3 py-1.5 text-sm disabled:opacity-50"
            >
              Rechazar
            </button>
          </div>
        </div>
      ))}

      {fotoAmpliada && (
        <div
          onClick={() => setFotoAmpliada(null)}
          className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4 cursor-zoom-out"
        >
          <button
            onClick={() => setFotoAmpliada(null)}
            aria-label="Cerrar"
            className="absolute top-4 right-4 text-white text-3xl leading-none w-10 h-10 flex items-center justify-center"
          >
            ×
          </button>
          <p className="absolute top-5 left-4 text-white text-sm capitalize">{fotoAmpliada.tipo}</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={fotoAmpliada.url}
            alt={fotoAmpliada.tipo}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-full object-contain rounded-md cursor-default"
          />
        </div>
      )}
    </div>
  );
}
