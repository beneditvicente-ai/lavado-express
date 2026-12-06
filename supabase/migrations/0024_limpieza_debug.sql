-- Limpieza: esta funcion quedo de una sesion de diagnostico de hace
-- varias semanas (para investigar un bug de RLS que ya esta resuelto) y
-- nunca se termino de borrar. No expone datos de usuarios, pero si
-- expone como estan armadas las politicas de seguridad de la base a
-- cualquiera que pueda invocar RPCs -- no tiene motivo para seguir
-- existiendo en produccion.
drop function if exists public.debug_policies();
