// Registro central de los documentos legales de la app. Cambiar la
// `version` de un documento (usar la fecha del cambio, formato
// AAAA-MM-DD) es lo que dispara que todo usuario que ya lo habia
// aceptado tenga que volver a aceptarlo -- no hace falta tocar nada mas.
export type DocumentoLegal =
  | "terminos_generales"
  | "terminos_cliente"
  | "terminos_lavador"
  | "privacidad"
  | "cancelaciones"
  | "incidentes";

type InfoDocumento = { titulo: string; ruta: string; version: string };

export const DOCUMENTOS_LEGALES: Record<DocumentoLegal, InfoDocumento> = {
  terminos_generales: {
    titulo: "Términos y condiciones generales",
    ruta: "/terminos",
    version: "2026-12-06",
  },
  terminos_cliente: {
    titulo: "Términos y condiciones para clientes",
    ruta: "/legal/clientes",
    version: "2026-12-06",
  },
  terminos_lavador: {
    titulo: "Acuerdo de prestación independiente para lavadores",
    ruta: "/legal/lavadores",
    version: "2026-12-06",
  },
  privacidad: {
    titulo: "Política de privacidad",
    ruta: "/privacidad",
    version: "2026-12-06",
  },
  cancelaciones: {
    titulo: "Política de cancelaciones y reembolsos",
    ruta: "/legal/cancelaciones",
    version: "2026-12-06",
  },
  incidentes: {
    titulo: "Política de reclamos, robos, daños e incidentes",
    ruta: "/legal/incidentes",
    version: "2026-12-06",
  },
};

// Documentos que acepta CUALQUIER usuario al registrarse (toda cuenta
// arranca siendo cliente). El acuerdo de lavador se acepta aparte, recien
// cuando esa persona se postula a trabajar.
export const DOCUMENTOS_CLIENTE: DocumentoLegal[] = [
  "terminos_generales",
  "terminos_cliente",
  "privacidad",
  "cancelaciones",
  "incidentes",
];

export const DOCUMENTOS_LAVADOR: DocumentoLegal[] = ["terminos_lavador"];

// Para una lista de documentos requeridos, devuelve los que el usuario
// NUNCA acepto o acepto en una version vieja (comparando contra la
// version actual en DOCUMENTOS_LEGALES). El tipo del cliente de supabase
// queda sin tipar (igual que el resto de la app: Database = any en
// src/lib/supabase/types.ts) para no pelear con el tipado del query
// builder encadenado.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function obtenerDocumentosPendientes(
  supabase: any,
  usuarioId: string,
  requeridos: DocumentoLegal[]
) {
  const { data } = await supabase
    .from("aceptaciones_legales")
    .select("documento, version")
    .eq("usuario_id", usuarioId)
    .in("documento", requeridos)
    .order("aceptado_en", { ascending: false });

  const ultimaVersionAceptada = new Map<string, string>();
  for (const fila of data ?? []) {
    if (!ultimaVersionAceptada.has(fila.documento)) {
      ultimaVersionAceptada.set(fila.documento, fila.version);
    }
  }

  return requeridos
    .filter((doc) => ultimaVersionAceptada.get(doc) !== DOCUMENTOS_LEGALES[doc].version)
    .map((doc) => ({ documento: doc as DocumentoLegal, ...DOCUMENTOS_LEGALES[doc] }));
}
