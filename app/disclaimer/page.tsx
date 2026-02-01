"use client";

import { useLang } from "@/i18n/useLang";

export default function DisclaimerPage() {
  const { lang, ready } = useLang();
  if (!ready) return null;

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <h1 className="text-3xl font-semibold">
        {lang === "de" ? "Disclaimer" : "Disclaimer"}
      </h1>

      {lang === "de" ? (
        <>
          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              1. Keine Finanz- oder Anlageberatung
            </h2>
            <p>
              Die Inhalte dieser Website dienen ausschließlich der allgemeinen Information
              und Weiterbildung. Sie stellen keine Finanz-, Anlage-, Steuer- oder
              Rechtsberatung dar und ersetzen keine individuelle Beratung durch
              qualifizierte Fachpersonen.
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              2. Keine Empfehlung zum Kauf/Verkauf
            </h2>
            <p>
              Es wird keine Empfehlung oder Aufforderung ausgesprochen, Kryptowährungen,
              digitale Vermögenswerte oder andere Finanzprodukte zu kaufen, zu verkaufen
              oder zu halten. Entscheidungen triffst du eigenverantwortlich und auf
              eigenes Risiko.
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              3. Risiken von Bitcoin & digitalen Assets
            </h2>
            <p>
              Bitcoin und digitale Vermögenswerte sind volatil und können starken
              Wertschwankungen unterliegen. Es besteht das Risiko eines teilweisen oder
              vollständigen Verlustes. Informiere dich gründlich, bevor du Entscheidungen
              triffst.
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              4. Technische Inhalte & Selbstverwahrung
            </h2>
            <p>
              Inhalte zu Wallets, Self-Custody, Sicherheit oder Transaktionen erfolgen ohne
              Gewähr. Setups, Geräte, Software-Versionen und Sicherheitslagen können sich
              ändern. Verwende Best Practices und prüfe Informationen stets zusätzlich.
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              5. Haftungsausschluss
            </h2>
            <p>
              Wir übernehmen keine Haftung für Schäden, Verluste oder entgangene Gewinne,
              die direkt oder indirekt durch die Nutzung der Inhalte entstehen — soweit
              gesetzlich zulässig.
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              6. Externe Links
            </h2>
            <p>
              Diese Website kann Links zu externen Seiten enthalten (z. B. Telegram).
              Für Inhalte, Verfügbarkeit und Datenschutz dieser externen Angebote
              übernehmen wir keine Verantwortung.
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              7. Rechtswirksamkeit
            </h2>
            <p>
              Sollte eine Bestimmung dieses Disclaimers unwirksam sein oder werden, bleibt
              die Wirksamkeit der übrigen Bestimmungen unberührt.
            </p>
          </section>
        </>
      ) : (
        <>
          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              1. No financial or investment advice
            </h2>
            <p>
              The content on this website is provided for general information and
              educational purposes only. It does not constitute financial, investment,
              tax, or legal advice and does not replace professional advice.
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              2. No recommendation to buy/sell
            </h2>
            <p>
              Nothing here should be interpreted as a recommendation or solicitation to
              buy, sell, or hold cryptocurrencies, digital assets, or any financial product.
              You act at your own discretion and risk.
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              3. Risks of Bitcoin & digital assets
            </h2>
            <p>
              Bitcoin and digital assets can be highly volatile and may experience
              significant price fluctuations. You may lose part or all of your capital.
              Do your own research before making decisions.
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              4. Technical information & self-custody
            </h2>
            <p>
              Information about wallets, self-custody, security, or transactions is provided
              without warranty. Setups, devices, software versions, and security conditions
              may change. Always verify and follow best practices.
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              5. Limitation of liability
            </h2>
            <p>
              To the extent permitted by law, we accept no liability for damages, losses,
              or lost profits arising directly or indirectly from the use of this website
              or its content.
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              6. External links
            </h2>
            <p>
              This website may contain links to external services (e.g., Telegram). We are
              not responsible for the content, availability, or privacy practices of these
              external sites.
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              7. Severability
            </h2>
            <p>
              If any provision of this disclaimer is held to be invalid, the remaining
              provisions shall remain in full force and effect.
            </p>
          </section>
        </>
      )}
    </div>
  );
}
