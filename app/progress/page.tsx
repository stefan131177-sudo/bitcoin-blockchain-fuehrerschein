"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { lessons } from "@/content/lessons";
import { useLang } from "@/i18n/useLang";
import { loadProgress, getTotals, getPercent, isLessonCompleted } from "@/lib/progress";
import { resetProgressOnly, resetProgressAndCertificate } from "@/lib/reset";

const PASS_PERCENT = 80;

export default function ProgressPage() {
  const { lang, ready } = useLang();
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const onProgress = () => setVersion((v) => v + 1);
    window.addEventListener("bbf_progress_changed", onProgress);
    return () => window.removeEventListener("bbf_progress_changed", onProgress);
  }, []);

  const state = useMemo(() => {
    void version;
    return loadProgress();
  }, [version]);

  const totals = useMemo(() => getTotals(state), [state]);
  const percent = useMemo(() => getPercent(state), [state]);
  const passed = percent >= PASS_PERCENT;

  const completedCount = useMemo(() => {
    return lessons.filter((l) => isLessonCompleted(state, l.id)).length;
  }, [state]);

  if (!ready) return null;

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="card relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-btc-orange/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="relative flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full border border-white/10 bg-black/30">
              <span className="text-white/70">
                {lang === "de" ? "Fortschritt" : "Progress"}
              </span>
              <span className="text-white/40">•</span>
              <span className="text-white/70">
                {lang === "de" ? "Bestehen ab 80%" : "Pass at 80%"}
              </span>
            </div>

            <h1 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight">
              {lang === "de" ? "Dein Lernfortschritt" : "Your learning progress"}
            </h1>

            <p className="mt-3 text-white/70 max-w-2xl">
              {lang === "de"
                ? "Dein Ergebnis wird über alle Quizfragen hinweg berechnet. Du bestehst ab 80% Gesamtquote."
                : "Your score is calculated across all quiz questions. You pass at 80% overall."}
            </p>
          </div>

          {/* Status card */}
          <div className="rounded-2xl border border-white/10 bg-black/25 p-5 w-full md:w-[360px]">
            <div className="flex items-center justify-between">
              <div className="text-sm text-white/60">
                {lang === "de" ? "Gesamtquote" : "Overall score"}
              </div>
              <div
                className={[
                  "text-xs font-semibold px-2.5 py-1 rounded-full border",
                  passed
                    ? "bg-green-500/15 text-green-400 border-green-500/20"
                    : "bg-btc-orange/15 text-btc-orange border-btc-orange/20",
                ].join(" ")}
              >
                {passed ? (lang === "de" ? "Bestanden" : "Passed") : (lang === "de" ? "Nicht bestanden" : "Not passed")}
              </div>
            </div>

            <div className="mt-2 flex items-baseline justify-between">
              <div className="text-2xl font-semibold">{percent}%</div>
              <div className="text-xs text-white/55">
              {totals.correct}/{totals.totalQuestions}{" "}

                {lang === "de" ? "richtig" : "correct"}
              </div>
            </div>

            <div className="mt-3 h-2 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full bg-btc-orange" style={{ width: `${percent}%` }} />
            </div>

            <div className="mt-3 text-xs text-white/60">
              {lang === "de"
                ? `${completedCount}/${lessons.length} Lessons vollständig (4/4 richtig).`
                : `${completedCount}/${lessons.length} lessons fully completed (4/4 correct).`}
            </div>

            <div className="mt-4 flex gap-2">
              <Link
                href="/course"
                className="inline-flex flex-1 items-center justify-center px-4 py-2 rounded-xl border border-white/10 hover:bg-white/5 font-semibold text-sm"
              >
                {lang === "de" ? "Weiter lernen" : "Keep learning"}
              </Link>

              <Link
                href="/certificate"
                className={[
                  "inline-flex flex-1 items-center justify-center px-4 py-2 rounded-xl font-semibold text-sm",
                  passed
                    ? "bg-white text-btc-black"
                    : "bg-white/10 text-white/50 cursor-not-allowed pointer-events-none",
                ].join(" ")}
                aria-disabled={!passed}
              >
                {lang === "de" ? "Zertifikat" : "Certificate"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lessons list */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg md:text-xl font-semibold">
            {lang === "de" ? "Lesson-Status" : "Lesson status"}
          </h2>
          <div className="text-sm text-white/60">
            {lang === "de" ? "Klicke zum Öffnen" : "Click to open"}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lessons.map((lesson) => {
            const completed = isLessonCompleted(state, lesson.id);
            const row = state.lessons[lesson.id];
            const rowText =
              row?.total
                ? `${row.correct}/${row.total}`
                : lang === "de"
                ? "—"
                : "—";

            return (
              <Link
                key={lesson.id}
                href={`/course/${lesson.id}`}
                className="group rounded-2xl border border-white/10 bg-black/25 p-5 hover:border-btc-orange/40 hover:bg-white/5 transition"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-xs text-white/55">
                      {lang === "de" ? "Lesson" : "Lesson"} {lesson.id}
                    </div>
                    <div className="mt-1 text-base font-semibold leading-snug">
                      {lesson.title[lang]}
                    </div>
                    <div className="mt-2 text-sm text-white/70">
                      {lang === "de" ? "Quiz-Ergebnis:" : "Quiz result:"}{" "}
                      <span className="font-semibold text-white/80">{rowText}</span>
                    </div>
                  </div>

                  <div className="shrink-0">
                    {completed ? (
                      <span className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full bg-green-500/15 text-green-400 border border-green-500/20">
                        ✓ {lang === "de" ? "Abgeschlossen" : "Completed"}
                      </span>
                    ) : (
                      <span className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full bg-btc-orange/15 text-btc-orange border border-btc-orange/20">
                        {lang === "de" ? "Offen" : "Open"}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-white/50">
                    {lang === "de" ? "Ein Thema pro Lesson" : "One topic per lesson"}
                  </span>
                  <span className="text-btc-orange font-semibold group-hover:translate-x-0.5 transition">
                    {lang === "de" ? "Öffnen →" : "Open →"}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="card border border-btc-orange/25 bg-btc-orange/10">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div>
            <div className="text-btc-orange font-semibold">
              {passed
                ? lang === "de"
                  ? "Glückwunsch – du hast bestanden!"
                  : "Congrats — you passed!"
                : lang === "de"
                ? "Fast geschafft"
                : "Almost there"}
            </div>
            <p className="mt-2 text-sm text-white/75 max-w-2xl">
              {passed
                ? lang === "de"
                  ? "Du kannst jetzt dein Zertifikat generieren und als PDF herunterladen."
                  : "You can now generate your certificate and download it as a PDF."
                : lang === "de"
                ? "Wiederhole die Lessons, bei denen du im Quiz nicht 4/4 hattest. Jede Verbesserung erhöht deine Gesamtquote."
                : "Retry the lessons where you didn’t score 4/4. Every improvement raises your overall percentage."}
            </p>
          </div>

          <Link
            href={passed ? "/certificate" : "/course"}
            className={[
              "inline-flex items-center justify-center px-5 py-3 rounded-xl font-semibold w-full md:w-auto",
              passed ? "bg-white text-btc-black" : "bg-btc-orange text-btc-black",
            ].join(" ")}
          >
            {passed
              ? lang === "de"
                ? "Zertifikat öffnen"
                : "Open certificate"
              : lang === "de"
              ? "Weiter lernen"
              : "Keep learning"}
          </Link>
        </div>
        <div className="mt-3 flex flex-col gap-2">
  <button
    onClick={() => {
      const ok = confirm(
        lang === "de"
          ? "Fortschritt wirklich zurücksetzen? (Quiz-Ergebnisse werden gelöscht)"
          : "Reset progress? (Quiz results will be deleted)"
      );
      if (!ok) return;
      resetProgressOnly();
    }}
    className="inline-flex items-center justify-center px-4 py-2 rounded-xl border border-white/10 hover:bg-white/5 font-semibold text-sm"
  >
    {lang === "de" ? "Fortschritt zurücksetzen" : "Reset progress"}
  </button>

  <button
    onClick={() => {
      const ok = confirm(
        lang === "de"
          ? "Fortschritt + Zertifikat wirklich zurücksetzen? (Name/Zertifikats-ID werden gelöscht)"
          : "Reset progress + certificate? (Name/certificate ID will be deleted)"
      );
      if (!ok) return;
      resetProgressAndCertificate();
    }}
    className="inline-flex items-center justify-center px-4 py-2 rounded-xl border border-white/10 hover:bg-white/5 font-semibold text-sm text-white/80"
  >
    {lang === "de"
      ? "Fortschritt & Zertifikat zurücksetzen"
      : "Reset progress & certificate"}
  </button>
</div>

      </section>
    </div>
  );
}
