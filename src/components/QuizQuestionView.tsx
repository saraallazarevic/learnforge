import type { JSX } from "react";
import type { QuizItem } from "@/src/lib/quiz-questions";

const LABELS = ["A", "B", "C", "D"] as const;

type Props = {
  item: QuizItem;
  questionNumber: number;
  total: number;
  selectedOption: number | null;
  phase: "asking" | "reviewing";
  onSelect: (index: number) => void;
  onConfirm: () => void;
  onNext: () => void;
  isLast: boolean;
};

function optionClass(
  index: number,
  selectedOption: number | null,
  phase: "asking" | "reviewing",
  correctIndex: number,
): string {
  const base =
    "flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors";
  if (phase === "reviewing") {
    if (index === correctIndex)
      return `${base} border-green-300 bg-green-50 text-green-900`;
    if (index === selectedOption)
      return `${base} border-red-300 bg-red-50 text-red-900`;
    return `${base} border-zinc-100 bg-white text-zinc-400`;
  }
  if (index === selectedOption)
    return `${base} border-zinc-900 bg-zinc-900 text-white`;
  return `${base} border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400 hover:bg-zinc-50`;
}

export default function QuizQuestionView({
  item,
  questionNumber,
  total,
  selectedOption,
  phase,
  onSelect,
  onConfirm,
  onNext,
  isLast,
}: Props): JSX.Element {
  const isCorrect = selectedOption === item.correctIndex;

  return (
    <div>
      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-zinc-400">
        Question {questionNumber} of {total}
      </p>
      <p className="mb-6 text-base font-semibold leading-snug text-zinc-900">
        {item.prompt}
      </p>

      <div className="mb-6 space-y-2.5">
        {item.options.map((option, i) => (
          <button
            key={i}
            type="button"
            disabled={phase === "reviewing"}
            onClick={() => onSelect(i)}
            className={optionClass(i, selectedOption, phase, item.correctIndex)}
          >
            <span className="mt-0.5 w-4 shrink-0 text-xs font-bold">
              {LABELS[i]}
            </span>
            <span>{option}</span>
          </button>
        ))}
      </div>

      {phase === "reviewing" && (
        <div
          className={`mb-6 rounded-xl px-4 py-3 text-sm ${
            isCorrect ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"
          }`}
        >
          <p className="font-semibold">{isCorrect ? "Correct!" : "Incorrect."}</p>
          <p className="mt-1 leading-relaxed">{item.explanation}</p>
        </div>
      )}

      {phase === "asking" ? (
        <button
          type="button"
          disabled={selectedOption === null}
          onClick={onConfirm}
          className="w-full rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Confirm
        </button>
      ) : (
        <button
          type="button"
          onClick={onNext}
          className="w-full rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
        >
          {isLast ? "See Results" : "Next Question →"}
        </button>
      )}
    </div>
  );
}
