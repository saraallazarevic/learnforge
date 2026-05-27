import type { JSX } from "react";

type Props = {
  answeredCount: number;
  totalCount: number;
  onContinue: () => void;
  onViewResults: () => void;
};

export default function QuizResumePrompt({
  answeredCount,
  totalCount,
  onContinue,
  onViewResults,
}: Props): JSX.Element {
  const progress = (answeredCount / totalCount) * 100;

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold text-zinc-900">Quiz in Progress</h2>
      <p className="mt-2 text-sm text-zinc-500">
        You&apos;ve answered {answeredCount} of {totalCount} questions.
      </p>

      <div className="mx-auto mt-6 max-w-xs">
        <div className="mb-1 flex justify-between text-xs text-zinc-400">
          <span>{answeredCount} answered</span>
          <span>{totalCount - answeredCount} remaining</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-zinc-100">
          <div
            className="h-full rounded-full bg-zinc-900 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mt-8 space-y-3">
        <button
          type="button"
          onClick={onContinue}
          className="w-full rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
        >
          Continue Quiz
        </button>
        <button
          type="button"
          onClick={onViewResults}
          className="w-full rounded-lg border border-zinc-200 px-4 py-2.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-50"
        >
          View Results So Far
        </button>
      </div>
    </div>
  );
}
