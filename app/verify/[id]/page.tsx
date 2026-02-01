"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useParams } from "next/navigation";
import { useLang } from "@/i18n/useLang";
import { getVerified } from "@/lib/verifyStore";

function formatDate(dateISO: string, lang: "de" | "en") {
  const [y, m, d] = dateISO.split("-");
  if (!y || !m || !d) return dateISO;
  return lang === "de" ? `${d}.${m}.${y}` : `${y}-${m}-${d}`;
}

export default function VerifyResultPage() {
  const params = useParams<{ id: string }>();
  const { lang, ready } = useLang();

  const certId = useMemo(() => String(params?.id ?? "").toUpperCase(), [params]);
  const cert = useMemo(() => getVerified(certId), [certId]);

  if (!ready) return null;

  const isValid = !!cert;

  return (
    <div className="space-y-8">
      <section className="card relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-btc-orange/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="relative flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full border border-white/10 bg-black/30">
              <span className="text-white/70">
                {lang === "de" ? "Verifizierung" : "Verification"}
              </span>
              <span className="text-white/40">•</span>
              <span className="text-white/70">{certId}</span>
            </div>

            <h1 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight">
              {lang === "de" ? "Zertifikatsstatus" : "Certificate status"}
            </h1>

            <p className="mt-3 text-white/70 max-w-2xl">
              {lang === "de"
                ? "Das Ergebnis basiert auf den lokal gespeicherten Verifikationsdaten."
                : "This result is based on locally stored verification data."}
            </p>
          </div>

          <div
            className={[
              "rounded-2xl border p-5 w-full md:w-[360px]",
              isValid
                ? "border-green-500/20 bg-green-500/10"
                : "border-red-500/20 bg-red-500/10",
            ].join(" ")}
          >
            <div className="text-sm text-white/70">
              {lang === "de" ? "Status" : "Status"}
            </div>
            <div
              className={[
                "mt-2 text-2xl font-semibold",
                isValid ? "text-green-400" : "text-red-400",
              ].join(" ")}
            >
              {isValid
                ? lang === "de"
                  ? "Gültig"
                  : "Valid"
                : lang === "de"
                ? "Nicht gefunden"
                : "Not found"}
            </div>

            <div className="mt-2 text-sm text-white/70">
              {isValid
                ? lang === "de"
                  ? "Diese ID wurde in dieser App generiert."
                  : "This ID was generated in this app."
                : lang === "de"
                ? "Für diese ID gibt es keinen lokalen Verifikations-Eintrag."
                : "There is no local verification record for this ID."}
            </div>
          </div>
        </div>
      </section>

      <section className="card">
        {isValid && cert ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="text-xs text-white/60">
                {lang === "de" ? "Teilnehmer" : "Participant"}
              </div>
              <div className="mt-2 text-lg font-semibold">{cert.fullName}</div>
            </div>

            <div>
              <div className="text-xs text-white/60">
                {lang === "de" ? "Abschlussdatum" : "Completion date"}
              </div>
              <div className="mt-2 text-lg font-semibold">
                {formatDate(cert.dateISO, lang)}
              </div>
            </div>

            <div>
              <div className="text-xs text-white/60">
                {lang === "de" ? "Kurs" : "Course"}
              </div>
              <div className="mt-2 text-lg font-semibold">
                {lang === "de" ? cert.courseTitleDE : cert.courseTitleEN}
              </div>
            </div>

            <div>
              <div className="text-xs text-white/60">
                {lang === "de" ? "Zertifikats-ID" : "Certificate ID"}
              </div>
              <div className="mt-2 text-lg font-semibold">{cert.certId}</div>
            </div>
          </div>
        ) : (
          <div className="text-white/80">
            <div className="font-semibold">
              {lang === "de" ? "Kein Eintrag gefunden" : "No record found"}
            </div>
            <p className="mt-2 text-white/70">
              {lang === "de"
                ? "Wenn du das Zertifikat auf diesem Gerät heruntergeladen hast, gehe zurück zur Zertifikatsseite und lade es erneut herunter."
                : "If you downloaded the certificate on this device, go back to the certificate page and download it again."}
            </p>
          </div>
        )}

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Link
            href="/verify"
            className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-white/10 hover:bg-white/5 font-semibold"
          >
            {lang === "de" ? "Andere ID prüfen" : "Check another ID"}
          </Link>

          <Link
            href="/certificate"
            className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-btc-orange text-btc-black font-semibold"
          >
            {lang === "de" ? "Zur Zertifikatsseite" : "Go to certificate"}
          </Link>
        </div>
      </section>
    </div>
  );
}
