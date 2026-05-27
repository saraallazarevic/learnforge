import type { QuizAttempt } from "@/src/types";

const ATTEMPTS_KEY = "learnforge_quiz_attempts";
const PROGRESS_KEY = "learnforge_quiz_progress";

type StoredAttempt = Omit<QuizAttempt, "completedAt"> & {
  completedAt: string;
};

type StoredProgress = {
  courseId: string;
  studentId: string;
  answers: Array<{ selectedIndex: number; isCorrect: boolean }>;
};

// --- Completed attempts ---

export function saveQuizAttempt(attempt: QuizAttempt): void {
  try {
    const raw = localStorage.getItem(ATTEMPTS_KEY);
    const existing: StoredAttempt[] = raw
      ? (JSON.parse(raw) as StoredAttempt[])
      : [];
    existing.push({ ...attempt, completedAt: attempt.completedAt.toISOString() });
    localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(existing));
  } catch {
    // Silently fail — storage unavailable or quota exceeded
  }
}

export function loadQuizAttempt(
  courseId: string,
  studentId: string,
): QuizAttempt | null {
  try {
    const raw = localStorage.getItem(ATTEMPTS_KEY);
    if (!raw) return null;
    const all = JSON.parse(raw) as StoredAttempt[];
    // Return the most recent attempt (last matching entry)
    const matches = all.filter(
      (a) => a.courseId === courseId && a.studentId === studentId,
    );
    const found = matches[matches.length - 1];
    if (!found) return null;
    return { ...found, completedAt: new Date(found.completedAt) };
  } catch {
    return null;
  }
}

// --- In-progress state ---

export function saveQuizProgress(
  courseId: string,
  studentId: string,
  answers: Array<{ selectedIndex: number; isCorrect: boolean }>,
): void {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    const all: StoredProgress[] = raw
      ? (JSON.parse(raw) as StoredProgress[])
      : [];
    const idx = all.findIndex(
      (p) => p.courseId === courseId && p.studentId === studentId,
    );
    const entry: StoredProgress = { courseId, studentId, answers };
    if (idx >= 0) {
      all[idx] = entry;
    } else {
      all.push(entry);
    }
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(all));
  } catch {
    // Silently fail
  }
}

export function loadQuizProgress(
  courseId: string,
  studentId: string,
): Array<{ selectedIndex: number; isCorrect: boolean }> | null {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return null;
    const all = JSON.parse(raw) as StoredProgress[];
    const found = all.find(
      (p) => p.courseId === courseId && p.studentId === studentId,
    );
    return found ? found.answers : null;
  } catch {
    return null;
  }
}

export function clearQuizProgress(courseId: string, studentId: string): void {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return;
    const all = JSON.parse(raw) as StoredProgress[];
    const filtered = all.filter(
      (p) => !(p.courseId === courseId && p.studentId === studentId),
    );
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(filtered));
  } catch {
    // Silently fail
  }
}
