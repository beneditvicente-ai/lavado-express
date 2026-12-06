-- ========================================================================
-- Dos cambios al esquema de comisiones:
--   1. El piso para lavadores "Nuevo" baja de 25% a 20%.
--   2. El criterio para subir de categoria deja de ser antiguedad de la
--      cuenta (dias desde que se registro) y pasa a ser CANTIDAD DE
--      LAVADOS COMPLETADOS (lavadores.pedidos_completados_count, que ya
--      se lleva aparte desde hace tiempo) + el mismo piso de rating que
--      ya existia. Tiene mas sentido: premia a quien efectivamente
--      labura en la plataforma, no a quien simplemente tiene la cuenta
--      creada hace tiempo sin haber trabajado.
-- ========================================================================
alter table comision_tiers add column lavados_min int not null default 0;

update comision_tiers set lavados_min = 100, rating_min = 4.7 where nombre = 'Oro';
update comision_tiers set lavados_min = 50,  rating_min = 4.7 where nombre = 'Plata';
update comision_tiers set lavados_min = 10,  rating_min = 4.7 where nombre = 'Bronce';
update comision_tiers set lavados_min = 0                     where nombre = 'Nuevo';

update comision_tiers set comision_pct = 20 where nombre = 'Nuevo';

alter table comision_tiers drop column antiguedad_min_dias;

-- valor de referencia, ya no se lee en ningun lado del codigo (las
-- rutas de aceptar/crear pedido llaman directo a
-- calcular_comision_lavador, no a esta fila) -- se actualiza igual para
-- que no quede engañosa si alguien la mira pensando que es la fuente de
-- verdad.
update configuracion_app
set valor = 20,
    descripcion = 'Valor de referencia -- la comision real se calcula por categoria en comision_tiers via calcular_comision_lavador(), esta fila no se lee en el codigo.'
where clave = 'comision_plataforma_pct';

create or replace function calcular_comision_lavador(p_lavador_id uuid) returns numeric as $$
declare
  v_comision numeric;
begin
  select ct.comision_pct into v_comision
  from lavadores l
  join comision_tiers ct
    on l.pedidos_completados_count >= ct.lavados_min
   and l.rating_promedio >= ct.rating_min
  where l.id = p_lavador_id
  order by ct.orden asc
  limit 1;

  return coalesce(v_comision, 20);  -- fallback: piso 20% si no matchea ningun tier
end;
$$ language plpgsql stable;
