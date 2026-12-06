import { requireRol } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { LogoutButton } from "@/components/LogoutButton";
import { SolicitudesAdminList } from "@/components/SolicitudesAdminList";
import { LiquidacionesAdminList } from "@/components/LiquidacionesAdminList";
import { ComisionTiersForm } from "@/components/ComisionTiersForm";
import { LavadoresAdminList } from "@/components/LavadoresAdminList";
import { calcularCategoria } from "@/lib/comision";

export default async function AdminPage() {
  const usuario = await requireRol("admin");
  const supabase = await createClient();

  const { data: comisionTiers } = await supabase
    .from("comision_tiers")
    .select("id, nombre, lavados_min, rating_min, comision_pct, orden")
    .order("orden");

  const { data: lavadoresActivos } = await supabase
    .from("lavadores")
    .select("id, alias_pago")
    .eq("activo", true);

  const idsLavadoresActivos = (lavadoresActivos ?? []).map((l) => l.id);

  const [{ data: nombresLavadores }, { data: pedidosPendientes }] = await Promise.all([
    idsLavadoresActivos.length
      ? supabase.from("usuarios").select("id, nombre, apellido").in("id", idsLavadoresActivos)
      : Promise.resolve({ data: [] as { id: string; nombre: string; apellido: string }[] }),
    idsLavadoresActivos.length
      ? supabase
          .from("pedidos")
          .select("lavador_id, monto_lavador")
          .in("lavador_id", idsLavadoresActivos)
          .in("estado", ["completado", "calificado"])
          .eq("liquidado", false)
      : Promise.resolve({ data: [] as { lavador_id: string; monto_lavador: number }[] }),
  ]);

  const nombrePorLavador = new Map((nombresLavadores ?? []).map((u) => [u.id, `${u.nombre} ${u.apellido}`]));

  const pendientePorLavador = new Map<string, number>();
  for (const p of pedidosPendientes ?? []) {
    pendientePorLavador.set(
      p.lavador_id,
      (pendientePorLavador.get(p.lavador_id) ?? 0) + (p.monto_lavador ?? 0)
    );
  }

  const filasLiquidacion = (lavadoresActivos ?? []).map((l) => ({
    lavadorId: l.id,
    nombre: nombrePorLavador.get(l.id) ?? "—",
    aliasPago: l.alias_pago,
    pendiente: pendientePorLavador.get(l.id) ?? 0,
  }));

  const { data: solicitudes } = await supabase
    .from("solicitudes_lavador")
    .select("id, bio, zona, creado_en, usuario_id, usuario:usuario_id(nombre, apellido, telefono)")
    .eq("estado", "pendiente")
    .order("creado_en", { ascending: true });

  const admin = createAdminClient();
  const usuarioIds = (solicitudes ?? []).map((s) => s.usuario_id);

  // ========== TODOS LOS LAVADORES (activos e inactivos), con actividad ==========
  const { data: todosLosLavadores } = await admin
    .from("lavadores")
    .select(
      "id, activo, verificado, rating_promedio, cantidad_calificaciones, pedidos_completados_count, creado_en"
    )
    .order("creado_en", { ascending: false });

  const idsTodosLavadores = (todosLosLavadores ?? []).map((l) => l.id);

  const [emailsTodos, { data: nombresTodos }, { data: ultimosPedidos }] = await Promise.all([
    Promise.all(
      idsTodosLavadores.map(async (id) => {
        const { data } = await admin.auth.admin.getUserById(id);
        return [id, data.user?.email ?? null] as const;
      })
    ),
    idsTodosLavadores.length
      ? admin.from("usuarios").select("id, nombre, apellido").in("id", idsTodosLavadores)
      : Promise.resolve({ data: [] as { id: string; nombre: string; apellido: string }[] }),
    idsTodosLavadores.length
      ? admin
          .from("pedidos")
          .select("lavador_id, creado_en")
          .in("lavador_id", idsTodosLavadores)
          .order("creado_en", { ascending: false })
      : Promise.resolve({ data: [] as { lavador_id: string; creado_en: string }[] }),
  ]);

  const emailPorLavadorTodos = new Map(emailsTodos);
  const nombrePorLavadorTodos = new Map((nombresTodos ?? []).map((u) => [u.id, `${u.nombre} ${u.apellido}`]));
  const ultimaActividadPorLavador = new Map<string, string>();
  for (const p of ultimosPedidos ?? []) {
    if (!ultimaActividadPorLavador.has(p.lavador_id)) {
      ultimaActividadPorLavador.set(p.lavador_id, p.creado_en);
    }
  }

  const filasLavadores = (todosLosLavadores ?? []).map((l) => {
    const categoria = calcularCategoria(
      comisionTiers ?? [],
      l.pedidos_completados_count,
      l.rating_promedio
    );
    return {
      id: l.id,
      nombre: nombrePorLavadorTodos.get(l.id) ?? "—",
      email: emailPorLavadorTodos.get(l.id) ?? null,
      activo: l.activo,
      verificado: l.verificado,
      ratingPromedio: l.rating_promedio,
      cantidadCalificaciones: l.cantidad_calificaciones,
      pedidosCompletados: l.pedidos_completados_count,
      categoria: categoria?.nombre ?? "—",
      comisionPct: categoria?.comision_pct ?? null,
      ultimaActividad: ultimaActividadPorLavador.get(l.id) ?? null,
    };
  });

  const [
    emails,
    { data: fotos },
    { data: companeros },
    { data: precios },
    { data: zonasElegidas },
    { data: zonasDisponibles },
  ] = await Promise.all([
    Promise.all(
      usuarioIds.map(async (id) => {
        const { data } = await admin.auth.admin.getUserById(id);
        return [id, data.user?.email ?? null] as const;
      })
    ),
    usuarioIds.length
      ? admin.from("lavador_fotos").select("lavador_id, tipo, storage_path").in("lavador_id", usuarioIds)
      : { data: [] },
    usuarioIds.length
      ? admin.from("lavador_companeros").select("lavador_id, nombre").in("lavador_id", usuarioIds)
      : { data: [] },
    usuarioIds.length
      ? admin
          .from("lavador_precios_vehiculo")
          .select("lavador_id, tipo_vehiculo, precio")
          .in("lavador_id", usuarioIds)
      : { data: [] },
    usuarioIds.length
      ? admin.from("lavador_zonas").select("lavador_id, zona_id").in("lavador_id", usuarioIds)
      : { data: [] },
    admin.from("zonas_disponibles").select("id, nombre"),
  ]);

  const emailPorId = new Map(emails);
  const nombreZonaPorId = new Map((zonasDisponibles ?? []).map((z) => [z.id, z.nombre]));

  const solicitudesCompletas = (solicitudes ?? []).map((s) => ({
    ...s,
    email: emailPorId.get(s.usuario_id) ?? null,
    fotos: (fotos ?? [])
      .filter((f) => f.lavador_id === s.usuario_id)
      .map((f) => ({
        tipo: f.tipo,
        url: admin.storage.from("lavador-fotos").getPublicUrl(f.storage_path).data.publicUrl,
      })),
    companeros: (companeros ?? []).filter((c) => c.lavador_id === s.usuario_id).map((c) => c.nombre),
    precios: (precios ?? [])
      .filter((p) => p.lavador_id === s.usuario_id)
      .map((p) => ({
        servicio: p.tipo_vehiculo,
        precio: p.precio,
      })),
    zonas: (zonasElegidas ?? [])
      .filter((z) => z.lavador_id === s.usuario_id)
      .map((z) => nombreZonaPorId.get(z.zona_id) ?? "?"),
  }));

  return (
    <main className="flex-1 max-w-2xl mx-auto w-full p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Panel admin</h1>
        <LogoutButton />
      </div>

      <section className="space-y-3">
        <ComisionTiersForm tiersIniciales={comisionTiers ?? []} />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">Todos los lavadores</h2>
        <LavadoresAdminList filas={filasLavadores} />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">Liquidaciones pendientes</h2>
        <p className="text-sm text-neutral-500">
          Lo que cada lavador tiene acumulado de lavados ya completados. La transferencia todavía
          se hace a mano, a su alias — acá solo lo marcás como pagado después de transferirle.
        </p>
        <LiquidacionesAdminList filas={filasLiquidacion} />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">Postulaciones de lavadores</h2>
        <SolicitudesAdminList solicitudes={solicitudesCompletas as never} />
      </section>
    </main>
  );
}
