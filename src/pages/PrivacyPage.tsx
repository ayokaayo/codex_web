import { LegalLayout, GoldDivider } from '../components/layout/LegalLayout';
import { Section, List, ListItem, TextLink } from '../components/layout/LegalContent';

const CONTACT_EMAIL = 'hi@codextarot.com';

export function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" subtitle="What we collect, why, and who handles it">
      <p className="text-sm text-text-secondary text-center mb-10 font-garamond">Last updated: December 22, 2026</p>

      <Section title="Who We Are">
        <p>
          Codex Tarot is developed by Miguel Angelo, based in Spain, who is responsible for your data. This policy covers the Codex Tarot app and this website. For any question or request, write to <TextLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</TextLink>.
        </p>
      </Section>

      <GoldDivider />

      <Section title="What We Collect">
        <p>
          There is no account to create, and we don't ask for your name or email address. The app gives your installation a random identifier and uses it to keep track of the following:
        </p>
        <List>
          <ListItem>
            <strong>Your question and cards:</strong> sent to our server and to our AI provider to write your reading. For one, three and five card readings, your question, the cards and the finished reading are saved in our database with your identifier for 30 days.
          </ListItem>
          <ListItem>
            <strong>Card of the Day:</strong> the card is sent to our server and to our AI provider to write its short text. The text is kept on your device. We record that it was made, but we don't save the text in our database.
          </ListItem>
          <ListItem>
            <strong>Usage:</strong> how many readings you have made, the type of spread, the time and the amount of AI text processed. This applies the free limits and tells us what readings cost.
          </ListItem>
          <ListItem>
            <strong>Subscription status:</strong> the plan you have and whether it is active. Google Play handles your payment, and we never see your card details.
          </ListItem>
          <ListItem>
            <strong>Promo codes:</strong> which code was redeemed and when, if you use one.
          </ListItem>
          <ListItem>
            <strong>Notifications:</strong> if you allow them, a token that lets us send messages to your device.
          </ListItem>
          <ListItem>
            <strong>Emails:</strong> your address and message, if you write to us.
          </ListItem>
        </List>
        <p>
          Please avoid including names, health details or other sensitive information in your questions.
        </p>
      </Section>

      <GoldDivider />

      <Section title="AI Readings">
        <p>
          Readings are written by artificial intelligence, not by a person. Your question and the cards drawn are sent to Anthropic, whose Claude models generate the text.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Why We Use It">
        <List>
          <ListItem>
            To provide the readings, the Card of the Day and your subscription, as agreed in our terms.
          </ListItem>
          <ListItem>
            To apply the free limits, control costs, fix faults and prevent abuse, which is our legitimate interest.
          </ListItem>
          <ListItem>
            To send notifications, if you have given permission. You can turn them off in the app or in your device settings.
          </ListItem>
          <ListItem>
            To meet legal obligations.
          </ListItem>
        </List>
        <p>
          We don't sell your data. The app contains no advertising and no analytics tools. If we add analytics to the app, we will update this policy first.
        </p>
        <p>
          This website counts visits without cookies, which is our legitimate interest in knowing how it is used. For each visit we see the page, the site you came from, your approximate location, and your type of browser and device. We see totals, not who you are. Repeat visits are recognised for up to 24 hours by a code calculated from your request, which is then discarded.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Who Handles It">
        <p>
          These companies process data to make the app and website work:
        </p>
        <List>
          <ListItem>
            <strong>Anthropic:</strong> writes the readings. <TextLink href="https://www.anthropic.com/legal/privacy">Privacy policy</TextLink>
          </ListItem>
          <ListItem>
            <strong>Supabase:</strong> runs our server and stores our database in the EU. <TextLink href="https://supabase.com/privacy">Privacy policy</TextLink>
          </ListItem>
          <ListItem>
            <strong>RevenueCat:</strong> manages subscription status. <TextLink href="https://www.revenuecat.com/privacy">Privacy policy</TextLink>
          </ListItem>
          <ListItem>
            <strong>Google:</strong> handles payments through Google Play and delivers notifications through Firebase. <TextLink href="https://policies.google.com/privacy">Privacy policy</TextLink>
          </ListItem>
          <ListItem>
            <strong>Expo:</strong> delivers notifications and app updates. <TextLink href="https://expo.dev/privacy">Privacy policy</TextLink>
          </ListItem>
          <ListItem>
            <strong>Vercel:</strong> hosts this website and counts visits to it. <TextLink href="https://vercel.com/legal/privacy-policy">Privacy policy</TextLink>
          </ListItem>
        </List>
        <p>
          Some of these companies process data outside the European Economic Area, including in the United States.
        </p>
      </Section>

      <GoldDivider />

      <Section title="How Long We Keep It">
        <p>
          Your questions and finished readings are deleted from our database automatically after 30 days. We keep a record that the reading was made, with its date, spread and cards, but without your question or the text. That record and the other data on our server are kept until you ask us to delete them. Settings and your latest Card of the Day are also stored on your device, and are removed when you clear the app's data or uninstall it.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Your Rights">
        <p>
          You can ask for a copy of your data, or ask us to correct it, delete it, restrict its use or stop using it. Write to <TextLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</TextLink> and we will reply within one month. See <TextLink href="/delete-account">Delete Your Data</TextLink> for what to include.
        </p>
        <p>
          You can also complain to your data protection authority. In Spain this is the <TextLink href="https://www.aepd.es">Agencia Española de Protección de Datos</TextLink>.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Children">
        <p>
          Codex Tarot is not intended for children under 13. If you believe a child has sent us personal information, write to <TextLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</TextLink> and we will delete it.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Changes">
        <p>
          We will post any new version on this page and change the date at the top.
        </p>
      </Section>
    </LegalLayout>
  );
}
