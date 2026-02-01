"use client";

import Link from "next/link";
import { t } from "@/i18n/i18n";
import { useLang } from "@/i18n/useLang";

const TELEGRAM = "https://t.me/MindsetCashflowNetworkmarketing";

export default function HomePage() {
  const { lang, ready } = useLang();

  // verhindert Hydration-Fehler
  if (!ready) return null;

  return (
    <div className="space-y-10">
      {/* HERO */}
      <section className="card relative overflow-hidden">
        {/* Background glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-btc-orange/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="relative">
          <div className="inline-flex items-center gap-2 badge badge-warning">
            <span>FinTech</span>
            <span className="opacity-70">•</span>
            <span>
              {lang === "de" ? "Interaktiver Kurs" : "Interactive Course"}
            </span>
          </div>

          <h1 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight">
            {t("app.title", lang)}
          </h1>

          <p className="mt-4 max-w-2xl text-white/80">
            {lang === "de"
              ? "Ein kompakter Online-Kurs für Einsteiger: Verstehe Bitcoin und Blockchain in klaren 5-Minuten-Lessons – inklusive Quiz, Fortschritt und personalisiertem Zertifikat als PDF."
              : "A compact beginner-friendly online course: Learn Bitcoin and blockchain in clear 5-minute lessons—with quizzes, progress tracking, and a personalized PDF certificate."}
          </p>

          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <Link
              href="/course"
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-btc-orange text-btc-black font-semibold"
            >
              {t("cta.start", lang)}
            </Link>

            <a
              href={TELEGRAM}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-btc-gray hover:bg-btc-dark font-semibold"
            >
              {t("cta.telegram", lang)}
            </a>
          </div>

          <div className="mt-6 text-xs text-white/60">
            {lang === "de"
              ? "Bestehen ab 80 % • 30 Lessons • 120 Fragen • Zertifikat-ID"
              : "Pass at 80% • 30 lessons • 120 questions • Certificate ID"}
          </div>
        </div>
      </section>

      {/* VALUE PROPS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card card-hover">
          <div className="text-btc-orange font-semibold">
            {lang === "de" ? "Klar & kompakt" : "Clear & compact"}
          </div>
          <p className="mt-2 text-sm text-white/75">
            {lang === "de"
              ? "Jede Lesson behandelt genau ein Thema – schnell, verständlich und ohne Überforderung."
              : "Each lesson covers exactly one topic—fast, clear, and without overwhelm."}
          </p>
        </div>

        <div className="card card-hover">
          <div className="text-btc-orange font-semibold">
            {lang === "de" ? "Praxisnah" : "Practical"}
          </div>
          <p className="mt-2 text-sm text-white/75">
            {lang === "de"
              ? "Du verstehst nicht nur Begriffe, sondern den realen Nutzen von Bitcoin & Blockchain."
              : "You don’t just learn terms—you understand the real-world value of Bitcoin and blockchain."}
          </p>
        </div>

        <div className="card card-hover">
          <div className="text-btc-orange font-semibold">
            {lang === "de" ? "Zertifiziert" : "Certified"}
          </div>
          <p className="mt-2 text-sm text-white/75">
            {lang === "de"
              ? "Nach Bestehen erhältst du ein personalisiertes, druckbares PDF-Zertifikat."
              : "After passing, you receive a personalized, printable PDF certificate."}
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="card">
        <h2 className="text-xl md:text-2xl font-semibold">
          {lang === "de" ? "So funktioniert’s" : "How it works"}
        </h2>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border border-btc-gray bg-btc-black/30">
            <div className="badge badge-warning">1</div>
            <div className="mt-3 font-semibold">
              {lang === "de" ? "Lesson lernen" : "Learn the lesson"}
            </div>
            <p className="mt-2 text-sm text-white/75">
              {lang === "de"
                ? "5 Minuten, ein Thema, klar erklärt."
                : "5 minutes, one topic, clearly explained."}
            </p>
          </div>

          <div className="p-4 rounded-xl border border-btc-gray bg-btc-black/30">
            <div className="badge badge-warning">2</div>
            <div className="mt-3 font-semibold">
              {lang === "de" ? "Quiz absolvieren" : "Take the quiz"}
            </div>
            <p className="mt-2 text-sm text-white/75">
              {lang === "de"
                ? "4 Fragen pro Lesson mit direktem Feedback."
                : "4 questions per lesson with instant feedback."}
            </p>
          </div>

          <div className="p-4 rounded-xl border border-btc-gray bg-btc-black/30">
            <div className="badge badge-warning">3</div>
            <div className="mt-3 font-semibold">
              {lang === "de" ? "Zertifikat erhalten" : "Get certified"}
            </div>
            <p className="mt-2 text-sm text-white/75">
              {lang === "de"
                ? "Ab 80 % Gesamtquote – inklusive Zertifikats-ID."
                : "At 80% overall score—including certificate ID."}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Link
            href="/course"
            className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-white text-btc-black font-semibold"
          >
            {lang === "de" ? "Zur Kursübersicht" : "Go to course overview"}
          </Link>

          <Link
            href="/progress"
            className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-btc-gray hover:bg-btc-dark font-semibold"
          >
            {lang === "de" ? "Fortschritt ansehen" : "View progress"}
          </Link>
        </div>
      </section>

      {/* TELEGRAM CTA */}
      <section className="card border border-btc-orange/40">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div>
            <div className="text-btc-orange font-semibold">
              {lang === "de" ? "Community & Updates" : "Community & updates"}
            </div>
            <p className="mt-2 text-sm text-white/75 max-w-2xl">
              {lang === "de"
                ? "Tritt unserem Telegram-Kanal bei für Updates, Lernimpulse und neue Inhalte."
                : "Join our Telegram channel for updates, learning prompts, and new content."}
            </p>
          </div>

          <a
            href={TELEGRAM}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-btc-orange text-btc-black font-semibold w-full md:w-auto"
          >
            {t("cta.telegram", lang)}
          </a>
        </div>
      </section>
    </div>
  );
}
