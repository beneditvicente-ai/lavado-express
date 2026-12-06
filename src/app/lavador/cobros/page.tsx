import { requireRol } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { VolverAPerfil } from "@/components/VolverAPerfil";
import { AliasPagoForm } from "@/components/AliasPagoForm";

export default async function CobrosLavadorPage() {
  const usuario = await requireRol("lavador");
  const supabase = await createClient();

  const [{ data: lavador }, { data: pendientes }, { data: liquidados }] = await Promise.all([
    supabase.from("lavadores").select("alias_pago").eq("id", usuario.id).single(),
    supabase
      .from("pedidos")
      .select("monto_lavador")
      .eq("lavador_id", usuario.id)
      .in("estado", ["completado", "calificado"])
      .eq("liquidado", false),
    supabase
      .from("pedidos")
      .select("monto_lavador, liquidado_en")
      .eq("lavador_id", usuario.id)
      .eq("liquidado", true)
      .order("liquidado_en", { ascending: false }),
  ]);

  const totalPendiente = (pendientes ?? []).reduce((acc, p) => acc + (p.monto_lavador ?? 0), 0);

  // agrupamos lo ya liquidado por fecha de pago (todo lo que el admin
  // marco en una misma tanda cae el mismo dia)
  const liquidacionesPorFecha = new Map<string, number>();
  for (const p of liquidados ?? []) {
    if (!p.liquidado_en) continue;
    const fecha = p.liquidado_en.slice(0, 10);
    liquidacionesPorFecha.set(fecha, (liquidacionesPorFecha.get(fecha) ?? 0) + (p.monto_lavador ?? 0));
  }

  return (
    <main className="flex-1 max-w-2xl mx-auto w-full p-6 space-y-6">
      <VolverAPerfil />
      <h1 className="text-2xl font-semibold">Cobros</h1>

      <div className="border rounded-md p-4 bg-neutral-50">
        <p className="text-sm text-neutral-500">Pendiente de cobrar</p>
        <p className="text-2xl font-semibold mt-1">
          ${totalPendiente.toLocaleString("es-AR", { minimumFractionDigits: 2 })}
        </p>
        <p className="text-xs text-neutral-500 mt-1">
          Suma de todos los lavados ya completados que todavía no te transfirieron.
        </p>
      </div>

      <AliasPagoForm lavadorId={usuario.id} aliasInicial={lavador?.alias_pago ?? null} />

      {liquidacionesPorFecha.size > 0 && (
        <div className="border rounded-md p-4 space-y-2">
          <h2 className="font-medium">Historial de pagos recibidos</h2>
          {[...liquidacionesPorFecha.entries()].map(([fecha, monto]) => (
            <div key={fecha} className="flex items-center justify-between text-sm border-t pt-2">
              <span className="text-neutral-500">
                {new Date(fecha).toLocaleDateString("es-AR", { day: "numeric", month: "short", year: "numeric" })}
              </span>
              <span className="font-medium">${monto.toLocaleString("es-AR", { minimumFractionDigits: 2 })}</span>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
