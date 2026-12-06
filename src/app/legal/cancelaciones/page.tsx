import { LegalPageShell } from "@/components/LegalPageShell";
import { DOCUMENTOS_LEGALES } from "@/lib/legal";

export const metadata = { title: "Cancelaciones y reembolsos — Lavado Express" };

export default function CancelacionesPage() {
  return (
    <LegalPageShell
      titulo="Política de cancelaciones y reembolsos"
      version={DOCUMENTOS_LEGALES.cancelaciones.version}
    >
      <p>Esta política describe qué pasa en cada momento del proceso si un pedido se cancela.</p>

      <h2>1. Antes de que un Lavador acepte</h2>
      <p>
        Mientras tu pedido está en búsqueda (todavía no lo aceptó ningún Lavador), podés cancelarlo
        en cualquier momento sin ningún costo. Como no se cobra nada hasta que alguien confirma el
        servicio, no hay nada que reembolsar.
      </p>

      <h2>2. Un Lavador aceptó, pero todavía no pagaste</h2>
      <p>
        Cuando un Lavador acepta tu pedido, te mostramos el precio final para que confirmes el
        pago. Hasta que no lo confirmes, no se te cobra nada. Si en ese momento el Lavador se
        arrepiente, puede liberar el pedido sin ninguna penalización para él (porque todavía no
        hubo cobro de por medio): el pedido vuelve a quedar disponible para otro Lavador.
      </p>

      <h2>3. Una vez pagado el turno</h2>
      <p>
        <strong>Si cancelás vos, como Cliente:</strong>
      </p>
      <ul>
        <li>
          Si es un turno <strong>Programado</strong> y cancelás con <strong>24 horas o más</strong>{" "}
          de anticipación respecto del horario acordado: reembolso completo.
        </li>
        <li>
          Si cancelás con menos de 24 horas de anticipación, o si es un pedido{" "}
          <strong>Express</strong> (que por su naturaleza no tiene anticipación posible): se
          descuenta del reembolso una penalidad (por defecto, el 50% del precio del servicio) y se
          te devuelve el resto.
        </li>
      </ul>
      <p>
        <strong>Si cancela el Lavador</strong> un turno que ya pagaste: recibís el reembolso
        completo, sin ninguna penalidad para vos, y al Lavador se le aplica automáticamente una
        penalización en su calificación.
      </p>

      <h2>4. Rechazo de una invitación a un turno Programado</h2>
      <p>
        Para los turnos Programados, invitás a uno o varios Lavadores disponibles en ese horario.
        Si un Lavador invitado rechaza explícitamente la invitación (en lugar de aceptarla), eso no
        cancela tu pedido: sigue disponible para el resto de los invitados que elegiste.
      </p>

      <h2>5. Plazo de los pedidos Express</h2>
      <p>
        Al pedir un Express, elegís cuánto tiempo podés dejar el vehículo disponible (entre 2 y 8
        horas). Si ese plazo se vence sin que ningún Lavador lo haya aceptado, el pedido deja de
        ofrecerse a los Lavadores y podés cancelarlo vos desde &quot;Mis pedidos&quot; sin ningún
        costo.
      </p>

      <h2>6. Cómo se procesa el reembolso</h2>
      <p>
        Los reembolsos se procesan a través de Mercado Pago. El tiempo en que el dinero esté
        disponible de nuevo en tu cuenta depende de los plazos propios del procesador de pago y del
        medio que hayas usado para pagar.
      </p>

      <h2>7. Dónde cambia el porcentaje de penalidad</h2>
      <p>
        El porcentaje de penalidad por cancelación tardía es un parámetro configurable de la
        Plataforma (hoy, 50% por defecto) y puede actualizarse; el que aplica a tu pedido es el
        vigente al momento en que cancelás.
      </p>
    </LegalPageShell>
  );
}
