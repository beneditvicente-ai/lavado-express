import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { DOCUMENTOS_CLIENTE, DOCUMENTOS_LEGALES, type DocumentoLegal } from "@/lib/legal";

// Registra la aceptacion de los documentos legales JUSTO despues de
// crear la cuenta (signUp). No podemos usar el cliente normal + RLS aca
// porque, si el proyecto exige confirmar el mail, todavia no hay sesion
// en ese momento (auth.uid() seria null). Por eso usa service role.
//
// Para no dejar un agujero donde cualquiera pueda forjar una aceptacion
// a nombre de otro usuario, solo se permite:
//   1. para un usuario que exista de verdad en `usuarios`,
//   2. que se haya creado hace muy poco (ventana de registro),
//   3. y que todavia no tenga NINGUNA aceptacion legal registrada
//      (o sea, solo funciona una vez, en el momento exacto del alta).
const VENTANA_REGISTRO_MS = 10 * 60 * 1000; // 10 minutos

export async function POST(req: Request) {
  const { usuarioId } = await req.json();

  if (!usuarioId || typeof usuarioId !== "string") {
    return NextResponse.json({ error: "Falta usuarioId" }, { status: 400 });
  }

  const admin = createAdminClient();

  const { data: usuario } = await admin
    .from("usuarios")
    .select("id, creado_en")
    .eq("id", usuarioId)
    .single();

  if (!usuario) {
    return NextResponse.json({ error: "Usuario no encontrado" }, { status: 404 });
  }

  const creadoHaceMs = Date.now() - new Date(usuario.creado_en).getTime();
  if (creadoHaceMs > VENTANA_REGISTRO_MS) {
    return NextResponse.json({ error: "Fuera de la ventana de registro" }, { status: 403 });
  }

  const { count: yaAcepto } = await admin
    .from("aceptaciones_legales")
    .select("id", { count: "exact", head: true })
    .eq("usuario_id", usuarioId);

  if (yaAcepto && yaAcepto > 0) {
    return NextResponse.json({ error: "Ya se registró la aceptación" }, { status: 409 });
  }

  const filas = DOCUMENTOS_CLIENTE.map((documento: DocumentoLegal) => ({
    usuario_id: usuarioId,
    documento,
    version: DOCUMENTOS_LEGALES[documento].version,
  }));

  const { error } = await admin.from("aceptaciones_legales").insert(filas);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
