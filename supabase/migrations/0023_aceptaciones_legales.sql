-- ========================================================================
-- Registro de aceptacion de documentos legales (terminos, privacidad,
-- politicas especificas). Tabla de solo-insercion (igual que
-- pedido_eventos): cada fila es un hecho historico -- "este usuario
-- acepto esta version de este documento en este momento" -- y nunca se
-- edita ni se borra. Si un documento cambia de version, el usuario que ya
-- habia aceptado la version vieja queda con esa fila vieja (historial),
-- y la app le vuelve a pedir que acepte la version nueva (ver
-- obtenerDocumentosPendientes en src/lib/legal.ts).
-- ========================================================================
create table aceptaciones_legales (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references usuarios(id) on delete cascade,
  documento text not null,
  version text not null,
  aceptado_en timestamptz not null default now()
);

create index idx_aceptaciones_legales_usuario on aceptaciones_legales(usuario_id, documento, aceptado_en desc);

alter table aceptaciones_legales enable row level security;

create policy "aceptaciones_legales_select_propio_o_admin" on aceptaciones_legales
  for select using (usuario_id = auth.uid() or is_admin());

create policy "aceptaciones_legales_insert_propio" on aceptaciones_legales
  for insert with check (usuario_id = auth.uid());
-- sin update/delete: es un registro de auditoria inmutable. El insert
-- durante el registro (antes de confirmar el mail, cuando todavia no hay
-- sesion) se hace con service role desde /api/legal/aceptar-registro.
