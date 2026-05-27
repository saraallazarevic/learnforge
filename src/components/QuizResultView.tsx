import type { JSX } from "react";
import Link from "next/link";

const PASS_THRESHOLD = 0.8;

type Props = {
  correctCount: number;
  total: number;
  projectId: string;
  courseId: string;
  onRetry: () => void;
};

export default function QuizResultView({
  correctCount,
  total,
  projectId,
  courseId,
  onRetry,
}: Props): JSX.Element {
  const pct = correctCount / total;
  const passed = pct >= PASS_THRESHOLD;

  return (
    <div className="text-center">
      <div
        className={`mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full text-xl font-bold ${
          passed ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
        }`}
      >
        {correctCount}/{total}
      </div>

      <h2 className="text-2xl font-bold text-zinc-900">
        {passed ? "Well done!" : "Keep practising"}
      </h2>
      <p className="mt-2 text-sm text-zinc-500">
        {passed
          ? `You passed with ${Math.round(pct * 100)}%.`
          : `You scored ${Math.round(pct * 100)}%. You need 80% to pass.`}
      </p>

      <div className="mt-8 space-y-3">
        <Link
          href={`/learner/projects/${projectId}/courses/${courseId}`}
          className="block w-full rounded-lg bg-zinc-900 px-4 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-zinc-700"
        >
          Back to course
        </Link>
        {!passed && (
          <button
            type="button"
            onClick={onRetry}
            className="w-full rounded-lg border border-zinc-200 px-4 py-2.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-50"
          >
            Try again
          </button>
        )}
      </div>
    </div>
  );
}
