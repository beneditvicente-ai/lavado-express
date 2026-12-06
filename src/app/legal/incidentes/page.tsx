import { LegalPageShell } from "@/components/LegalPageShell";
import { DOCUMENTOS_LEGALES } from "@/lib/legal";

export const metadata = { title: "Reclamos e incidentes — Lavado Express" };

export default function IncidentesPage() {
  return (
    <LegalPageShell
      titulo="Política de reclamos, robos, daños e incidentes"
      version={DOCUMENTOS_LEGALES.incidentes.version}
    >
      <p>
        Esta política explica cómo reportar un problema con un servicio, qué evidencia conserva la
        Plataforma para ayudar a resolverlo, y qué puede hacer y qué no puede hacer Lavado Express
        frente a un incidente grave (como un robo, un daño al vehículo o un accidente).
      </p>

      <h2>1. Cómo reportar un problema</h2>
      <p>
        Mientras el pedido esté activo, el canal más rápido es el chat del pedido, dentro de la
        sección &quot;Mis pedidos&quot;. Para cualquier reclamo formal, un problema grave, o un
        pedido ya finalizado, escribinos desde el botón de WhatsApp en la sección Ayuda de la app.
        Cuanto antes lo reportes, mejor podemos ayudarte a reunir la evidencia disponible.
      </p>

      <h2>2. Qué evidencia conserva la Plataforma</h2>
      <ul>
        <li>
          Al menos una foto del resultado del lavado, con la patente del vehículo visible, que el
          Lavador tiene que subir obligatoriamente para marcar el servicio como terminado.
        </li>
        <li>Fecha, hora y dirección o ubicación GPS asociadas a cada pedido.</li>
        <li>El historial completo de mensajes del chat del pedido.</li>
        <li>
          El historial de cambios de estado del pedido (cuándo se creó, cuándo lo aceptaron, cuándo
          se pagó, cuándo se marcó como terminado o se canceló).
        </li>
      </ul>
      <p>
        Esta información la conservamos para poder reconstruir qué pasó ante un reclamo, y la
        aportamos a la autoridad competente (policial o judicial) si nos la requiere formalmente en
        el marco de una denuncia.
      </p>

      <h2>3. Robo, hurto o daño al vehículo</h2>
      <p>
        Si sospechás que te robaron, dañaron el vehículo o sustrajeron objetos durante un servicio:
      </p>
      <ul>
        <li>
          Hacé la <strong>denuncia policial</strong> correspondiente lo antes posible — es el paso
          más importante para que cualquier reclamo (judicial, de seguro, o ante la Plataforma)
          tenga respaldo.
        </li>
        <li>
          Reportalo también a Lavado Express con el mayor detalle posible (horario, qué faltó o qué
          se dañó, fotos si las tenés).
        </li>
      </ul>
      <p>
        El Lavador presta el servicio como prestador independiente y es quien responde
        directamente por los daños que cause, conforme el{" "}
        <a href="/legal/lavadores" className="underline">
          Acuerdo de prestación independiente para lavadores
        </a>
        . Lavado Express colabora aportando la evidencia que conserve y, cuando la gravedad del
        caso lo justifique, suspende preventivamente la cuenta del Lavador mientras se investiga.
      </p>

      <h2>4. Qué todavía no hace la Plataforma (para que lo sepas)</h2>
      <p>
        Para que sepas exactamente con qué protecciones contás hoy: la aprobación de un Lavador es
        una revisión administrativa de los datos y fotos que presenta al postularse, no una
        verificación de antecedentes penales ni una verificación biométrica de identidad. Lavado
        Express no provee hoy un seguro propio que cubra robos, daños o accidentes ocurridos
        durante el servicio. Si en el futuro incorporamos alguna de estas protecciones, lo vamos a
        anunciar y actualizar esta política.
      </p>

      <h2>5. Suspensión preventiva de cuentas</h2>
      <p>
        Ante una denuncia creíble de un hecho grave (robo, violencia, acoso, fraude), Lavado
        Express puede suspender preventivamente la cuenta involucrada mientras se evalúa el caso,
        considerando la gravedad del hecho denunciado, la evidencia disponible y los antecedentes
        de la cuenta en la Plataforma. Esta suspensión es una medida precautoria, no una sanción
        definitiva, y se te va a informar el motivo.
      </p>

      <h2>6. Conflictos entre Cliente y Lavador</h2>
      <p>
        Cuando el reclamo es sobre la calidad o la forma en que se prestó el servicio (y no sobre
        un hecho grave como los anteriores), Lavado Express puede oficiar de intermediario para
        facilitar una solución entre las partes, pero la responsabilidad por la prestación del
        servicio sigue siendo del Lavador.
      </p>
    </LegalPageShell>
  );
}
