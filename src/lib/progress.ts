import { lessons } from "@/content/lessons";

export type ProgressState = {
  // lessonId -> { correct: number, total: number }
  lessons: Record<number, { correct: number; total: number }>;
};

const KEY = "bbf_progress_v1";
const QUESTIONS_PER_LESSON = 4;
const PASS_PERCENT = 80;

export function loadProgress(): ProgressState {
  if (typeof window === "undefined") return { lessons: {} };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { lessons: {} };
    const parsed = JSON.parse(raw) as ProgressState;
    return parsed?.lessons ? parsed : { lessons: {} };
  } catch {
    return { lessons: {} };
  }
}

export function saveProgress(state: ProgressState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function getTotals(state: ProgressState) {
  let correct = 0;
  let totalAnswered = 0;

  for (const k of Object.keys(state.lessons)) {
    const id = Number(k);
    const row = state.lessons[id];
    if (!row) continue;

    correct += row.correct || 0;
    totalAnswered += row.total || 0;
  }

  const totalLessons = lessons.length; // = 30
  const totalQuestions = totalLessons * QUESTIONS_PER_LESSON; // = 120

  return { correct, totalAnswered, totalQuestions, totalLessons };
}

/**
 * ✅ Prozent immer bezogen auf ALLE Kursfragen (120).
 * Unbearbeitete Fragen zählen damit automatisch als 0.
 */
export function getPercent(state: ProgressState) {
  const { correct, totalQuestions } = getTotals(state);
  if (totalQuestions === 0) return 0;
  return Math.round((correct / totalQuestions) * 100);
}

/**
 * ✅ Lesson gilt als abgeschlossen, wenn sie überhaupt gequizzt wurde (total === 4).
 * (Nicht "alle richtig" – sonst könnte man nie abschließen, wenn man Fehler macht.)
 */
export function isLessonCompleted(state: ProgressState, lessonId: number) {
  const row = state.lessons[lessonId];
  if (!row) return false;
  return row.total >= QUESTIONS_PER_LESSON;
}

/**
 * ✅ Kurs gilt als abgeschlossen, wenn ALLE Lessons gequizzt wurden.
 */
export function isCourseCompleted(state: ProgressState) {
  for (const l of lessons) {
    if (!isLessonCompleted(state, l.id)) return false;
  }
  return true;
}

/**
 * ✅ Kurs bestanden: Kurs abgeschlossen + mindestens 80% von ALLEN 120 Fragen korrekt.
 */
export function isCoursePassed(state: ProgressState) {
  const percent = getPercent(state);
  return isCourseCompleted(state) && percent >= PASS_PERCENT;
}
