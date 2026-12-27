import type { Metadata } from "next";
import Link from "next/link";
import LegalDoc, { Responsable, type LegalSection } from "@/components/site/LegalDoc";
import { IVA_ACTIVO, LEGAL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description:
    "Condiciones de uso del sitio y condiciones generales de los servicios de Crealtiva Digital: contratación, pagos, revisiones, propiedad intelectual y reglas de marketing digital, producción, Ads, páginas web y contenido con modelos.",
  alternates: { canonical: "/terminos-y-condiciones" },
};

const ACTUALIZADO = "11 de noviembre de 2026";

const sections: LegalSection[] = [
  {
    id: "titular",
    title: "Titular del sitio",
    body: (
      <>
        <p>Este sitio web pertenece y es operado por:</p>
        <Responsable />
        <p>
          Al navegar por el sitio aceptas estos términos. Si no estás de acuerdo con ellos, te pedimos no utilizarlo.
        </p>
      </>
    ),
  },
  {
    id: "objeto",
    title: "Objeto del sitio y de estos términos",
    body: (
      <>
        <p>
          El sitio presenta los servicios de {LEGAL.nombreComercial} (marketing digital, producción multimedia,
          gestión de pauta publicitaria, páginas web y contenido con modelos de marca), muestra trabajos realizados y
          publica artículos informativos. No se realizan compras ni pagos a través del sitio.
        </p>
        <p>
          Además de las reglas de uso del sitio, aquí resumimos las <strong>condiciones generales</strong> con las que
          prestamos nuestros servicios. Cada proyecto se formaliza con una propuesta y un contrato, que detallan el
          alcance concreto y prevalecen sobre este resumen.
        </p>
      </>
    ),
  },
  {
    id: "precios",
    title: "Información, paquetes y precios",
    body: (
      <ul>
        <li>
          Los precios publicados están expresados en dólares de los Estados Unidos (USD) y son{" "}
          <strong>referenciales</strong>. No constituyen una oferta vinculante.
        </li>
        <li>
          El precio final, el alcance, los plazos y las formas de pago se definen en la cotización o propuesta formal
          que enviamos a cada cliente, y se confirman al aceptarla.
        </li>
        <li>
          Lo que incluye y no incluye cada paquete se detalla en su ficha. Solo se considera incluido lo que la ficha o
          la propuesta indica; cualquier entregable adicional se cotiza por separado.
        </li>
        {IVA_ACTIVO ? (
          <li>
            Los precios publicados no incluyen IVA. Se factura el valor del servicio más el IVA vigente (15 %), y junto a
            cada precio mostramos el precio final incluido IVA.
          </li>
        ) : (
          <li>
            Actualmente facturamos bajo el Régimen RIMPE, por lo que los precios publicados no incluyen IVA. Si nuestro
            régimen tributario cambia, los valores se facturarán más el IVA vigente, avisándote antes.
          </li>
        )}
        <li>
          Podemos actualizar servicios y precios en cualquier momento. Los cambios no afectan las propuestas que ya
          hayas aceptado.
        </li>
      </ul>
    ),
  },
  {
    id: "pagos",
    title: "Contratación y pagos",
    body: (
      <>
        <ul>
          <li>
            <strong>Proyectos de pago único</strong> (páginas web, producción, campañas de Ads, contenido con modelos):
            50% para iniciar y agendar, y 50% contra entrega del producto final.
          </li>
          <li>
            <strong>Planes mensuales de marketing digital, primer mes:</strong> 20% al iniciar (estrategia y
            calibración de cuentas), 50% hasta la fecha de producción y 30% con el reporte de cierre del ciclo.
          </li>
          <li>
            <strong>Desde el segundo mes:</strong> 50% al inicio del ciclo y 50% con el reporte, el mes completo al
            inicio, o en la fecha que acordemos según tu calendario de pago a proveedores.
          </li>
          <li>
            Mientras se respeten las fechas de pago acordadas, el servicio se mantiene activo. Si un pago se retrasa,
            podemos pausar la producción, publicación o pauta hasta regularizarlo, y los plazos se recorren.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "revisiones",
    title: "Revisiones y aprobaciones",
    body: (
      <ul>
        <li>
          Por regla general, cada entrega incluye <strong>dos rondas de revisión</strong>: la primera valida la
          dirección del trabajo y la segunda es la revisión final antes de confirmar la entrega.
        </li>
        <li>
          Como cada entrega suele ser un conjunto de contenidos, te pedimos responder con tus comentarios en{" "}
          <strong>2 a 3 días hábiles</strong>. Si no recibimos respuesta en <strong>4 días hábiles</strong>, el
          conjunto se considera aprobado y el equipo continúa con la siguiente etapa.
        </li>
        <li>
          Los retrasos causados por falta de insumos, accesos, respuestas o pagos no son responsabilidad de la agencia y
          desplazan el cronograma.
        </li>
        <li>
          Cambiar por completo una idea ya aprobada o pedir piezas nuevas fuera del plan no es una revisión: lo
          proponemos para el siguiente ciclo o se cotiza como adicional.
        </li>
      </ul>
    ),
  },
  {
    id: "marketing",
    title: "Marketing digital y redes sociales",
    body: (
      <ul>
        <li>
          Trabajamos en ciclos mensuales: estrategia y calendario, producción, revisión, publicación y reporte con
          reunión de cierre.
        </li>
        <li>
          La estrategia se desarrolla en un <strong>ciclo base de tres meses</strong>. El primer mes es de
          acompañamiento, calibración y organización; los siguientes dan continuidad al proceso. No es una permanencia
          obligatoria, pero interrumpirlo antes puede afectar el desarrollo planificado de tu marca. Al completarlo,
          renovamos el servicio o actualizamos el contrato con anexos si cambia el plan.
        </li>
        <li>
          Para terminar un plan mensual basta avisar por escrito con 15 días de anticipación al siguiente ciclo.
        </li>
        <li>
          Las cuentas de redes sociales son y siguen siendo tuyas; nos das acceso como administradores.
        </li>
        <li>
          El contenido de un mes que no se produzca o publique por causas del cliente no se acumula para el siguiente.
        </li>
      </ul>
    ),
  },
  {
    id: "produccion",
    title: "Producción multimedia",
    body: (
      <ul>
        <li>
          Los paquetes cubren Quito y Valles. Fuera de esa zona se cotizan traslados y viáticos. Eventos, rodajes de
          varios días y proyectos especiales se cotizan aparte.
        </li>
        <li>
          Salvo que la ficha diga lo contrario, no se incluyen locaciones especiales, modelos, vestuario, utilería ni
          los productos o platos usados en la sesión.
        </li>
        <li>
          Si una producción se cancela o reprograma con menos de 48 horas, o no puede realizarse por causas del cliente,
          se cobran los gastos y reservas ya realizados que no sean reembolsables (locaciones, modelos y otros recursos
          clave).
        </li>
        <li>
          Entregamos los archivos finales editados. El material en bruto y los archivos editables son de la agencia.
        </li>
      </ul>
    ),
  },
  {
    id: "ads",
    title: "Gestión de pauta publicitaria (Ads)",
    body: (
      <ul>
        <li>
          La inversión publicitaria se paga directamente a las plataformas (Meta, Google, TikTok, LinkedIn) y no forma
          parte de la tarifa de gestión, salvo que la propuesta indique lo contrario.
        </li>
        <li>Las cuentas publicitarias, páginas y píxeles quedan a nombre del cliente.</li>
        <li>
          Nuestro trabajo es generar tráfico calificado, interacciones o clientes potenciales. La atención y el cierre
          de la venta corresponden al equipo comercial del cliente.
        </li>
        <li>
          La aprobación de anuncios, los bloqueos y los cambios de políticas dependen de cada plataforma.
        </li>
      </ul>
    ),
  },
  {
    id: "web",
    title: "Páginas web",
    body: (
      <ul>
        <li>
          El número de páginas, secciones y módulos se define al inicio del proyecto. Las páginas o funciones
          adicionales se cotizan aparte.
        </li>
        <li>
          El <strong>dominio es del cliente</strong>: se registra en su cuenta y lo paga directamente. Si ya tienes uno,
          lo gestionamos; si no, lo creamos y administramos por tu cuenta.
        </li>
        <li>Una vez pagado el proyecto completo, el diseño y el contenido del sitio son del cliente.</li>
        <li>
          El primer año incluye hosting, mantenimiento técnico y garantía. Desde el segundo año se paga un valor anual
          de mantenimiento (espacio web y soporte técnico) según el paquete; no incluye rediseños ni páginas nuevas.
        </li>
        <li>
          Si el valor anual no se renueva, el sitio pasa a un estado de reposo y muestra una página de mantenimiento
          hasta que se regularice. Si decides mudarte a otro proveedor, te entregamos los archivos del diseño para la
          migración.
        </li>
      </ul>
    ),
  },
  {
    id: "modelos",
    title: "Contenido con modelos de marca",
    body: (
      <>
        <ul>
          <li>
            Los derechos de imagen se cuentan desde la fecha de producción: <strong>2 meses de uso orgánico</strong> en
            sesiones de fotografía y videos para redes, <strong>1,5 meses en campañas de Ads</strong> en el servicio de
            contenido publicitario y Ads de 30 días por material en Influencer Made.
          </li>
          <li>
            La imagen del modelo se usa solo dentro de las piezas digitales entregadas por la agencia. No se incluyen,
            salvo acuerdo y pago adicional: el uso en Ads cuando el servicio es orgánico, el uso después del plazo, los
            derechos de por vida ni los soportes físicos (empaques, vallas, material impreso o televisión).
          </li>
          <li>
            Los servicios no incluyen exclusividad. La exclusividad de nicho (que el modelo no trabaje con tu
            competencia) es opcional y su valor depende del tiempo solicitado.
          </li>
          <li>
            Al vencer los derechos, puedes mantener en tu historial las publicaciones orgánicas ya publicadas, pero no
            volver a publicarlas como nuevas ni mantener anuncios activos con ese material sin una extensión de
            derechos.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "resultados",
    title: "Resultados",
    body: (
      <p>
        Trabajamos con metodologías probadas, pero los resultados de marketing y publicidad dependen de factores que no
        controlamos por completo: el mercado, la competencia, el presupuesto, el producto, la atención comercial y las
        políticas de cada plataforma. Nos comprometemos con el trabajo, no con una cifra concreta. Los casos y cifras
        que mostramos son ilustrativos y no garantizan resultados iguales para otro negocio.
      </p>
    ),
  },
  {
    id: "propiedad",
    title: "Propiedad intelectual",
    body: (
      <>
        <p>
          Los textos, la marca, el logotipo, el diseño del sitio, las fotografías, los videos y demás contenidos
          publicados pertenecen a {LEGAL.nombreComercial} o se usan con autorización de sus titulares, incluidos los
          clientes cuyos trabajos aparecen en el portafolio.
        </p>
        <p>
          No está permitido copiar, reproducir, distribuir ni modificar estos contenidos con fines comerciales sin
          autorización escrita. Puedes compartir enlaces a nuestras páginas y citar fragmentos breves de los artículos
          indicando la fuente.
        </p>
        <p>
          En los servicios, el cliente recibe el derecho de uso de los entregables finales una vez pagados en su
          totalidad. Podemos mostrar hasta el 15% del material producido, o parte de la experiencia de crecimiento del
          cliente, en nuestro portafolio profesional, sin publicar información confidencial.
        </p>
      </>
    ),
  },
  {
    id: "ia",
    title: "Inteligencia artificial",
    body: (
      <p>
        Está prohibido usar nuestro contenido, y en especial la imagen, el rostro o la voz de los modelos, para entrenar
        modelos de inteligencia artificial, crear clones digitales o modificar su imagen con IA.
      </p>
    ),
  },
  {
    id: "uso",
    title: "Uso adecuado del sitio",
    body: (
      <p>
        Te comprometes a no utilizar el sitio para fines ilícitos, a no intentar acceder sin autorización a sus sistemas
        y a no realizar acciones que puedan dañarlo, sobrecargarlo o afectar a otros usuarios.
      </p>
    ),
  },
  {
    id: "enlaces",
    title: "Enlaces a terceros",
    body: (
      <p>
        El sitio contiene enlaces a servicios de terceros, como WhatsApp y redes sociales. No controlamos esos servicios
        ni respondemos por su contenido o sus políticas; te recomendamos revisar sus propios términos y políticas de
        privacidad.
      </p>
    ),
  },
  {
    id: "responsabilidad",
    title: "Limitación de responsabilidad",
    body: (
      <p>
        Procuramos que la información del sitio sea correcta y esté actualizada, pero puede contener errores u
        omisiones. No respondemos por decisiones tomadas únicamente con base en el contenido informativo del sitio, ni
        por interrupciones o fallas técnicas ajenas a nuestro control, incluidas las de plataformas de terceros.
      </p>
    ),
  },
  {
    id: "datos",
    title: "Datos personales",
    body: (
      <p>
        El tratamiento de los datos que nos compartes se explica en nuestra{" "}
        <Link href="/politica-de-privacidad">Política de privacidad</Link>.
      </p>
    ),
  },
  {
    id: "ley",
    title: "Ley aplicable y jurisdicción",
    body: (
      <p>
        Estos términos se rigen por las leyes de la República del Ecuador. Cualquier controversia se intentará resolver
        primero de forma directa y amistosa escribiendo a <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>. De no
        lograrse un acuerdo, se buscará una mediación y, si no prospera, se someterá a los jueces competentes de la
        ciudad de Quito.
      </p>
    ),
  },
  {
    id: "cambios",
    title: "Cambios en estos términos",
    body: (
      <p>
        Podemos modificar estos términos en cualquier momento. La versión vigente es la publicada en esta página, con su
        fecha de última actualización.
      </p>
    ),
  },
];

export default function TerminosYCondiciones() {
  return (
    <LegalDoc
      title="Términos y condiciones"
      intro="Las reglas de uso de este sitio y las condiciones generales con las que prestamos nuestros servicios."
      sections={sections}
      updated={ACTUALIZADO}
    />
  );
}
