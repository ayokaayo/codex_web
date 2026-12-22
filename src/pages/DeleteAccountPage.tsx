import { LegalLayout, GoldDivider } from '../components/layout/LegalLayout';
import { Section, List, ListItem, TextLink } from '../components/layout/LegalContent';

const CONTACT_EMAIL = 'hi@codextarot.com';

export function DeleteAccountPage() {
  return (
    <LegalLayout title="Delete Your Data" subtitle="How to remove what Codex Tarot stores about you">
      <p className="font-garamond text-lg text-text-primary leading-relaxed text-center mb-10">
        Codex Tarot has no accounts or passwords. Your data is linked to a random identifier for your installation.
      </p>

      <Section title="On Your Device">
        <p>
          To remove the settings and Card of the Day stored on your phone, clear the app's data in your Android settings or uninstall the app.
        </p>
      </Section>

      <GoldDivider />

      <Section title="On Our Server">
        <p>
          Write to <TextLink href={`mailto:${CONTACT_EMAIL}?subject=Data%20deletion%20request`}>{CONTACT_EMAIL}</TextLink> and ask us to delete your data. To help us find it, please include:
        </p>
        <List>
          <ListItem>
            Your Google Play order number, if you have subscribed. It starts with GPA and is in your receipt.
          </ListItem>
          <ListItem>
            If you have not subscribed, the approximate date you installed the app, and the dates, spreads and cards of any readings you remember.
          </ListItem>
        </List>
        <p>
          Please don't uninstall the app until we have replied, in case we need more details. We will answer within one month.
        </p>
      </Section>

      <GoldDivider />

      <Section title="What We Delete">
        <List>
          <ListItem>
            Your questions and readings from the last 30 days, and the record of older ones. Their text is already deleted automatically after 30 days
          </ListItem>
          <ListItem>
            Usage records linked to your identifier
          </ListItem>
          <ListItem>
            Your notification token
          </ListItem>
          <ListItem>
            Promo code redemptions
          </ListItem>
        </List>
        <p>
          We may keep purchase records where the law requires it. Google keeps its own record of your purchases.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Your Subscription">
        <p>
          Deleting your data does not cancel a subscription. Cancel it first in your <TextLink href="https://play.google.com/store/account/subscriptions">Google Play subscriptions</TextLink> to stop future charges.
        </p>
      </Section>
    </LegalLayout>
  );
}
