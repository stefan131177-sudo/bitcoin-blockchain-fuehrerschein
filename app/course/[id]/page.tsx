"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { lessons } from "@/content/lessons";
import { useLang } from "@/i18n/useLang";

export default function LessonPage() {
  const params = useParams<{ id: string }>();
  const { lang, ready } = useLang();

  if (!ready) return null;

  const id = Number(params.id);
  const lesson = lessons.find((l) => l.id === id);

  if (!lesson) return notFound();

  const total = lessons.length;
  const prevId = id > 1 ? id - 1 : null;
  const nextId = id < total ? id + 1 : null;

  return (
    <div className="space-y-8">
      {/* Top / Breadcrumb */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <Link
            href="/course"
            className="text-sm text-white/70 hover:text-white transition"
          >
            ← {lang === "de" ? "Zur Kursübersicht" : "Back to course"}
          </Link>

          <div className="text-sm text-white/60">
            {lang === "de" ? "Lesson" : "Lesson"} {id} / {total}
          </div>
        </div>

        <h1 className="text-2xl md:text-4xl font-semibold tracking-tight">
          {lesson.title[lang]}
        </h1>

        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full bg-black/30 border border-white/10">
            {lang === "de" ? "Dauer: ca. 5 Minuten" : "Duration: ~5 minutes"}
          </span>
          <span className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full bg-btc-orange/15 text-btc-orange border border-btc-orange/20">
            {lang === "de" ? "1 Thema" : "1 topic"}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">
        {/* Main content */}
        <section className="space-y-6">
          {/* Explanation */}
          <div className="card">
            <div className="text-sm text-white/60">
              {lang === "de" ? "Erklärung" : "Explanation"}
            </div>
            <div className="mt-3 text-white/85 leading-relaxed whitespace-pre-line">
              {lesson.explanation[lang]}
            </div>
          </div>

          {/* Why important */}
          <div className="card">
            <div className="text-sm text-white/60">
              {lang === "de" ? "Praxisbezug" : "Why this matters"}
            </div>
            <div className="mt-3 text-white/85 leading-relaxed whitespace-pre-line">
              {lesson.whyImportant[lang]}
            </div>
          </div>

          {/* Summary */}
          <div className="card">
            <div className="text-sm text-white/60">
              {lang === "de" ? "Kurz-Zusammenfassung" : "Quick summary"}
            </div>
            <div className="mt-3 text-white/85 leading-relaxed whitespace-pre-line">
              {lesson.summary[lang]}
            </div>
          </div>

          {/* Navigation bottom */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href={prevId ? `/course/${prevId}` : "/course"}
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-white/10 hover:bg-white/5 font-semibold"
            >
              ← {lang === "de" ? "Zurück" : "Back"}
            </Link>

            <Link
              href={`/course/${id}/quiz`}
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-btc-orange text-btc-black font-semibold flex-1"
            >
              {lang === "de" ? "Zum Quiz" : "Go to quiz"}
            </Link>

            <Link
              href={nextId ? `/course/${nextId}` : "/course"}
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-white/10 hover:bg-white/5 font-semibold"
            >
              {lang === "de" ? "Weiter" : "Next"} →
            </Link>
          </div>
        </section>

        {/* Sidebar */}
        <aside className="lg:sticky lg:top-24 space-y-4">
          <div className="card">
            <div className="text-sm font-semibold">
              {lang === "de" ? "Nächster Schritt" : "Next step"}
            </div>
            <p className="mt-2 text-sm text-white/70">
              {lang === "de"
                ? "Mache jetzt das Quiz. Es besteht aus 4 Fragen. Deine Punkte zählen in den Gesamtfortschritt."
                : "Take the quiz now. It has 4 questions. Your score contributes to the overall progress."}
            </p>

            <Link
              href={`/course/${id}/quiz`}
              className="mt-4 inline-flex w-full items-center justify-center px-5 py-3 rounded-xl bg-btc-orange text-btc-black font-semibold"
            >
              {lang === "de" ? "Quiz starten" : "Start quiz"}
            </Link>

            <div className="mt-3 text-xs text-white/60">
              {lang === "de"
                ? "Bestehen ab 80% Gesamtquote."
                : "Pass threshold: 80% overall score."}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/25 p-5">
            <div className="text-sm font-semibold">
              {lang === "de" ? "Navigation" : "Navigation"}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <Link
                href="/course"
                className="inline-flex items-center justify-center px-4 py-2 rounded-xl border border-white/10 hover:bg-white/5 text-sm font-semibold"
              >
                {lang === "de" ? "Übersicht" : "Overview"}
              </Link>

              <Link
                href="/progress"
                className="inline-flex items-center justify-center px-4 py-2 rounded-xl border border-white/10 hover:bg-white/5 text-sm font-semibold"
              >
                {lang === "de" ? "Fortschritt" : "Progress"}
              </Link>
            </div>

            <div className="mt-4 text-xs text-white/60">
              {lang === "de"
                ? "Tipp: Wenn du unsicher bist, lies die Erklärung nochmals, bevor du das Quiz machst."
                : "Tip: If you’re unsure, reread the explanation before taking the quiz."}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
