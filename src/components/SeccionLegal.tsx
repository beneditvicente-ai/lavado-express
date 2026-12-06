import { createClient } from "@/lib/supabase/server";
import { DOCUMENTOS_LEGALES, type DocumentoLegal } from "@/lib/legal";

function formatearFecha(iso: string) {
  return new Date(iso).toLocaleDateString("es-AR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// Lista, para los documentos que correspondan al rol, cuando fue la
// ULTIMA vez que el usuario acepto cada uno (y que version). Es la
// "seccion legal dentro del perfil" -- acceso permanente a lo que
// aceptaste, con fecha y version, ademas del link para releerlo.
export async function SeccionLegal({
  usuarioId,
  documentos,
}: {
  usuarioId: string;
  documentos: DocumentoLegal[];
}) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("aceptaciones_legales")
    .select("documento, version, aceptado_en")
    .eq("usuario_id", usuarioId)
    .in("documento", documentos)
    .order("aceptado_en", { ascending: false });

  const ultimaAceptacion = new Map<string, { version: string; aceptado_en: string }>();
  for (const fila of data ?? []) {
    if (!ultimaAceptacion.has(fila.documento)) {
      ultimaAceptacion.set(fila.documento, fila);
    }
  }

  return (
    <div className="border border-border rounded-2xl p-4 space-y-1 bg-surface">
      <h2 className="font-semibold text-foreground mb-1">Legal</h2>
      {documentos.map((doc) => {
        const info = DOCUMENTOS_LEGALES[doc];
        const aceptacion = ultimaAceptacion.get(doc);
        return (
          <a
            key={doc}
            href={info.ruta}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 py-2 border-t border-border first:border-t-0 text-sm"
          >
            <span className="text-foreground underline">{info.titulo}</span>
            <span className="text-foreground-muted text-xs flex-shrink-0">
              {aceptacion
                ? `Aceptado ${formatearFecha(aceptacion.aceptado_en)} (v${aceptacion.version})`
                : "Pendiente"}
            </span>
          </a>
        );
      })}
    </div>
  );
}
