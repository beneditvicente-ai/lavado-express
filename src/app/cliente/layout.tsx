import { ClienteBottomNav } from "@/components/ClienteBottomNav";
import { AceptarPendientes } from "@/components/AceptarPendientes";
import { getUsuarioActual } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { obtenerDocumentosPendientes, DOCUMENTOS_CLIENTE } from "@/lib/legal";

// El gate de terminos vive aca (y no solo en /cliente/page.tsx) para que
// bloquee TODA la seccion -- si no, alguien podia saltear la pantalla de
// aceptacion tocando "Actividad" o "Cuenta" en el nav de abajo antes de
// aceptar nada.
export default async function ClienteLayout({ children }: { children: React.ReactNode }) {
  const usuario = await getUsuarioActual();

  if (usuario) {
    const supabase = await createClient();
    const pendientes = await obtenerDocumentosPendientes(supabase, usuario.id, DOCUMENTOS_CLIENTE);
    if (pendientes.length > 0) {
      return <AceptarPendientes pendientes={pendientes} />;
    }
  }

  return (
    <>
      <div className="flex-1 flex flex-col pb-24">{children}</div>
      <ClienteBottomNav />
    </>
  );
}
