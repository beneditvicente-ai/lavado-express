import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "./types";

// persistSession/autoRefreshToken ya son el default de @supabase/ssr,
// pero los dejamos explicitos a proposito: si alguien cambia esto sin
// querer, que sea un diff visible, no un detalle implicito -- es lo que
// mantiene la sesion iniciada entre visitas (el refresh token no vence
// por tiempo, solo si el usuario cierra sesion o si el proyecto lo
// revoca desde el dashboard de Supabase).
export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }
  );
}
