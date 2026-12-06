-- ========================================================================
-- Primer paso del sistema de liquidacion real a lavadores. Hoy el pago
-- del cliente entra integro a la cuenta de Mercado Pago de la
-- plataforma; monto_lavador es solo un numero calculado, nadie se lo
-- transfiere automaticamente al lavador todavia. Esta migracion agrega
-- lo minimo para que:
--   1. el lavador cargue el alias/CBU donde quiere que le paguen,
--   2. el admin vea cuanto le debe a cada lavador y lo marque como
--      pagado despues de transferirselo A MANO (todavia no hay
--      integracion con la API de pagos de Mercado Pago para que la
--      transferencia salga sola).
-- ========================================================================
alter table lavadores add column alias_pago text;

alter table pedidos add column liquidado boolean not null default false;
alter table pedidos add column liquidado_en timestamptz;

-- el lavador ya puede actualizar su propia fila (policy
-- lavadores_update_propio_o_admin existente), asi que alias_pago queda
-- cubierto sin tocar RLS.

-- ========== MARCAR LIQUIDADO (transaccional, solo admin) ==========
-- Mismo patron que aprobar_solicitud_lavador: security definer + chequeo
-- de is_admin() adentro, invocable directo via supabase.rpc(...) desde
-- la sesion del admin logueado.
create or replace function marcar_liquidado_lavador(p_lavador_id uuid) returns numeric as $$
declare
  v_total numeric;
begin
  if not is_admin() then
    raise exception 'Solo un admin puede marcar una liquidacion';
  end if;

  select coalesce(sum(monto_lavador), 0) into v_total
  from pedidos
  where lavador_id = p_lavador_id
    and estado in ('completado', 'calificado')
    and liquidado = false;

  update pedidos
  set liquidado = true, liquidado_en = now()
  where lavador_id = p_lavador_id
    and estado in ('completado', 'calificado')
    and liquidado = false;

  return v_total;
end;
$$ language plpgsql security definer set search_path = public;

grant execute on function marcar_liquidado_lavador(uuid) to authenticated;
