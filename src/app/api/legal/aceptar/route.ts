import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { DOCUMENTOS_LEGALES, type DocumentoLegal } from "@/lib/legal";

// Registra la aceptacion de uno o varios documentos para el usuario YA
// logueado (se usa tanto para la postulacion de lavador -- acuerdo de
// prestacion independiente -- como para el gate que pide re-aceptar
// cuando cambia la version de un documento ya aceptado).
export async function POST(req: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "No autenticado" }, { status: 401 });
  }

  const { documentos } = await req.json();

  if (!Array.isArray(documentos) || documentos.length === 0) {
    return NextResponse.json({ error: "Faltan documentos" }, { status: 400 });
  }

  const documentosValidos = documentos.filter(
    (d): d is DocumentoLegal => typeof d === "string" && d in DOCUMENTOS_LEGALES
  );

  if (documentosValidos.length !== documentos.length) {
    return NextResponse.json({ error: "Documento desconocido" }, { status: 400 });
  }

  const admin = createAdminClient();

  const filas = documentosValidos.map((documento) => ({
    usuario_id: user.id,
    documento,
    version: DOCUMENTOS_LEGALES[documento].version,
  }));

  const { error } = await admin.from("aceptaciones_legales").insert(filas);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
