import { QUIZ_QUESTIONS } from "./quiz-questions";
import { loadQuizProgress, loadQuizAttempt } from "./quiz-storage";

export type QuizPhase = "asking" | "reviewing" | "finished" | "resuming" | "partial-results";
export type QuizAnswer = { selectedIndex: number; isCorrect: boolean };

export type InitialQuizState = {
  phase: QuizPhase;
  questionIndex: number;
  answers: QuizAnswer[];
  loadedScore: number | null;
};

export function getInitialQuizState(
  courseId: string,
  studentId: string,
): InitialQuizState {
  if (typeof window === "undefined") {
    return { phase: "asking", questionIndex: 0, answers: [], loadedScore: null };
  }

  // Pause on resume screen if some (but not all) questions answered
  const progress = loadQuizProgress(courseId, studentId);
  if (
    progress !== null &&
    progress.length > 0 &&
    progress.length < QUIZ_QUESTIONS.length
  ) {
    return {
      phase: "resuming",
      questionIndex: progress.length,
      answers: progress,
      loadedScore: null,
    };
  }

  // Show result screen if a completed attempt exists
  const attempt = loadQuizAttempt(courseId, studentId);
  if (attempt !== null) {
    return {
      phase: "finished",
      questionIndex: QUIZ_QUESTIONS.length - 1,
      answers: [],
      loadedScore: attempt.score,
    };
  }

  return { phase: "asking", questionIndex: 0, answers: [], loadedScore: null };
}
