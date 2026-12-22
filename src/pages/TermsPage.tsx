import { LegalLayout, GoldDivider } from '../components/layout/LegalLayout';
import { Section, TextLink } from '../components/layout/LegalContent';

const CONTACT_EMAIL = 'hi@codextarot.com';

export function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" subtitle="The agreement for using Codex Tarot">
      <p className="text-sm text-text-secondary text-center mb-10 font-garamond">Last updated: December 22, 2026</p>

      <Section title="About These Terms">
        <p>
          Codex Tarot is provided by Miguel Angelo, based in Spain. By using the app you agree to these terms. If you don't agree, please don't use it. Questions are welcome at <TextLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</TextLink>.
        </p>
      </Section>

      <GoldDivider />

      <Section title="What the App Does">
        <p>
          Codex Tarot offers readings based on the Tarot de Marseille, for reflection and entertainment. The readings are written by artificial intelligence and can contain mistakes.
        </p>
        <p>
          A reading is not a prediction and is not medical, psychological, legal or financial advice. Don't rely on one for an important decision. If you are in distress or danger, contact a qualified professional or your local emergency service.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Free Use and Codex Pro">
        <p>
          One-card readings are free. Three-card and five-card readings have a monthly free limit, which is shown in the app. Codex Pro is an optional subscription that removes those limits and adds Study mode and a daily Card of the Day.
        </p>
        <p>
          The price is shown before you buy. Subscriptions are sold through Google Play and renew automatically until cancelled. If an offer includes a free period, the subscription renews at the price shown unless you cancel before the period ends.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Cancelling and Refunds">
        <p>
          You can cancel at any time in your <TextLink href="https://play.google.com/store/account/subscriptions">Google Play subscriptions</TextLink>. You keep Pro until the end of the period you have paid for. Uninstalling the app does not cancel a subscription.
        </p>
        <p>
          Refunds are requested through Google Play under its refund policy. This does not affect any refund or withdrawal rights you have by law.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Fair Use">
        <p>
          Please don't use the app to break the law, try to get around its limits, interfere with the service, or copy its content for resale.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Availability">
        <p>
          We work to keep the app running but can't promise that it will always be available or free of errors. We may change or withdraw features. If we end a paid feature, your legal rights as a consumer still apply.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Responsibility">
        <p>
          Nothing in these terms limits responsibility that cannot be limited by law, or your rights as a consumer. Otherwise, we are not responsible for losses that we could not reasonably have foreseen, or for decisions made on the basis of a reading.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Privacy">
        <p>
          Our <TextLink href="/privacy">Privacy Policy</TextLink> explains what data the app uses and who handles it.
        </p>
      </Section>

      <GoldDivider />

      <Section title="Law and Changes">
        <p>
          These terms are governed by the law of Spain. If you live elsewhere as a consumer, you also keep the protection of your own country's mandatory laws and may use its courts.
        </p>
        <p>
          If we change these terms, we will post the new version here and change the date at the top.
        </p>
      </Section>
    </LegalLayout>
  );
}
