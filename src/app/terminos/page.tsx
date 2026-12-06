import { LegalPageShell } from "@/components/LegalPageShell";
import { DOCUMENTOS_LEGALES } from "@/lib/legal";

export const metadata = { title: "Términos y condiciones — Lavado Express" };

export default function TerminosPage() {
  return (
    <LegalPageShell titulo="Términos y condiciones generales" version={DOCUMENTOS_LEGALES.terminos_generales.version}>
      <p>
        Este documento regula el uso de la aplicación <strong>Lavado Express</strong> (en
        adelante, la &quot;Plataforma&quot;) por parte de cualquier persona que crea una cuenta,
        ya sea para solicitar servicios de lavado de vehículos (&quot;Clientes&quot;) o para
        ofrecerlos como prestador independiente (&quot;Lavadores&quot;). Al crear una cuenta,
        aceptás estos términos junto con los demás documentos legales que forman parte del mismo
        marco contractual: la{" "}
        <a href="/privacidad" className="underline">
          Política de privacidad
        </a>
        , los{" "}
        <a href="/legal/clientes" className="underline">
          Términos para clientes
        </a>
        , la{" "}
        <a href="/legal/cancelaciones" className="underline">
          Política de cancelaciones y reembolsos
        </a>{" "}
        y la{" "}
        <a href="/legal/incidentes" className="underline">
          Política de reclamos, robos, daños e incidentes
        </a>
        . Quien se postule como Lavador acepta además el{" "}
        <a href="/legal/lavadores" className="underline">
          Acuerdo de prestación independiente para lavadores
        </a>
        .
      </p>

      <h2>1. Qué es Lavado Express</h2>
      <p>
        Lavado Express es una plataforma tecnológica que conecta a Clientes que necesitan un
        lavado de vehículo con Lavadores independientes que ofrecen ese servicio en su zona.
        Lavado Express <strong>no presta el servicio de lavado</strong>: facilita el contacto, la
        coordinación del turno, la comunicación entre las partes y el procesamiento del pago. El
        servicio de lavado en sí lo presta el Lavador, bajo su propia responsabilidad, conforme el{" "}
        <a href="/legal/lavadores" className="underline">
          Acuerdo de prestación independiente para lavadores
        </a>
        .
      </p>

      <h2>2. Cuenta de usuario</h2>
      <p>
        Para usar la Plataforma tenés que crear una cuenta con datos reales y mantenerla
        actualizada. Sos responsable de la confidencialidad de tu contraseña y de toda actividad
        que ocurra desde tu cuenta. Toda cuenta nueva se crea con el rol de Cliente; el rol de
        Lavador se habilita recién después de completar una postulación y que el equipo de Lavado
        Express la revise y apruebe.
      </p>

      <h2>3. Uso exclusivo dentro de la Plataforma</h2>
      <p>
        Para que la coordinación quede trazable y el pago quede protegido, el contacto entre
        Cliente y Lavador respecto de un pedido tiene que darse a través de los canales de la
        Plataforma (chat del pedido) mientras esté activo, y el pago tiene que procesarse
        exclusivamente a través del medio de pago integrado en la app. Intentar coordinar o cobrar
        un servicio por fuera de la Plataforma para evitar la comisión o el registro del pedido es
        una infracción a estos términos y puede derivar en la suspensión de la cuenta.
      </p>

      <h2>4. Modificaciones a estos documentos</h2>
      <p>
        Lavado Express puede modificar estos términos y los demás documentos legales. Cuando el
        cambio sea sustancial, se te va a pedir que aceptes la nueva versión la próxima vez que
        entres a la app antes de poder seguir usándola; mientras tanto, seguís bajo la versión que
        ya aceptaste. Podés consultar en cualquier momento qué versión aceptaste y cuándo desde la
        sección &quot;Legal&quot; de tu perfil.
      </p>

      <h2>5. Propiedad intelectual</h2>
      <p>
        El software, la marca, el diseño y los contenidos de la Plataforma son propiedad de Lavado
        Express o de quienes le licencian su uso. No está permitido copiar, modificar o explotar
        comercialmente la Plataforma sin autorización expresa.
      </p>

      <h2>6. Limitación de responsabilidad</h2>
      <p>
        Lavado Express responde por el correcto funcionamiento de la Plataforma como herramienta
        de intermediación (disponibilidad razonable, procesamiento correcto del pago, veracidad de
        la información que muestra). Lavado Express no responde por los actos u omisiones del
        Lavador al prestar el servicio de lavado, sin perjuicio de los mecanismos de reclamo,
        colaboración y, cuando corresponda, suspensión de cuentas descriptos en la{" "}
        <a href="/legal/incidentes" className="underline">
          Política de reclamos, robos, daños e incidentes
        </a>
        . Nada de este documento limita los derechos que la Ley N.° 24.240 de Defensa del
        Consumidor te reconoce como consumidor frente a cláusulas abusivas.
      </p>

      <h2>7. Suspensión y baja de cuentas</h2>
      <p>
        Lavado Express puede suspender o dar de baja una cuenta ante un incumplimiento grave de
        estos términos, fraude, uso indebido de la Plataforma, o una denuncia creíble de un hecho
        grave, conforme los criterios descriptos en la Política de reclamos, robos, daños e
        incidentes. Vas a poder reclamar esa decisión escribiéndonos por los canales de contacto
        de la app.
      </p>

      <h2>8. Ley aplicable y resolución de conflictos</h2>
      <p>
        Estos términos se rigen por las leyes de la República Argentina, en particular la Ley N.°
        24.240 de Defensa del Consumidor y el Código Civil y Comercial de la Nación. Ante cualquier
        conflicto, podés recurrir a los organismos de defensa del consumidor de tu jurisdicción, o,
        cuando corresponda, al Servicio de Conciliación Previa en las Relaciones de Consumo
        (COPREC) conforme la Ley N.° 26.993, sin perjuicio de tu derecho a acudir directamente a la
        justicia ordinaria competente de tu domicilio.
      </p>

      <h2>9. Contacto</h2>
      <p>
        Podés escribirnos desde la sección Ayuda de la app (botón de WhatsApp) ante cualquier
        consulta sobre estos términos.
      </p>
    </LegalPageShell>
  );
}
