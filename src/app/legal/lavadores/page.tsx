import { LegalPageShell } from "@/components/LegalPageShell";
import { DOCUMENTOS_LEGALES } from "@/lib/legal";

export const metadata = { title: "Acuerdo para lavadores — Lavado Express" };

export default function AcuerdoLavadorPage() {
  return (
    <LegalPageShell
      titulo="Acuerdo de prestación independiente para lavadores"
      version={DOCUMENTOS_LEGALES.terminos_lavador.version}
    >
      <p>
        Este acuerdo regula tu participación en Lavado Express como prestador independiente de
        servicios de lavado de vehículos (&quot;Lavador&quot;), y complementa los{" "}
        <a href="/terminos" className="underline">
          Términos y condiciones generales
        </a>
        . Al postularte y empezar a recibir pedidos, lo aceptás.
      </p>

      <h2>1. Naturaleza de la relación</h2>
      <p>
        Prestás el servicio de lavado como <strong>profesional o emprendedor independiente</strong>
        , por tu cuenta y riesgo. No existe relación de dependencia, de empleo ni de exclusividad
        entre vos y Lavado Express: elegís libremente qué pedidos aceptar o rechazar, cuándo estar
        disponible, y podés prestar servicios similares fuera de la Plataforma o a través de otras
        plataformas. Lavado Express no te da instrucciones sobre cómo ejecutar el lavado, no te
        exige un horario fijo ni una cantidad mínima de servicios.
      </p>

      <h2>2. Libertad para aceptar o rechazar pedidos</h2>
      <p>
        Las solicitudes de lavado te llegan como ofertas que podés aceptar o no. Rechazar un pedido
        Express no tiene consecuencias. Rechazar explícitamente una invitación a un turno
        Programado para un horario que vos mismo declaraste disponible sí puede afectar levemente
        tu calificación, porque implica un cambio sobre lo que ya habías informado. Cancelar un
        trabajo que ya habías aceptado y que el Cliente ya pagó es más grave: implica una
        penalización mayor en tu calificación y el reembolso completo al Cliente, conforme la{" "}
        <a href="/legal/cancelaciones" className="underline">
          Política de cancelaciones y reembolsos
        </a>
        .
      </p>

      <h2>3. Responsabilidad por el servicio</h2>
      <p>
        Sos el único responsable de la calidad del lavado y de cualquier daño, pérdida o perjuicio
        que ocasiones al vehículo, a sus pertenencias, al Cliente o a terceros durante la
        prestación del servicio, incluyendo el uso de productos o herramientas de limpieza
        inadecuados. Lavado Express no supervisa la ejecución material del lavado ni es parte del
        contrato de prestación de servicio entre vos y el Cliente.
      </p>

      <h2>4. Herramientas, productos y medios de trabajo</h2>
      <p>
        Vos aportás tus propias herramientas, productos de limpieza, insumos y, si corresponde, tu
        equipo de trabajo. Lavado Express no te provee ni te exige usar marcas o insumos
        determinados.
      </p>

      <h2>5. Situación fiscal</h2>
      <p>
        Sos responsable de tu propia inscripción y situación impositiva ante AFIP/ARCA y los
        organismos que correspondan (por ejemplo, el Régimen Simplificado para Pequeños
        Contribuyentes — Monotributo, Ley N.° 24.977, si tu actividad y tus ingresos encuadran
        ahí), y de emitir los comprobantes que la normativa exija por los montos que percibís.
        Lavado Express no asume ninguna obligación impositiva en tu nombre.
      </p>

      <h2>6. Seguros</h2>
      <p>
        Te recomendamos contar con una cobertura de seguro de responsabilidad civil propia que
        cubra eventuales daños a terceros durante la prestación del servicio. <strong>
          Lavado Express no provee ni garantiza ningún seguro, fianza o cobertura
        </strong>{" "}
        sobre los servicios que prestás ni sobre los vehículos que lavás.
      </p>

      <h2>7. Conducta durante el servicio</h2>
      <ul>
        <li>Mantené un trato respetuoso y profesional con el Cliente.</li>
        <li>
          No está permitido sustraer, usar o disponer de ninguna pertenencia del Cliente que
          encuentres dentro del vehículo.
        </li>
        <li>
          No está permitido conducir el vehículo del Cliente más allá de los movimientos
          estrictamente necesarios para prestar el servicio (por ejemplo, correrlo unos metros
          dentro del mismo lugar) y siempre con el consentimiento del Cliente para ese pedido
          puntual.
        </li>
        <li>
          Al marcar el servicio como terminado, tenés que subir al menos una foto del resultado en
          la que se vea la patente del vehículo, para poder identificarlo frente a cualquier
          reclamo posterior.
        </li>
      </ul>

      <h2>8. Comisión de la Plataforma y liquidación</h2>
      <p>
        Lavado Express retiene, sobre cada pedido pagado a través de la app, una comisión
        porcentual que depende de tu antigüedad y de tu calificación promedio en la Plataforma
        (la comisión baja a medida que subís de categoría). El pago del Cliente se procesa
        íntegramente a través de Mercado Pago a la cuenta de Lavado Express, que te liquida tu
        parte conforme el mecanismo y la periodicidad que te informemos a través de la app o de
        los canales de contacto oficiales.
      </p>

      <h2>9. Incumplimientos y baja de cuenta</h2>
      <p>
        Un incumplimiento grave de este acuerdo (fraude, maltrato al Cliente, sustracción de
        pertenencias, uso del vehículo sin autorización, reiteradas cancelaciones de trabajos ya
        tomados, intentar cobrar o coordinar por fuera de la app) puede derivar en la suspensión
        preventiva o la baja definitiva de tu cuenta como Lavador, conforme los criterios de la{" "}
        <a href="/legal/incidentes" className="underline">
          Política de reclamos, robos, daños e incidentes
        </a>
        .
      </p>
    </LegalPageShell>
  );
}
