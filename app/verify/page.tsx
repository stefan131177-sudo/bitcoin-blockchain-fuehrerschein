"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/i18n/useLang";

export default function VerifyEntryPage() {
  const { lang, ready } = useLang();
  const router = useRouter();
  const [id, setId] = useState("");

  if (!ready) return null;

  const cleaned = id.trim().toUpperCase();

  return (
    <div className="space-y-8">
      <section className="card relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-btc-orange/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="relative">
          <div className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full border border-white/10 bg-black/30">
            <span className="text-white/70">
              {lang === "de" ? "Zertifikatsprüfung" : "Certificate verification"}
            </span>
            <span className="text-white/40">•</span>
            <span className="text-white/70">MCN</span>
          </div>

          <h1 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight">
            {lang === "de" ? "Zertifikat verifizieren" : "Verify a certificate"}
          </h1>

          <p className="mt-3 text-white/70 max-w-2xl">
            {lang === "de"
              ? "Gib die Zertifikats-ID ein, um die Echtheit zu prüfen."
              : "Enter the certificate ID to verify authenticity."}
          </p>
        </div>
      </section>

      <section className="card">
        <label className="block text-sm text-white/70">
          {lang === "de" ? "Zertifikats-ID" : "Certificate ID"}
        </label>

        <input
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder={lang === "de" ? "z. B. MCN-AB12-3F9K8L0P" : "e.g. MCN-AB12-3F9K8L0P"}
          className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-btc-orange/50"
        />

        <div className="mt-4 flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => {
              if (!cleaned) return;
              router.push(`/verify/${encodeURIComponent(cleaned)}`);
            }}
            disabled={!cleaned}
            className={[
              "inline-flex items-center justify-center px-5 py-3 rounded-xl font-semibold",
              cleaned ? "bg-btc-orange text-btc-black" : "bg-white/10 text-white/50 cursor-not-allowed",
            ].join(" ")}
          >
            {lang === "de" ? "Prüfen" : "Verify"}
          </button>

          <button
            onClick={() => setId("")}
            className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-white/10 hover:bg-white/5 font-semibold"
          >
            {lang === "de" ? "Leeren" : "Clear"}
          </button>
        </div>

        <div className="mt-4 text-xs text-white/60">
          {lang === "de"
            ? "Hinweis: In dieser Version funktioniert die Verifizierung lokal im Browser. Für ein öffentliches Verifizierungs-Portal erweitern wir das später serverseitig."
            : "Note: In this version, verification works locally in your browser. For a public verification portal, we’ll extend it server-side later."}
        </div>
      </section>
    </div>
  );
}
