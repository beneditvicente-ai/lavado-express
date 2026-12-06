export type ComisionTier = {
  id: string;
  nombre: string;
  lavados_min: number;
  rating_min: number;
  comision_pct: number;
  orden: number;
};

// Misma logica que calcular_comision_lavador() en la base: de los tiers
// ordenados por `orden` (de mejor a peor categoria), el primero que el
// lavador cumple en los dos requisitos. Se usa tanto para mostrarle al
// lavador su categoria actual como para la lista de lavadores del admin.
export function calcularCategoria(
  tiers: ComisionTier[],
  pedidosCompletados: number,
  ratingPromedio: number
): ComisionTier | null {
  const ordenados = [...tiers].sort((a, b) => a.orden - b.orden);
  return (
    ordenados.find((t) => pedidosCompletados >= t.lavados_min && ratingPromedio >= t.rating_min) ??
    null
  );
}
