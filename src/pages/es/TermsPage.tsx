import { LegalLayout, GoldDivider } from '../../components/layout/LegalLayout';
import { Section, TextLink } from '../../components/layout/LegalContent';

const CONTACT_EMAIL = 'hi@codextarot.com';

export function TermsPage() {
  return (
    <LegalLayout title="Términos del servicio" subtitle="El acuerdo para usar Codex Tarot">
      <p className="text-sm text-text-secondary text-center mb-10 font-garamond">Última actualización: 22 de diciembre de 2026</p>

      <Section title="Sobre estos términos">
        <p>
          Codex Tarot es un servicio de Miguel Angelo, con sede en España. Al usar la app aceptas estos términos. Si no estás de acuerdo, no la uses. Si tienes preguntas, escribe a <TextLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</TextLink>.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Qué hace la app">
        <p>
          Codex Tarot ofrece lecturas basadas en el Tarot de Marsella, para la reflexión y el entretenimiento. Las lecturas las escribe una inteligencia artificial y pueden contener errores.
        </p>
        <p>
          Una lectura no es una predicción ni un consejo médico, psicológico, legal o financiero. No bases en ella una decisión importante. Si estás en peligro o lo estás pasando mal, acude a un profesional cualificado o a los servicios de emergencia de tu zona.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Uso gratuito y Codex Pro">
        <p>
          Las lecturas de una carta son gratuitas. Las de tres y cinco cartas tienen un límite gratuito mensual, que se indica en la app. Codex Pro es una suscripción opcional que elimina esos límites y añade el modo Estudio y una carta del día cada día.
        </p>
        <p>
          El precio se muestra antes de comprar. Las suscripciones se venden a través de Google Play y se renuevan automáticamente hasta que las canceles. Si una oferta incluye un periodo gratuito, la suscripción se renueva al precio indicado salvo que la canceles antes de que termine ese periodo.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Cancelación y reembolsos">
        <p>
          Puedes cancelar en cualquier momento en tus <TextLink href="https://play.google.com/store/account/subscriptions">suscripciones de Google Play</TextLink>. Conservas Pro hasta el final del periodo que hayas pagado. Desinstalar la app no cancela la suscripción.
        </p>
        <p>
          Los reembolsos se solicitan a través de Google Play, según su política de reembolsos. Esto no afecta a los derechos de reembolso o desistimiento que te reconozca la ley.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Uso razonable">
        <p>
          No uses la app para infringir la ley, intentar eludir sus límites, interferir con el servicio o copiar su contenido para revenderlo.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Disponibilidad">
        <p>
          Trabajamos para que la app funcione, pero no podemos garantizar que esté siempre disponible o libre de errores. Podemos cambiar o retirar funciones. Si retiramos una función de pago, conservas tus derechos legales como consumidor.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Responsabilidad">
        <p>
          Nada en estos términos limita la responsabilidad que la ley no permite limitar, ni tus derechos como consumidor. Por lo demás, no respondemos de las pérdidas que no pudiéramos haber previsto razonablemente, ni de las decisiones tomadas a partir de una lectura.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Privacidad">
        <p>
          Nuestra <TextLink href="/es/privacy">política de privacidad</TextLink> explica qué datos usa la app y quién los trata.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Ley aplicable y cambios">
        <p>
          Estos términos se rigen por la ley española. Si eres consumidor y vives en otro lugar, conservas además la protección de las normas imperativas de tu país y puedes acudir a sus tribunales.
        </p>
        <p>
          Si cambiamos estos términos, publicaremos aquí la nueva versión y actualizaremos la fecha del principio.
        </p>
      </Section>
    </LegalLayout>
  );
}
