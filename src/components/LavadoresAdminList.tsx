type Fila = {
  id: string;
  nombre: string;
  email: string | null;
  activo: boolean;
  verificado: boolean;
  ratingPromedio: number;
  cantidadCalificaciones: number;
  pedidosCompletados: number;
  categoria: string;
  comisionPct: number | null;
  ultimaActividad: string | null;
};

export function LavadoresAdminList({ filas }: { filas: Fila[] }) {
  if (filas.length === 0) {
    return <p className="text-sm text-neutral-500">Todavía no hay ningún lavador dado de alta.</p>;
  }

  return (
    <div className="space-y-2">
      {filas.map((f) => (
        <div key={f.id} className="border rounded-md p-3 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <p className="font-medium text-sm">{f.nombre}</p>
            <div className="flex gap-1">
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  f.activo ? "bg-green-100 text-green-700" : "bg-neutral-200 text-neutral-500"
                }`}
              >
                {f.activo ? "Activo" : "Inactivo"}
              </span>
              {!f.verificado && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                  Sin verificar
                </span>
              )}
            </div>
          </div>
          <p className="text-xs text-neutral-500">{f.email ?? "—"}</p>
          <p className="text-xs text-neutral-500">
            Categoría <strong>{f.categoria}</strong>
            {f.comisionPct != null && ` (${f.comisionPct}% comisión)`} · rating{" "}
            {f.ratingPromedio.toFixed(2)} ({f.cantidadCalificaciones}) · {f.pedidosCompletados} lavados
            completados
          </p>
          <p className="text-xs text-neutral-400">
            Última actividad:{" "}
            {f.ultimaActividad
              ? new Date(f.ultimaActividad).toLocaleDateString("es-AR", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })
              : "sin pedidos todavía"}
          </p>
        </div>
      ))}
    </div>
  );
}
