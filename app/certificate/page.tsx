"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useLang } from "@/i18n/useLang";
import { loadProgress, getPercent, isCoursePassed } from "@/lib/progress";
import { ensureCertificate, loadCertificate } from "@/lib/certificate";
import { upsertVerified } from "@/lib/verifyStore";

const PASS_PERCENT = 80;

export default function CertificatePage() {
  const { lang, ready } = useLang();
  const [name, setName] = useState("");
  const [version, setVersion] = useState(0);

  // live updates when quiz progress changes
  useEffect(() => {
    const onProgress = () => setVersion((v) => v + 1);
    window.addEventListener("bbf_progress_changed", onProgress);
    return () => window.removeEventListener("bbf_progress_changed", onProgress);
  }, []);

  // load saved name/certificate data on mount
  useEffect(() => {
    const existing = loadCertificate();
    if (existing?.fullName) setName(existing.fullName);
  }, []);

  const percent = useMemo(() => {
    void version;
    const state = loadProgress();
    return getPercent(state);
  }, [version]);

  const passed = useMemo(() => {
    void version;
    const state = loadProgress();
    return isCoursePassed(state);
  }, [version]);
  

  const normalizedName = useMemo(() => {
    return name.trim().replace(/\s+/g, " ");
  }, [name]);

  const canGenerate = passed && normalizedName.length >= 3;

  if (!ready) return null;

  async function downloadPdf() {
    if (!canGenerate) return;

    // create (or reuse) certificate data
    const cert = ensureCertificate(normalizedName);

    // ✅ store for verification UI (local version)
    upsertVerified({
      certId: cert.certId,
      fullName: cert.fullName,
      dateISO: cert.dateISO,
      courseTitleDE: "Bitcoin & Blockchain Führerschein",
      courseTitleEN: "Bitcoin & Blockchain License",
    });

    const url = `/api/certificate?lang=${lang}&name=${encodeURIComponent(
      cert.fullName
    )}&id=${encodeURIComponent(cert.certId)}&date=${encodeURIComponent(
      cert.dateISO
    )}`;

    const res = await fetch(url);
    if (!res.ok) {
      alert(
        lang === "de"
          ? "PDF konnte nicht erstellt werden."
          : "Could not generate PDF."
      );
      return;
    }

    const blob = await res.blob();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `certificate-${cert.certId}.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(a.href);
  }

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="card relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-btc-orange/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="relative flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full border border-white/10 bg-black/30">
              <span className="text-white/70">
                {lang === "de" ? "Zertifikat" : "Certificate"}
              </span>
              <span className="text-white/40">•</span>
              <span className="text-white/70">
                {lang === "de" ? "PDF Download" : "PDF download"}
              </span>
            </div>

            <h1 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight">
              {lang === "de" ? "Dein Zertifikat" : "Your certificate"}
            </h1>

            <p className="mt-3 text-white/70 max-w-2xl">
              {lang === "de"
                ? "Du erhältst dein personalisiertes Zertifikat, sobald du mindestens 80% Gesamtquote erreicht hast."
                : "You can download your personalized certificate once you reach at least 80% overall."}
            </p>

            <div className="mt-4 flex flex-col sm:flex-row gap-3">
              <Link
                href="/progress"
                className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-white/10 hover:bg-white/5 font-semibold"
              >
                {lang === "de" ? "Fortschritt ansehen" : "View progress"}
              </Link>

              <Link
                href="/verify"
                className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-white/10 hover:bg-white/5 font-semibold"
              >
                {lang === "de" ? "Zertifikat prüfen" : "Verify certificate"}
              </Link>
            </div>
          </div>

          {/* Status card */}
          <div className="rounded-2xl border border-white/10 bg-black/25 p-5 w-full md:w-[360px]">
            <div className="text-sm text-white/60">
              {lang === "de" ? "Gesamtquote" : "Overall score"}
            </div>

            <div className="mt-2 flex items-baseline justify-between">
              <div className="text-2xl font-semibold">{percent}%</div>
              <div
                className={[
                  "text-xs font-semibold px-2.5 py-1 rounded-full border",
                  passed
                    ? "bg-green-500/15 text-green-400 border-green-500/20"
                    : "bg-btc-orange/15 text-btc-orange border-btc-orange/20",
                ].join(" ")}
              >
                {passed
                  ? lang === "de"
                    ? "Bestanden"
                    : "Passed"
                  : lang === "de"
                  ? "Nicht bestanden"
                  : "Not passed"}
              </div>
            </div>

            <div className="mt-3 h-2 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-btc-orange"
                style={{ width: `${percent}%` }}
              />
            </div>

            {!passed && (
              <div className="mt-3 text-xs text-white/60">
                {lang === "de"
                  ? "Tipp: Wiederhole Quizze, um deine Gesamtquote zu verbessern."
                  : "Tip: Retry quizzes to improve your overall score."}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">
        {/* Personalization */}
        <section className="card">
          <h2 className="text-xl font-semibold">
            {lang === "de" ? "Personalisierung" : "Personalization"}
          </h2>

          <label className="block mt-4 text-sm text-white/70">
            {lang === "de" ? "Vor- und Nachname" : "First and last name"}
          </label>

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={
              lang === "de" ? "z. B. Max Mustermann" : "e.g. Satoshi Nakamoto"
            }
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-btc-orange/50"
          />

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button
              onClick={downloadPdf}
              disabled={!canGenerate}
              className={[
                "inline-flex items-center justify-center px-5 py-3 rounded-xl font-semibold",
                canGenerate
                  ? "bg-btc-orange text-btc-black"
                  : "bg-white/10 text-white/50 cursor-not-allowed",
              ].join(" ")}
            >
              {lang === "de" ? "PDF herunterladen" : "Download PDF"}
            </button>

            <Link
              href="/course"
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-white/10 hover:bg-white/5 font-semibold"
            >
              {lang === "de" ? "Weiter lernen" : "Keep learning"}
            </Link>
          </div>

          {!passed && (
            <div className="mt-4 text-sm text-white/70">
              {lang === "de"
                ? "Du musst erst bestehen (≥ 80%), bevor du ein Zertifikat herunterladen kannst."
                : "You must pass (≥ 80%) before you can download a certificate."}
            </div>
          )}

          {passed && normalizedName.length < 3 && (
            <div className="mt-4 text-sm text-white/70">
              {lang === "de"
                ? "Bitte gib deinen Vor- und Nachnamen ein."
                : "Please enter your first and last name."}
            </div>
          )}

          {passed && normalizedName.length >= 3 && (
            <div className="mt-4 text-xs text-white/60">
              {lang === "de"
                ? "Hinweis: Beim Download wird ein lokaler Verifikations-Eintrag erstellt (für /verify)."
                : "Note: Download creates a local verification record (for /verify)."}
            </div>
          )}
        </section>

        {/* Sidebar */}
        <aside className="lg:sticky lg:top-24 space-y-4">
          <div className="rounded-2xl border border-white/10 bg-black/25 p-5">
            <div className="text-sm font-semibold">
              {lang === "de" ? "Was enthält das PDF?" : "What’s inside the PDF?"}
            </div>
            <ul className="mt-3 text-sm text-white/70 list-disc pl-5 space-y-2">
              <li>{lang === "de" ? "Dein Name" : "Your name"}</li>
              <li>{lang === "de" ? "Abschlussdatum" : "Completion date"}</li>
              <li>
                {lang === "de"
                  ? "Einzigartige Zertifikats-ID"
                  : "Unique certificate ID"}
              </li>
              <li>
                {lang === "de"
                  ? "MCN-Branding (dezent)"
                  : "Subtle MCN branding"}
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-btc-orange/25 bg-btc-orange/10 p-5">
            <div className="text-btc-orange font-semibold">
              {lang === "de" ? "Zertifikat prüfen" : "Verify certificate"}
            </div>
            <p className="mt-2 text-sm text-white/75">
              {lang === "de"
                ? "Nach dem Download kannst du die Zertifikats-ID unter /verify prüfen."
                : "After downloading, you can verify the certificate ID at /verify."}
            </p>
            <Link
              href="/verify"
              className="mt-4 inline-flex w-full items-center justify-center px-5 py-3 rounded-xl bg-btc-orange text-btc-black font-semibold"
            >
              {lang === "de" ? "Zur Verifizierung" : "Go to verification"}
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
