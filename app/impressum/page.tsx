"use client";

import { useLang } from "@/i18n/useLang";

export default function ImpressumPage() {
  const { lang, ready } = useLang();
  if (!ready) return null;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">
        {lang === "de" ? "Impressum" : "Legal notice"}
      </h1>

      {lang === "de" ? (
        <>
          <section className="space-y-2 text-white/80">
            <h2 className="text-lg font-semibold text-white">Angaben gemäß § 5 TMG</h2>
            <p>
              Stefan Hirt<br />
              Albert-Schweitzer-Str. 7<br />
              96106 Ebern<br />
              Deutschland
            </p>

            <h2 className="text-lg font-semibold text-white mt-6">Kontakt</h2>
            <p>
              Telefon: +49 171 2900233<br />
              E-Mail: mcn.mindsetcashflow@gmail.com
            </p>

            <h2 className="text-lg font-semibold text-white mt-6">Haftungsausschluss</h2>
            <p>
              Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für Richtigkeit,
              Vollständigkeit und Aktualität übernehmen wir keine Gewähr.
            </p>
          </section>
        </>
      ) : (
        <>
          <section className="space-y-2 text-white/80">
            <h2 className="text-lg font-semibold text-white">Information in accordance with § 5 TMG</h2>
            <p>
              Stefan Hirt<br />
              Albert-Schweitzer-Str. 7<br />
              96106 Ebern<br />
              Germany
            </p>

            <h2 className="text-lg font-semibold text-white mt-6">Contact</h2>
            <p>
              Phone: +49 171 2900233<br />
              Email: mcn.mindsetcashflow@gmail.com
            </p>

            <h2 className="text-lg font-semibold text-white mt-6">Disclaimer</h2>
            <p>
              The content of this website has been created with due care. We do not guarantee
              accuracy, completeness, or timeliness.
            </p>
          </section>
        </>
      )}
    </div>
  );
}
