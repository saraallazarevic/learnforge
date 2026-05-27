"use client";
// Reads localStorage on mount — cannot be a server component
import { useState, useEffect } from "react";
import type { JSX } from "react";
import Link from "next/link";
import { loadQuizProgress, loadQuizAttempt } from "@/src/lib/quiz-storage";
import { QUIZ_QUESTIONS } from "@/src/lib/quiz-questions";

const STUDENT_ID = "student-002";
const PASS_THRESHOLD = 0.8;

type Status =
  | { kind: "not-started" }
  | { kind: "in-progress"; answeredCount: number }
  | { kind: "completed"; score: number; maxScore: number };

function readStatus(courseId: string): Status {
  if (typeof window === "undefined") return { kind: "not-started" };

  const attempt = loadQuizAttempt(courseId, STUDENT_ID);
  if (attempt !== null) {
    return { kind: "completed", score: attempt.score, maxScore: attempt.maxScore };
  }

  const progress = loadQuizProgress(courseId, STUDENT_ID);
  if (progress !== null && progress.length > 0) {
    return { kind: "in-progress", answeredCount: progress.length };
  }

  return { kind: "not-started" };
}

type Props = { courseId: string; quizHref: string };

export default function QuizStatusButton({
  courseId,
  quizHref,
}: Props): JSX.Element {
  const [status, setStatus] = useState<Status>({ kind: "not-started" });

  useEffect(() => {
    // Reading localStorage after hydration — intentional external store sync
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStatus(readStatus(courseId));
  }, [courseId]);
  const total = QUIZ_QUESTIONS.length;

  if (status.kind === "completed") {
    const pct = status.score / status.maxScore;
    const passed = pct >= PASS_THRESHOLD;
    return (
      <div className="flex flex-col items-end gap-1">
        <span
          className={`rounded-full px-3 py-1 text-sm font-medium ring-1 ring-inset ${
            passed
              ? "bg-green-50 text-green-700 ring-green-200"
              : "bg-red-50 text-red-600 ring-red-200"
          }`}
        >
          {status.score}/{status.maxScore} — {Math.round(pct * 100)}%
        </span>
        <Link
          href={quizHref}
          className="text-xs text-zinc-400 underline hover:text-zinc-600"
        >
          Retry
        </Link>
      </div>
    );
  }

  if (status.kind === "in-progress") {
    return (
      <Link
        href={quizHref}
        className="rounded-lg bg-zinc-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-600"
      >
        Continue ({status.answeredCount}/{total})
      </Link>
    );
  }

  return (
    <Link
      href={quizHref}
      className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
    >
      Start Quiz
    </Link>
  );
}
