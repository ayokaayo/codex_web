import { LegalLayout, GoldDivider } from '../../components/layout/LegalLayout';
import { Section, List, ListItem, TextLink } from '../../components/layout/LegalContent';

const CONTACT_EMAIL = 'hi@codextarot.com';

export function PrivacyPage() {
  return (
    <LegalLayout title="Política de privacidad" subtitle="Qué recogemos, por qué y quién lo trata">
      <p className="text-sm text-text-secondary text-center mb-10 font-garamond">Última actualización: 22 de diciembre de 2026</p>

      <Section title="Quiénes somos">
        <p>
          Codex Tarot es un desarrollo de Miguel Angelo, con sede en España, responsable de tus datos. Esta política cubre la app Codex Tarot y este sitio web. Para cualquier pregunta o solicitud, escribe a <TextLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</TextLink>.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Qué recogemos">
        <p>
          No hay que crear una cuenta, y no te pedimos tu nombre ni tu correo electrónico. La app asigna a tu instalación un identificador aleatorio y lo usa para registrar lo siguiente:
        </p>
        <List>
          <ListItem>
            <strong>Tu pregunta y tus cartas:</strong> se envían a nuestro servidor y a nuestro proveedor de IA para escribir la lectura. En las lecturas de una, tres y cinco cartas, tu pregunta, las cartas y la lectura terminada se guardan en nuestra base de datos junto a tu identificador durante 30 días.
          </ListItem>
          <ListItem>
            <strong>Carta del día:</strong> la carta se envía a nuestro servidor y a nuestro proveedor de IA para escribir su texto breve. El texto se guarda en tu dispositivo. Registramos que se ha generado, pero no guardamos el texto en nuestra base de datos.
          </ListItem>
          <ListItem>
            <strong>Uso:</strong> cuántas lecturas has hecho, el tipo de tirada, la hora y la cantidad de texto procesada por la IA. Sirve para aplicar los límites gratuitos y saber cuánto cuestan las lecturas.
          </ListItem>
          <ListItem>
            <strong>Estado de la suscripción:</strong> el plan que tienes y si está activo. Google Play gestiona el pago, y nunca vemos los datos de tu tarjeta.
          </ListItem>
          <ListItem>
            <strong>Códigos promocionales:</strong> qué código se canjeó y cuándo, si usas alguno.
          </ListItem>
          <ListItem>
            <strong>Notificaciones:</strong> si las permites, un token que nos permite enviar mensajes a tu dispositivo.
          </ListItem>
          <ListItem>
            <strong>Correos:</strong> tu dirección y tu mensaje, si nos escribes.
          </ListItem>
        </List>
        <p>
          Evita incluir nombres, datos de salud u otra información sensible en tus preguntas.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Lecturas con IA">
        <p>
          Las lecturas las escribe una inteligencia artificial, no una persona. Tu pregunta y las cartas que salen se envían a Anthropic, cuyos modelos Claude generan el texto.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Para qué los usamos">
        <List>
          <ListItem>
            Para ofrecerte las lecturas, la carta del día y tu suscripción, según lo acordado en nuestros términos.
          </ListItem>
          <ListItem>
            Para aplicar los límites gratuitos, controlar los costes, corregir fallos y evitar abusos, que es nuestro interés legítimo.
          </ListItem>
          <ListItem>
            Para enviarte notificaciones, si nos has dado permiso. Puedes desactivarlas en la app o en los ajustes de tu dispositivo.
          </ListItem>
          <ListItem>
            Para cumplir obligaciones legales.
          </ListItem>
        </List>
        <p>
          No vendemos tus datos. La app no contiene publicidad ni herramientas de analítica. Si añadimos analítica a la app, actualizaremos antes esta política.
        </p>
        <p>
          Este sitio web cuenta las visitas sin cookies, por nuestro interés legítimo en saber cómo se usa. De cada visita vemos la página, el sitio del que vienes, tu ubicación aproximada y el tipo de navegador y dispositivo. Vemos totales, no quién eres. Las visitas repetidas se reconocen durante un máximo de 24 horas con un código calculado a partir de tu petición, que después se descarta.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Quién los trata">
        <p>
          Estas empresas tratan datos para que la app y el sitio web funcionen:
        </p>
        <List>
          <ListItem>
            <strong>Anthropic:</strong> escribe las lecturas. <TextLink href="https://www.anthropic.com/legal/privacy">Política de privacidad</TextLink>
          </ListItem>
          <ListItem>
            <strong>Supabase:</strong> aloja nuestro servidor y guarda nuestra base de datos en la UE. <TextLink href="https://supabase.com/privacy">Política de privacidad</TextLink>
          </ListItem>
          <ListItem>
            <strong>RevenueCat:</strong> gestiona el estado de las suscripciones. <TextLink href="https://www.revenuecat.com/privacy">Política de privacidad</TextLink>
          </ListItem>
          <ListItem>
            <strong>Google:</strong> gestiona los pagos con Google Play y entrega las notificaciones con Firebase. <TextLink href="https://policies.google.com/privacy?hl=es">Política de privacidad</TextLink>
          </ListItem>
          <ListItem>
            <strong>Expo:</strong> entrega las notificaciones y las actualizaciones de la app. <TextLink href="https://expo.dev/privacy">Política de privacidad</TextLink>
          </ListItem>
          <ListItem>
            <strong>Vercel:</strong> aloja este sitio web y cuenta las visitas. <TextLink href="https://vercel.com/legal/privacy-policy">Política de privacidad</TextLink>
          </ListItem>
        </List>
        <p>
          Algunas de estas empresas tratan datos fuera del Espacio Económico Europeo, también en Estados Unidos.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Cuánto tiempo los conservamos">
        <p>
          Tus preguntas y las lecturas terminadas se eliminan automáticamente de nuestra base de datos a los 30 días. Conservamos un registro de que la lectura se hizo, con su fecha, tirada y cartas, pero sin tu pregunta ni el texto. Ese registro y los demás datos de nuestro servidor se conservan hasta que nos pidas que los eliminemos. Los ajustes y tu última carta del día se guardan también en tu dispositivo, y se borran cuando borras los datos de la app o la desinstalas.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Tus derechos">
        <p>
          Puedes pedirnos una copia de tus datos, o que los corrijamos, los eliminemos, limitemos su uso o dejemos de usarlos. Escribe a <TextLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</TextLink> y responderemos en el plazo de un mes. En <TextLink href="/es/delete-account">Eliminar tus datos</TextLink> explicamos qué debes incluir.
        </p>
        <p>
          También puedes reclamar ante tu autoridad de protección de datos. En España es la <TextLink href="https://www.aepd.es">Agencia Española de Protección de Datos</TextLink>.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Menores">
        <p>
          Codex Tarot no está dirigido a menores de 13 años. Si crees que un menor nos ha enviado información personal, escribe a <TextLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</TextLink> y la eliminaremos.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Cambios">
        <p>
          Publicaremos cualquier versión nueva en esta página y actualizaremos la fecha del principio.
        </p>
      </Section>
    </LegalLayout>
  );
}
