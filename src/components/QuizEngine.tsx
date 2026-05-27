"use client";
// Manages quiz state machine and persists attempt — needs useState
import { useState } from "react";
import type { JSX } from "react";
import { QUIZ_QUESTIONS } from "@/src/lib/quiz-questions";
import {
  saveQuizAttempt,
  saveQuizProgress,
  clearQuizProgress,
} from "@/src/lib/quiz-storage";
import { getInitialQuizState } from "@/src/lib/quiz-engine";
import type { QuizPhase, QuizAnswer } from "@/src/lib/quiz-engine";
import QuizQuestionView from "./QuizQuestionView";
import QuizResultView from "./QuizResultView";
import QuizResumePrompt from "./QuizResumePrompt";
import QuizPartialResults from "./QuizPartialResults";

type Props = { projectId: string; courseId: string };

const STUDENT_ID = "student-002";

export default function QuizEngine({ projectId, courseId }: Props): JSX.Element {
  // Lazy initialisers read localStorage once on mount — safe for SSR via window guard in getInitialQuizState
  const [phase, setPhase] = useState<QuizPhase>(
    () => getInitialQuizState(courseId, STUDENT_ID).phase,
  );
  const [questionIndex, setQuestionIndex] = useState<number>(
    () => getInitialQuizState(courseId, STUDENT_ID).questionIndex,
  );
  const [answers, setAnswers] = useState<QuizAnswer[]>(
    () => getInitialQuizState(courseId, STUDENT_ID).answers,
  );
  const [loadedScore, setLoadedScore] = useState<number | null>(
    () => getInitialQuizState(courseId, STUDENT_ID).loadedScore,
  );
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const total = QUIZ_QUESTIONS.length;

  function handleConfirm(): void {
    if (selectedOption === null) return;
    const isCorrect =
      selectedOption === QUIZ_QUESTIONS[questionIndex].correctIndex;
    const updated: QuizAnswer[] = [
      ...answers,
      { selectedIndex: selectedOption, isCorrect },
    ];
    setAnswers(updated);
    saveQuizProgress(courseId, STUDENT_ID, updated);
    setPhase("reviewing");
  }

  function handleNext(): void {
    if (questionIndex === total - 1) {
      const correctCount = answers.filter((a) => a.isCorrect).length;
      saveQuizAttempt({
        id: crypto.randomUUID(),
        studentId: STUDENT_ID,
        courseId,
        score: correctCount,
        maxScore: total,
        completedAt: new Date(),
      });
      clearQuizProgress(courseId, STUDENT_ID);
      setLoadedScore(correctCount);
      setPhase("finished");
    } else {
      setQuestionIndex((i) => i + 1);
      setSelectedOption(null);
      setPhase("asking");
    }
  }

  function handleContinue(): void {
    setPhase("asking");
  }

  function handleViewResults(): void {
    setPhase("partial-results");
  }

  function handleRetry(): void {
    clearQuizProgress(courseId, STUDENT_ID);
    setQuestionIndex(0);
    setPhase("asking");
    setSelectedOption(null);
    setAnswers([]);
    setLoadedScore(null);
  }

  if (phase === "finished") {
    return (
      <QuizResultView
        correctCount={loadedScore ?? 0}
        total={total}
        projectId={projectId}
        courseId={courseId}
        onRetry={handleRetry}
      />
    );
  }

  if (phase === "resuming") {
    return (
      <QuizResumePrompt
        answeredCount={answers.length}
        totalCount={total}
        onContinue={handleContinue}
        onViewResults={handleViewResults}
      />
    );
  }

  if (phase === "partial-results") {
    return (
      <QuizPartialResults
        answers={answers}
        questions={QUIZ_QUESTIONS}
        onContinue={handleContinue}
      />
    );
  }

  const item = QUIZ_QUESTIONS[questionIndex];
  const progress = ((questionIndex + 1) / total) * 100;

  return (
    <div>
      <div className="mb-8">
        <div className="mb-1.5 flex items-center justify-between text-xs text-zinc-400">
          <span>
            Question {questionIndex + 1} of {total}
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-zinc-100">
          <div
            className="h-full rounded-full bg-zinc-900 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <QuizQuestionView
        item={item}
        questionNumber={questionIndex + 1}
        total={total}
        selectedOption={selectedOption}
        phase={phase}
        onSelect={setSelectedOption}
        onConfirm={handleConfirm}
        onNext={handleNext}
        isLast={questionIndex === total - 1}
      />
    </div>
  );
}
