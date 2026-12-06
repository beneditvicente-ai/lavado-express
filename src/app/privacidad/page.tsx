import { LegalPageShell } from "@/components/LegalPageShell";
import { DOCUMENTOS_LEGALES } from "@/lib/legal";

export const metadata = { title: "Política de privacidad — Lavado Express" };

export default function PrivacidadPage() {
  return (
    <LegalPageShell titulo="Política de privacidad" version={DOCUMENTOS_LEGALES.privacidad.version}>
      <p>
        Esta política explica qué datos personales recolecta Lavado Express, para qué los usa,
        con quién los comparte y qué derechos tenés sobre ellos, conforme la Ley N.° 25.326 de
        Protección de Datos Personales y su normativa complementaria.
      </p>

      <h2>1. Qué datos recolectamos</h2>
      <ul>
        <li>Datos de cuenta: nombre, apellido, email y, si lo cargás, teléfono.</li>
        <li>
          Datos del pedido: dirección o ubicación donde se hace el lavado (incluyendo tu ubicación
          GPS en tiempo real para pedidos Express), tipo y detalles del vehículo, horario elegido.
        </li>
        <li>
          Contenido que generás: mensajes del chat del pedido, calificaciones y comentarios, fotos
          que el Lavador sube como resultado del servicio.
        </li>
        <li>
          Datos de pago: los pagos se procesan a través de Mercado Pago. Lavado Express no
          almacena números de tarjeta ni credenciales de pago; recibe de Mercado Pago únicamente
          la confirmación del resultado de la operación.
        </li>
      </ul>

      <h2>2. Para qué los usamos</h2>
      <ul>
        <li>Conectar tu pedido con un Lavador disponible en tu zona y coordinar el turno.</li>
        <li>Procesar el pago y, si corresponde, el reembolso.</li>
        <li>Mostrarle a la otra parte del pedido lo estrictamente necesario para prestarlo.</li>
        <li>Prevenir fraude y uso indebido de la Plataforma.</li>
        <li>Darte soporte cuando nos escribís.</li>
        <li>Cumplir obligaciones legales e impositivas.</li>
      </ul>

      <h2>3. Con quién compartimos información</h2>
      <p>
        Compartimos datos únicamente cuando hace falta para prestar el servicio: con la otra parte
        de tu pedido (nombre, inicial del apellido, y recién después de que el pago queda
        confirmado, el teléfono, para poder coordinar por WhatsApp si lo necesitan); con Mercado
        Pago, como procesador de pagos; y con los proveedores de infraestructura tecnológica que
        alojan la aplicación y la base de datos (que pueden estar ubicados fuera de la Argentina,
        en cuyo caso aplicamos los resguardos que exige la normativa vigente para transferencias
        internacionales de datos). No vendemos tus datos a terceros ni los usamos con fines
        publicitarios ajenos al servicio.
      </p>

      <h2>4. Cuánto tiempo los guardamos</h2>
      <p>
        Guardamos tus datos mientras tu cuenta esté activa y por el tiempo adicional que exijan
        las obligaciones legales o impositivas aplicables (por ejemplo, registros vinculados a
        pagos). Si pedís la eliminación de tu cuenta, eliminamos o anonimizamos los datos que ya no
        estemos obligados a conservar.
      </p>

      <h2>5. Tus derechos</h2>
      <p>
        Como titular de tus datos personales, tenés derecho a acceder, rectificar, actualizar y
        pedir la supresión de tus datos. Podés ejercerlos desde tu perfil o escribiéndonos por los
        canales de contacto de la app. El titular de los datos personales tiene la facultad de
        ejercer el derecho de acceso a los mismos en forma gratuita a intervalos no inferiores a
        seis meses, salvo que acredite un interés legítimo al efecto conforme el artículo 14,
        inciso 3 de la Ley N.° 25.326.
      </p>
      <p>
        La <strong>Agencia de Acceso a la Información Pública (AAIP)</strong>, en su carácter de
        Órgano de Control de la Ley N.° 25.326, tiene la atribución de atender las denuncias y
        reclamos que se interpongan en relación con el incumplimiento de las normas sobre
        protección de datos personales.
      </p>

      <h2>6. Seguridad</h2>
      <p>
        Aplicamos medidas de seguridad razonables (acceso restringido por roles, cifrado del
        tráfico de la aplicación) para proteger tus datos. Ningún sistema es inviolable: si
        detectamos un incidente de seguridad que te afecte, te lo vamos a informar.
      </p>

      <h2>7. Menores de edad</h2>
      <p>Lavado Express no está dirigido a menores de 18 años.</p>

      <h2>8. Cambios a esta política</h2>
      <p>
        Si modificamos esta política de forma sustancial, te vamos a pedir que la vuelvas a
        aceptar antes de seguir usando la app.
      </p>
    </LegalPageShell>
  );
}
