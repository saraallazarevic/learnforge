import type { JSX } from "react";
import type { QuizAnswer } from "@/src/lib/quiz-engine";
import type { QuizItem } from "@/src/lib/quiz-questions";

type Props = {
  answers: QuizAnswer[];
  questions: QuizItem[];
  onContinue: () => void;
};

export default function QuizPartialResults({
  answers,
  questions,
  onContinue,
}: Props): JSX.Element {
  const correctCount = answers.filter((a) => a.isCorrect).length;

  return (
    <div>
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-zinc-900">Results So Far</h2>
        <p className="mt-1 text-sm text-zinc-500">
          {correctCount} of {answers.length} correct — {answers.length} of{" "}
          {questions.length} questions answered
        </p>
      </div>

      <div className="space-y-3">
        {answers.map((answer, i) => {
          const q = questions[i];
          return (
            <div
              key={i}
              className={`rounded-lg border p-4 ${
                answer.isCorrect
                  ? "border-green-200 bg-green-50"
                  : "border-red-200 bg-red-50"
              }`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`mt-0.5 shrink-0 text-sm font-bold ${
                    answer.isCorrect ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {answer.isCorrect ? "✓" : "✗"}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-zinc-800">{q.prompt}</p>
                  {!answer.isCorrect && (
                    <p className="mt-1 text-xs text-zinc-500">
                      You chose:{" "}
                      <span className="text-red-600">
                        {q.options[answer.selectedIndex]}
                      </span>{" "}
                      · Correct:{" "}
                      <span className="text-green-700">
                        {q.options[q.correctIndex]}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8">
        <button
          type="button"
          onClick={onContinue}
          className="w-full rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
        >
          Continue Quiz →
        </button>
      </div>
    </div>
  );
}
