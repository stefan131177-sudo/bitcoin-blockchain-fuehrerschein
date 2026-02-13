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
              Stefan Hirt
              <br />
              Albert-Schweitzer-Str. 7
              <br />
              96106 Ebern
              <br />
              Deutschland
            </p>
            <p>
              E-Mail: mcn.mindsetcashflow@gmail.com
              <br />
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
              Wir behandeln personenbezogene Daten vertraulich und entsprechend der
              gesetzlichen Datenschutzvorschriften (insbesondere DSGVO).
            </p>
            <p>
              Diese Website dient ausschließlich Informations- und Bildungszwecken im
              Bereich Bitcoin und Blockchain.
            </p>
          </section>

          {/* 3. Hosting */}
          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              3. Hosting über Vercel
            </h2>
            <p>
              Diese Website wird bei Vercel Inc. gehostet. Beim Aufruf der Website werden
              technisch notwendige Daten verarbeitet (z. B. IP-Adresse, Datum und Uhrzeit
              des Zugriffs, Browsertyp, Betriebssystem), um die Website auszuliefern und zu
              schützen (z. B. Betriebssicherheit, Missbrauchserkennung).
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
              Diese Website verwendet den LocalStorage deines Browsers zur Speicherung von
              Kursfortschritt, Quiz-Ergebnissen und ggf. dem eingegebenen Namen für
              Zertifikate.
            </p>
            <p>
              Diese Daten werden ausschließlich lokal im Browser gespeichert und nicht
              dauerhaft serverseitig gespeichert oder an Dritte weitergegeben.
            </p>
          </section>

          {/* 5. Zertifikate */}
          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              5. Zertifikate & PDF-Erstellung
            </h2>
            <p>
              Zur Erstellung eines personalisierten Zertifikats werden Vor- und Nachname,
              Abschlussdatum sowie eine automatisch generierte Zertifikats-ID verarbeitet.
            </p>
            <p>
              Die Verarbeitung dient ausschließlich der Erstellung des PDF-Zertifikats.
              Eine dauerhafte Speicherung auf dem Server findet nicht statt.
            </p>
          </section>

          {/* 6. Cookies / Login */}
          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              6. Cookies & Sitzungen (Login)
            </h2>
            <p>
              Diese Website verwendet technisch notwendige Cookies, um grundlegende
              Funktionen bereitzustellen – insbesondere den Login und den Zugriff auf
              geschützte Kursbereiche.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <span className="font-semibold">Art:</span> technisch notwendiges
                Session-/Login-Cookie
              </li>
              <li>
                <span className="font-semibold">Zweck:</span> Aufrechterhaltung der
                Benutzersitzung (Authentifizierung)
              </li>
              <li>
                <span className="font-semibold">Speicherdauer:</span> bis zum Logout oder
                je nach Konfiguration maximal bis zu 30 Tage
              </li>
              <li>
                <span className="font-semibold">Rechtsgrundlage:</span> Art. 6 Abs. 1
                lit. f DSGVO (berechtigtes Interesse an sicherem Betrieb) bzw. Art. 6
                Abs. 1 lit. b DSGVO, sofern es zur Vertragserfüllung erforderlich ist
              </li>
            </ul>
            <p>
              Diese Website verwendet keine Cookies zu Tracking-, Analyse- oder
              Marketingzwecken.
            </p>
            <p>
              Du kannst Cookies über die Einstellungen deines Browsers löschen oder
              deaktivieren. Dadurch kann die Funktionalität (z. B. Login) eingeschränkt
              sein.
            </p>
          </section>

          {/* 7. Telegram */}
          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              7. Telegram (externer Dienst)
            </h2>
            <p>
              Diese Website enthält einen Link zu einem externen Telegram-Kanal bzw. einer
              Telegram-Gruppe. Beim Anklicken des Links verlässt du diese Website.
            </p>
            <p>
              Telegram ist ein externer Dienst der Telegram FZ-LLC, Dubai (Vereinigte
              Arabische Emirate). Wir haben keinen Einfluss auf die Verarbeitung
              personenbezogener Daten durch Telegram.
            </p>
            <p>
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

          {/* 8. Digistore24 (Zahlungsabwicklung) */}
          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              8. Digistore24 (Zahlungsabwicklung)
            </h2>
            <p>
              Sofern du unser Angebot über Digistore24 erwirbst, erfolgt die
              Zahlungsabwicklung und Bestellverwaltung über die Digistore24 GmbH.
              Digistore24 verarbeitet personenbezogene Daten in eigener Verantwortung im
              Rahmen der Bestellabwicklung.
            </p>
            <p>
              Weitere Informationen findest du in der Datenschutzerklärung von Digistore24:{" "}
              <a
                href="https://www.digistore24.com/page/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                https://www.digistore24.com/page/privacy
              </a>
            </p>
          </section>

          {/* 9. Rechte */}
          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">9. Deine Rechte</h2>
            <p>
              Du hast – im Rahmen der gesetzlichen Voraussetzungen – das Recht auf
              Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung sowie
              Widerspruch gegen die Verarbeitung deiner personenbezogenen Daten. Außerdem
              hast du ggf. ein Recht auf Datenübertragbarkeit.
            </p>
          </section>

          {/* 10. Stand */}
          <section className="text-sm text-white/60">Stand: Februar 2026</section>
        </>
      ) : (
        <>
          {/* EN VERSION */}
          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              1. Data Controller
            </h2>
            <p>
              Stefan Hirt
              <br />
              Albert-Schweitzer-Str. 7
              <br />
              96106 Ebern
              <br />
              Germany
            </p>
            <p>
              Email: mcn.mindsetcashflow@gmail.com
              <br />
              Phone: +49 171 2900233
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              2. General Information
            </h2>
            <p>
              Protecting your personal data is important to us. This website serves
              educational and informational purposes only. We process personal data in
              accordance with applicable data protection laws (including GDPR).
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              3. Hosting (Vercel)
            </h2>
            <p>
              This website is hosted by Vercel Inc. When you access the site, technically
              necessary data may be processed (e.g., IP address, time of access, browser
              type, operating system) to deliver and protect the service (e.g., security,
              abuse prevention).
            </p>
            <p>
              Legal basis: Art. 6(1)(f) GDPR (legitimate interest).
            </p>
            <p>
              Vercel privacy policy:{" "}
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

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              4. Local Storage (Progress & Certificates)
            </h2>
            <p>
              Course progress, quiz results and (if provided) a name for certificate
              personalization may be stored in your browser’s local storage.
            </p>
            <p>
              This information is stored locally in your browser and is not permanently
              stored on our servers or shared with third parties.
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              5. Certificates & PDF generation
            </h2>
            <p>
              To generate a personalized certificate, we process your name, completion
              date, and an automatically generated certificate ID.
            </p>
            <p>
              Processing is solely for creating the PDF certificate. We do not permanently
              store this information on the server.
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              6. Cookies & sessions (Login)
            </h2>
            <p>
              This website uses technically necessary cookies to provide core features,
              especially login and access to protected course areas.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <span className="font-semibold">Type:</span> technically necessary
                session/login cookie
              </li>
              <li>
                <span className="font-semibold">Purpose:</span> maintain the user session
                (authentication)
              </li>
              <li>
                <span className="font-semibold">Retention:</span> until logout or, depending
                on configuration, up to 30 days
              </li>
              <li>
                <span className="font-semibold">Legal basis:</span> Art. 6(1)(f) GDPR
                (legitimate interest in secure operation) and/or Art. 6(1)(b) GDPR where
                necessary for contract performance
              </li>
            </ul>
            <p>This website does not use tracking, analytics, or marketing cookies.</p>
            <p>
              You can delete or disable cookies in your browser settings. This may limit
              site functionality (e.g., login).
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">
              7. Telegram (external service)
            </h2>
            <p>
              This website links to an external Telegram channel or group. By clicking the
              link, you leave our website.
            </p>
            <p>
              Telegram is operated by Telegram FZ-LLC, Dubai (UAE). We have no control over
              Telegram’s data processing practices.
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
              8. Digistore24 (payment processing)
            </h2>
            <p>
              If you purchase our offer via Digistore24, order management and payment
              processing are handled by Digistore24. Digistore24 processes personal data as
              an independent controller for order fulfillment.
            </p>
            <p>
              Digistore24 privacy policy:{" "}
              <a
                href="https://www.digistore24.com/page/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                https://www.digistore24.com/page/privacy
              </a>
            </p>
          </section>

          <section className="space-y-3 text-white/80">
            <h2 className="text-lg font-semibold text-white">9. Your Rights</h2>
            <p>
              You have the right to access, rectification, erasure, restriction of
              processing, objection to processing, and (where applicable) data portability
              under the conditions of the GDPR.
            </p>
          </section>

          <section className="text-sm text-white/60">
            Last updated: February 2026
          </section>
        </>
      )}
    </div>
  );
}
