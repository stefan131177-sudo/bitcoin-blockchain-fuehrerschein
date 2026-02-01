"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { lessons } from "@/content/lessons";
import { useLang } from "@/i18n/useLang";
import { t } from "@/i18n/i18n";
import { loadProgress, getPercent, isLessonCompleted } from "@/lib/progress";

export default function CoursePage() {
  const { lang, ready } = useLang();
  const [progressVersion, setProgressVersion] = useState(0);

  useEffect(() => {
    const onProgress = () => setProgressVersion((v) => v + 1);
    window.addEventListener("bbf_progress_changed", onProgress);
    return () => window.removeEventListener("bbf_progress_changed", onProgress);
  }, []);

  const state = useMemo(() => {
    void progressVersion;
    return loadProgress();
  }, [progressVersion]);

  const percent = useMemo(() => getPercent(state), [state]);

  const completedCount = useMemo(() => {
    return lessons.filter((l) => isLessonCompleted(state, l.id)).length;
  }, [state]);

  if (!ready) return null;

  return (
    <div className="space-y-8">
      {/* Top bar */}
      <section className="card relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-btc-orange/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="relative flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full border border-white/10 bg-black/30">
              <span className="text-btc-orange font-semibold">Course</span>
              <span className="text-white/50">•</span>
              <span className="text-white/70">
                {lang === "de" ? "30 Lessons · 5 Min" : "30 lessons · 5 min"}
              </span>
            </div>

            <h1 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight">
              {t("course.overview.title", lang)}
            </h1>

            <p className="mt-3 text-white/70">
              {lang === "de"
                ? "Lerne Bitcoin & Blockchain in klaren 5-Minuten-Einheiten. Nach jeder Lesson: Quiz. Dein Gesamtfortschritt zählt über alle Fragen hinweg."
                : "Learn Bitcoin & blockchain in clear 5-minute units. After each lesson: quiz. Your overall score is calculated across all questions."}
            </p>

            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <Link
                href="/course/1"
                className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-btc-orange text-btc-black font-semibold"
              >
                {lang === "de" ? "Jetzt starten" : "Start now"}
              </Link>

              <Link
                href="/progress"
                className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-white/10 hover:bg-white/5 font-semibold"
              >
                {lang === "de" ? "Fortschritt ansehen" : "View progress"}
              </Link>
            </div>
          </div>

          {/* Compact stats */}
          <div className="grid grid-cols-2 gap-3 w-full md:w-[340px]">
            <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
              <div className="text-xs text-white/60">
                {lang === "de" ? "Gesamtfortschritt" : "Overall progress"}
              </div>
              <div className="mt-2 flex items-baseline justify-between">
                <div className="text-2xl font-semibold">{percent}%</div>
                <div className="text-xs text-white/50">
                  {completedCount}/{lessons.length}{" "}
                  {lang === "de" ? "abgeschlossen" : "completed"}
                </div>
              </div>
              <div className="mt-3 h-2 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full bg-btc-orange" style={{ width: `${percent}%` }} />
              </div>
              <div className="mt-2 text-xs text-white/50">
                {lang === "de" ? "Bestanden ab 80%" : "Pass at 80%"}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/25 p-4 flex flex-col justify-between">
              <div>
                <div className="text-xs text-white/60">
                  {lang === "de" ? "Zertifikat" : "Certificate"}
                </div>
                <div className="mt-2 text-sm text-white/75">
                  {lang === "de"
                    ? "Wird freigeschaltet, sobald du bestehst."
                    : "Unlocked once you pass."}
                </div>
              </div>
              <Link
                href="/certificate"
                className="mt-4 inline-flex items-center justify-center px-4 py-2 rounded-xl bg-white text-btc-black font-semibold text-sm"
              >
                {lang === "de" ? "Zur Zertifikatsseite" : "Go to certificate"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main layout: lesson grid + sticky sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">
        {/* Lesson grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg md:text-xl font-semibold">
              {lang === "de" ? "Lessons" : "Lessons"}
            </h2>
            <div className="text-sm text-white/60">
              {lang === "de" ? "Klicke zum Öffnen" : "Click to open"}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lessons.map((lesson) => {
              const completed = isLessonCompleted(state, lesson.id);

              return (
                <Link
                  key={lesson.id}
                  href={`/course/${lesson.id}`}
                  className="group rounded-2xl border border-white/10 bg-black/25 p-5 hover:border-btc-orange/40 hover:bg-white/5 transition"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="text-xs text-white/55">
                        {t("course.lesson", lang)} {lesson.id} ·{" "}
                        {lang === "de" ? "ca. 5 Min" : "~5 min"}
                      </div>
                      <div className="mt-1 text-base font-semibold leading-snug">
                        {lesson.title[lang]}
                      </div>
                      <div className="mt-2 text-sm text-white/70 line-clamp-2">
                        {lesson.summary[lang]}
                      </div>
                    </div>

                    <div className="shrink-0">
                      {completed ? (
                        <span className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full bg-green-500/15 text-green-400 border border-green-500/20">
                          ✓ {t("status.completed", lang)}
                        </span>
                      ) : (
                        <span className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full bg-btc-orange/15 text-btc-orange border border-btc-orange/20">
                          {t("status.open", lang)}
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

        {/* Sticky sidebar */}
        <aside className="lg:sticky lg:top-24 space-y-4">
          <div className="card">
            <div className="text-sm font-semibold">
              {lang === "de" ? "Dein Plan" : "Your plan"}
            </div>
            <p className="mt-2 text-sm text-white/70">
              {lang === "de"
                ? "Mach 2–3 Lessons am Stück (10–15 Min). Wiederhole nur die, bei denen du im Quiz unsicher warst."
                : "Do 2–3 lessons per session (10–15 min). Retry only where you were unsure in the quiz."}
            </p>

            <div className="mt-4 flex gap-2">
              <Link
                href="/course/1"
                className="inline-flex flex-1 items-center justify-center px-4 py-2 rounded-xl bg-btc-orange text-btc-black font-semibold text-sm"
              >
                {lang === "de" ? "Start" : "Start"}
              </Link>
              <Link
                href="/progress"
                className="inline-flex flex-1 items-center justify-center px-4 py-2 rounded-xl border border-white/10 hover:bg-white/5 font-semibold text-sm"
              >
                {lang === "de" ? "Fortschritt" : "Progress"}
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-btc-orange/25 bg-btc-orange/10 p-5">
            <div className="text-btc-orange font-semibold">
              {lang === "de" ? "Bestehensregel" : "Passing rule"}
            </div>
            <p className="mt-2 text-sm text-white/75">
              {lang === "de"
                ? "Der Kurs gilt als bestanden, wenn du mindestens 80% aller Fragen korrekt beantwortest."
                : "You pass when you answer at least 80% of all questions correctly."}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
