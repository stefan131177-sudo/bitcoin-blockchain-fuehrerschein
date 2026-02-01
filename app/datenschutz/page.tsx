"use client";

import { useLang } from "@/i18n/useLang";

export default function DatenschutzPage() {
  const { lang, ready } = useLang();
  if (!ready) return null;

  return (
    <div className="max-w-3xl mx-auto space-y-10">
      <h1 className="text-3xl font-semibold">
        {lang === "de" ? "Datenschutzerklärung" : "Privacy Policy"}
      </h1>

      {lang === "de" ? (
        <>
          {/* 1. Verantwortlicher */}
          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              1. Verantwortlicher
            </h2>
            <p>
              Stefan Hirt<br />
              Albert-Schweitzer-Str. 7<br />
              96106 Ebern<br />
              Deutschland
            </p>
            <p>
              E-Mail: mcn.mindsetcashflow@gmail.com<br />
              Telefon: +49 171 2900233
            </p>
          </section>

          {/* 2. Allgemeine Hinweise */}
          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              2. Allgemeine Hinweise
            </h2>
            <p>
              Der Schutz deiner persönlichen Daten ist uns ein besonderes Anliegen.
              Wir behandeln deine personenbezogenen Daten vertraulich und entsprechend
              der gesetzlichen Datenschutzvorschriften (DSGVO).
            </p>
            <p>
              Diese Website dient ausschließlich Informations- und Bildungszwecken
              im Bereich Bitcoin und Blockchain.
            </p>
          </section>

          {/* 3. Hosting */}
          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              3. Hosting über Vercel
            </h2>
            <p>
              Diese Website wird bei Vercel Inc., 440 N Barranca Ave #4133,
              Covina, CA 91723, USA, gehostet.
            </p>
            <p>
              Beim Aufruf der Website werden technisch notwendige Daten verarbeitet,
              insbesondere IP-Adresse, Datum und Uhrzeit des Zugriffs,
              Browsertyp und Betriebssystem.
            </p>
            <p>
              Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse).
            </p>
            <p>
              Datenschutzerklärung von Vercel:{" "}
              <a
                href="https://vercel.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                https://vercel.com/legal/privacy-policy
              </a>
            </p>
          </section>

          {/* 4. LocalStorage */}
          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              4. LocalStorage (Kursfortschritt & Zertifikate)
            </h2>
            <p>
              Diese Website verwendet den LocalStorage des Browsers zur Speicherung
              von Kursfortschritt, Quiz-Ergebnissen und dem eingegebenen Namen
              für Zertifikate.
            </p>
            <p>
              Die Daten werden ausschließlich lokal im Browser gespeichert und
              nicht dauerhaft serverseitig gespeichert oder an Dritte weitergegeben.
            </p>
          </section>

          {/* 5. Zertifikate */}
          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              5. Zertifikate & PDF-Erstellung
            </h2>
            <p>
              Zur Erstellung eines personalisierten Zertifikats werden Vor- und
              Nachname, Abschlussdatum sowie eine automatisch generierte
              Zertifikats-ID verarbeitet.
            </p>
            <p>
              Die Verarbeitung dient ausschließlich der Erstellung des PDF-Zertifikats.
              Eine dauerhafte Speicherung auf dem Server findet nicht statt.
            </p>
          </section>

          {/* 6. Cookies */}
          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              6. Cookies
            </h2>
            <p>
              Diese Website verwendet keine Cookies zu Tracking-, Analyse-
              oder Marketingzwecken.
            </p>
          </section>

          {/* 7. Telegram */}
          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              7. Telegram (externer Dienst)
            </h2>
            <p>
              Diese Website enthält einen Link zu einem externen Telegram-Kanal
              bzw. einer Telegram-Gruppe. Beim Anklicken des Links verlässt du
              diese Website.
            </p>
            <p>
              Telegram ist ein externer Dienst der Telegram FZ-LLC,
              Dubai (Vereinigte Arabische Emirate). Wir haben keinen Einfluss
              auf die Verarbeitung personenbezogener Daten durch Telegram.
            </p>
            <p>
              Die Nutzung von Telegram erfolgt auf eigene Verantwortung.
              Es gelten die Datenschutzbestimmungen von Telegram:{" "}
              <a
                href="https://telegram.org/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                https://telegram.org/privacy
              </a>
            </p>
          </section>

          {/* 8. Rechte */}
          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              8. Deine Rechte
            </h2>
            <p>
              Du hast das Recht auf Auskunft, Berichtigung, Löschung,
              Einschränkung der Verarbeitung sowie Widerruf erteilter
              Einwilligungen gemäß DSGVO.
            </p>
          </section>

          {/* 9. Stand */}
          <section className="text-sm text-white/60">
            Stand: Januar 2026
          </section>
        </>
      ) : (
        <>
          {/* EN VERSION */}
          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              1. Data Controller
            </h2>
            <p>
              Stefan Hirt<br />
              Albert-Schweitzer-Str. 7<br />
              96106 Ebern<br />
              Germany
            </p>
            <p>
              Email: mcn.mindsetcashflow@gmail.com<br />
              Phone: +49 171 2900233
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              2. General Information
            </h2>
            <p>
              Protecting your personal data is important to us. This website
              serves educational and informational purposes only.
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              3. Hosting (Vercel)
            </h2>
            <p>
              This website is hosted by Vercel Inc., USA. Technical access data
              such as IP address, browser type and time of access are processed
              for operational security.
            </p>
            <p>
              Legal basis: Art. 6(1)(f) GDPR (legitimate interest).
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              4. Local Storage
            </h2>
            <p>
              Course progress, quiz results and certificate names are stored
              exclusively in the browser’s local storage. No permanent
              server-side storage takes place.
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              5. Certificates
            </h2>
            <p>
              Personal data used to generate certificates is processed solely
              for PDF creation and is not permanently stored.
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              6. Cookies
            </h2>
            <p>This website does not use tracking or marketing cookies.</p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              7. Telegram (external service)
            </h2>
            <p>
              This website links to an external Telegram channel or group.
              By clicking the link, you leave our website.
            </p>
            <p>
              Telegram is operated by Telegram FZ-LLC, Dubai (UAE).
              We have no control over Telegram’s data processing practices.
            </p>
            <p>
              Telegram’s privacy policy applies:{" "}
              <a
                href="https://telegram.org/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                https://telegram.org/privacy
              </a>
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              8. Your Rights
            </h2>
            <p>
              You have the right to access, rectification, erasure, restriction
              of processing and withdrawal of consent in accordance with GDPR.
            </p>
          </section>

          <section className="text-sm text-white/60">
            Last updated: January 2026
          </section>
        </>
      )}
    </div>
  );
}
