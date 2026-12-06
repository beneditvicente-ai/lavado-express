import { LegalPageShell } from "@/components/LegalPageShell";
import { DOCUMENTOS_LEGALES } from "@/lib/legal";

export const metadata = { title: "Términos para clientes — Lavado Express" };

export default function TerminosClientePage() {
  return (
    <LegalPageShell titulo="Términos y condiciones para clientes" version={DOCUMENTOS_LEGALES.terminos_cliente.version}>
      <p>
        Este documento complementa los{" "}
        <a href="/terminos" className="underline">
          Términos y condiciones generales
        </a>{" "}
        y se aplica a tu uso de la Plataforma como Cliente, es decir, como quien solicita un
        servicio de lavado.
      </p>

      <h2>1. Qué estás contratando</h2>
      <p>
        A través de Lavado Express contratás un servicio de lavado de vehículo prestado por un
        Lavador independiente. El precio que ves antes de pagar es el precio final: no hay cargos
        ocultos adicionales. No se te cobra nada hasta que un Lavador acepta tu pedido y vos
        confirmás el pago.
      </p>

      <h2>2. Tus obligaciones</h2>
      <ul>
        <li>
          Retirar del vehículo objetos de valor y pertenencias personales antes de que empiece el
          lavado. Lavado Express y el Lavador no son responsables por objetos que hayas dejado
          dentro del vehículo.
        </li>
        <li>
          Informar al Lavador, antes de que empiece el trabajo, cualquier daño, rayón o desperfecto
          preexistente del vehículo que quieras dejar asentado.
        </li>
        <li>
          Dar información correcta y completa sobre el vehículo (tipo, modelo, patente) y la
          ubicación exacta donde se va a realizar el lavado.
        </li>
        <li>
          Garantizar condiciones razonables y seguras para que el Lavador pueda trabajar (acceso al
          vehículo, un lugar donde lavarlo si corresponde, etc.).
        </li>
        <li>Abonar el precio acordado a través del medio de pago de la app.</li>
        <li>Mantener un trato respetuoso con el Lavador.</li>
        <li>
          Reportar cualquier problema con el servicio a través de los canales oficiales de la
          Plataforma (chat del pedido, soporte), y no directamente de forma privada con el Lavador
          si se trata de un reclamo formal.
        </li>
      </ul>
      <p>
        Nada de lo anterior implica que renuncies a derechos que, como consumidor, te reconoce la
        Ley N.° 24.240 de Defensa del Consumidor.
      </p>

      <h2>3. Precio, pago y fidelización</h2>
      <p>
        El precio final depende del tipo de vehículo (auto, SUV o pick up) y del valor que cada
        Lavador fija para cada tipo. Cada quinto lavado pagado dentro de la app te da acceso a un
        descuento en el siguiente, según el esquema de fidelización vigente en la app.
      </p>

      <h2>4. Cancelaciones</h2>
      <p>
        El detalle completo de qué pasa si cancelás un pedido, y cuánto se te reembolsa según el
        momento en que lo hagas, está en la{" "}
        <a href="/legal/cancelaciones" className="underline">
          Política de cancelaciones y reembolsos
        </a>
        .
      </p>

      <h2>5. Calificaciones</h2>
      <p>
        Después de un lavado completado, podés calificar al Lavador. Las calificaciones tienen que
        reflejar tu experiencia real con ese servicio puntual; no está permitido usarlas para
        presionar, amenazar o extorsionar al Lavador.
      </p>

      <h2>6. Uso indebido</h2>
      <p>
        No está permitido intentar coordinar el servicio o pagarlo por fuera de la app, crear
        cuentas falsas, ni usar la Plataforma para fines distintos a contratar un lavado real. El
        incumplimiento puede derivar en la suspensión de tu cuenta, conforme lo descripto en los
        Términos generales.
      </p>
    </LegalPageShell>
  );
}
