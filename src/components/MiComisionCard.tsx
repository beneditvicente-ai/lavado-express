import { calcularCategoria, type ComisionTier } from "@/lib/comision";

export function MiComisionCard({
  tiers,
  pedidosCompletados,
  ratingPromedio,
}: {
  tiers: ComisionTier[];
  pedidosCompletados: number;
  ratingPromedio: number;
}) {
  const ordenados = [...tiers].sort((a, b) => a.orden - b.orden);
  const actual = calcularCategoria(tiers, pedidosCompletados, ratingPromedio);

  return (
    <div className="border rounded-md p-4 space-y-3">
      <div>
        <h2 className="font-medium">Tu comisión</h2>
        <p className="text-sm text-neutral-500">
          Categoría <strong>{actual?.nombre ?? "—"}</strong> · pagás{" "}
          <strong>{actual?.comision_pct ?? "—"}%</strong> de comisión · {pedidosCompletados} lavados
          completados · rating {ratingPromedio.toFixed(2)}
        </p>
      </div>

      <div className="space-y-1.5">
        {ordenados.map((t) => {
          const esActual = actual?.id === t.id;
          return (
            <div
              key={t.id}
              className={`flex items-center justify-between text-sm rounded-md px-3 py-2 ${
                esActual ? "bg-neutral-900 text-white" : "border"
              }`}
            >
              <span className="font-medium">{t.nombre}</span>
              <span className={esActual ? "text-neutral-300" : "text-neutral-500"}>
                {t.lavados_min}+ lavados · rating {t.rating_min.toFixed(1)}+
              </span>
              <span className="font-semibold">{t.comision_pct}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
