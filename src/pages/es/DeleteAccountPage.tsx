import { LegalLayout, GoldDivider } from '../../components/layout/LegalLayout';
import { Section, List, ListItem, TextLink } from '../../components/layout/LegalContent';

const CONTACT_EMAIL = 'hi@codextarot.com';

export function DeleteAccountPage() {
  return (
    <LegalLayout title="Eliminar tus datos" subtitle="Cómo borrar lo que Codex Tarot guarda sobre ti">
      <p className="font-garamond text-lg text-text-primary leading-relaxed text-center mb-10">
        Codex Tarot no tiene cuentas ni contraseñas. Tus datos están vinculados a un identificador aleatorio de tu instalación.
      </p>

      <Section title="En tu dispositivo">
        <p>
          Para borrar los ajustes y la carta del día guardados en tu teléfono, borra los datos de la app en los ajustes de Android o desinstálala.
        </p>
      </Section>

      <GoldDivider />

      <Section title="En nuestro servidor">
        <p>
          Escribe a <TextLink href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Solicitud de eliminación de datos')}`}>{CONTACT_EMAIL}</TextLink> y pídenos que eliminemos tus datos. Para ayudarnos a encontrarlos, incluye:
        </p>
        <List>
          <ListItem>
            Tu número de pedido de Google Play, si te has suscrito. Empieza por GPA y aparece en tu recibo.
          </ListItem>
          <ListItem>
            Si no te has suscrito, la fecha aproximada en que instalaste la app, y las fechas, tiradas y cartas de las lecturas que recuerdes.
          </ListItem>
        </List>
        <p>
          No desinstales la app hasta que te hayamos respondido, por si necesitamos más detalles. Contestaremos en el plazo de un mes.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Qué eliminamos">
        <List>
          <ListItem>
            Tus preguntas y lecturas de los últimos 30 días, y el registro de las anteriores. Su texto ya se elimina automáticamente a los 30 días
          </ListItem>
          <ListItem>
            Los registros de uso vinculados a tu identificador
          </ListItem>
          <ListItem>
            Tu token de notificaciones
          </ListItem>
          <ListItem>
            Los códigos promocionales canjeados
          </ListItem>
        </List>
        <p>
          Podemos conservar los registros de compra cuando la ley lo exija. Google mantiene su propio registro de tus compras.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Tu suscripción">
        <p>
          Eliminar tus datos no cancela la suscripción. Cancélala antes en tus <TextLink href="https://play.google.com/store/account/subscriptions">suscripciones de Google Play</TextLink> para evitar cargos futuros.
        </p>
      </Section>
    </LegalLayout>
  );
}
