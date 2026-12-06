import { AceptarPendientes } from "@/components/AceptarPendientes";
import { getUsuarioActual } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { obtenerDocumentosPendientes, DOCUMENTOS_CLIENTE, DOCUMENTOS_LAVADOR } from "@/lib/legal";

const DOCUMENTOS_REQUERIDOS_LAVADOR = [...DOCUMENTOS_CLIENTE, ...DOCUMENTOS_LAVADOR];

// Mismo gate que en /cliente, pero envolviendo TODA la seccion de
// lavador (Mis turnos, Express, Precios, Zonas, etc.) -- no solo el
// inicio -- asi es literalmente lo primero que ve un lavador recien
// aprobado, sin importar por que pantalla intente entrar primero.
export default async function LavadorLayout({ children }: { children: React.ReactNode }) {
  const usuario = await getUsuarioActual();

  if (usuario) {
    const supabase = await createClient();
    const pendientes = await obtenerDocumentosPendientes(
      supabase,
      usuario.id,
      DOCUMENTOS_REQUERIDOS_LAVADOR
    );
    if (pendientes.length > 0) {
      return <AceptarPendientes pendientes={pendientes} />;
    }
  }

  return <>{children}</>;
}
