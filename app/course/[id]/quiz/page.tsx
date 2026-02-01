"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { lessons } from "@/content/lessons";
import { useLang } from "@/i18n/useLang";
import { loadProgress, saveProgress } from "@/lib/progress";

type Choice = "A" | "B" | "C" | "D";

export default function QuizPage() {
  // ✅ Hooks IMMER ganz oben
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { lang, ready } = useLang();

  const [selected, setSelected] = useState<Record<number, Choice | null>>({});
  const [submitted, setSubmitted] = useState(false);

  // ✅ Werte berechnen (Hook safe)
  const id = useMemo(() => Number(params?.id), [params]);
  const lesson = useMemo(() => lessons.find((l) => l.id === id) ?? null, [id]);

  const questions = useMemo(() => lesson?.quiz ?? [], [lesson]);

  const allAnswered = useMemo(() => {
    if (!lesson) return false;
    return questions.every((_, idx) => !!selected[idx]);
  }, [lesson, questions, selected]);

  const score = useMemo(() => {
    const total = questions.length;
    if (!submitted) return { correct: 0, total };

    let correct = 0;
    questions.forEach((q, idx) => {
      if (selected[idx] && selected[idx] === q.correctId) correct += 1;
    });

    return { correct, total };
  }, [questions, selected, submitted]);

  // ✅ Ab hier erst render-guards
  if (!ready) return null;

  if (!lesson) {
    return (
      <div className="card">
        <div className="text-white/80 font-semibold">
          {lang === "de" ? "Quiz nicht gefunden" : "Quiz not found"}
        </div>
        <p className="mt-2 text-white/70">
          {lang === "de"
            ? "Diese Lesson existiert nicht."
            : "This lesson does not exist."}
        </p>
        <Link
          href="/course"
          className="mt-4 inline-flex items-center justify-center px-5 py-3 rounded-xl bg-btc-orange text-btc-black font-semibold"
        >
          {lang === "de" ? "Zur Kursübersicht" : "Back to course"}
        </Link>
      </div>
    );
  }

  function submit() {
    if (!allAnswered) return;

    // ✅ erst submitted, dann speichern
    const correct = questions.reduce((acc, q, idx) => {
      return acc + (selected[idx] === q.correctId ? 1 : 0);
    }, 0);

    const total = questions.length;

    setSubmitted(true);

    const state = loadProgress();
    const next = {
      ...state,
      lessons: {
        ...state.lessons,
        [id]: { correct, total },
      },
    };

    saveProgress(next);
    window.dispatchEvent(new Event("bbf_progress_changed"));
  }

  function retry() {
    setSubmitted(false);
    setSelected({});
  }

  function continueNext() {
    const nextId = id < lessons.length ? id + 1 : null;
    if (nextId) router.push(`/course/${nextId}`);
    else router.push("/progress");
  }

  return (
    <div className="space-y-8">
      {/* Top */}
      <div className="flex items-center justify-between">
        <Link
          href={`/course/${id}`}
          className="text-sm text-white/70 hover:text-white transition"
        >
          ← {lang === "de" ? "Zur Lesson" : "Back to lesson"}
        </Link>

        <div className="text-sm text-white/60">
          {lang === "de" ? "Quiz" : "Quiz"} ·{" "}
          {lang === "de" ? "Lesson" : "Lesson"} {id}
        </div>
      </div>

      <section className="card">
        <h1 className="text-2xl md:text-3xl font-semibold">
          {lang === "de" ? "Quiz" : "Quiz"}: {lesson.title[lang]}
        </h1>
        <p className="mt-2 text-white/70">
          {lang === "de"
            ? "Beantworte alle 4 Fragen. Danach siehst du Feedback und Begründungen."
            : "Answer all 4 questions. Then you’ll see feedback and explanations."}
        </p>

        {/* Questions */}
        <div className="mt-6 space-y-5">
          {questions.map((q, idx) => {
            const chosen = selected[idx] ?? null;

            return (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-black/25 p-5"
              >
                <div className="text-sm text-white/60">
                  {lang === "de" ? "Frage" : "Question"} {idx + 1} /{" "}
                  {questions.length}
                </div>

                <div className="mt-2 font-semibold">{q.question[lang]}</div>

                <div className="mt-4 grid gap-2">
                  {q.options.map((opt) => {
                    const isChosen = chosen === opt.id;
                    const isCorrect = submitted && opt.id === q.correctId;
                    const isWrong = submitted && isChosen && opt.id !== q.correctId;

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          !submitted &&
                          setSelected((s) => ({ ...s, [idx]: opt.id }))
                        }
                        className={[
                          "text-left w-full rounded-xl border px-4 py-3 transition-all duration-150",
                          "bg-black/20",
                        
                          // neutral
                          !submitted && !isChosen ? "border-white/10 hover:border-white/30" : "",
                        
                          // selected (before submit)
                          !submitted && isChosen
                            ? "border-btc-orange ring-1 ring-btc-orange/40 bg-btc-orange/5"
                            : "",
                        
                          // correct (after submit)
                          submitted && isCorrect
                            ? "border-green-500 ring-1 ring-green-500/40 bg-green-500/10"
                            : "",
                        
                          // wrong (after submit)
                          submitted && isWrong
                            ? "border-red-500 ring-1 ring-red-500/40 bg-red-500/10"
                            : "",
                        ].join(" ")}
                        
                      >
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-lg border border-white/10 bg-black/30 text-xs font-semibold">
                            {opt.id}
                          </span>
                          <span className="text-sm text-white/85">
                            {opt.text[lang]}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="mt-4 text-sm text-white/75">
                    <span className="font-semibold text-white">
                      {lang === "de" ? "Begründung:" : "Explanation:"}
                    </span>{" "}
                    {q.explanation[lang]}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          {!submitted ? (
            <button
              onClick={submit}
              disabled={!allAnswered}
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-btc-orange text-btc-black font-semibold disabled:opacity-50"
            >
              {lang === "de" ? "Auswerten" : "Submit"}
            </button>
          ) : (
            <>
              <div className="flex-1 rounded-xl border border-white/10 bg-black/25 px-4 py-3">
                <div className="text-sm text-white/60">
                  {lang === "de" ? "Ergebnis" : "Result"}
                </div>
                <div className="mt-1 text-lg font-semibold">
                  {score.correct}/{score.total}{" "}
                  <span className="text-white/60 text-sm">
                    ({score.total ? Math.round((score.correct / score.total) * 100) : 0}%)
                  </span>
                </div>
              </div>

              <button
                onClick={retry}
                className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-white/10 hover:bg-white/5 font-semibold"
              >
                {lang === "de" ? "Wiederholen" : "Retry"}
              </button>

              <button
                onClick={continueNext}
                className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-white text-btc-black font-semibold"
              >
                {lang === "de" ? "Weiter" : "Continue"}
              </button>
            </>
          )}
        </div>

        {!submitted && !allAnswered && (
          <div className="mt-3 text-xs text-white/60">
            {lang === "de"
              ? "Bitte beantworte alle Fragen, bevor du auswertest."
              : "Please answer all questions before submitting."}
          </div>
        )}
      </section>
    </div>
  );
}
