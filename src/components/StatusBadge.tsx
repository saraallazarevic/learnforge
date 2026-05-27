import type { JSX } from "react";
import type { AssessmentStatus } from "@/src/types";

const variantClasses: Record<AssessmentStatus, string> = {
  draft: "bg-zinc-100 text-zinc-600 ring-zinc-200",
  published: "bg-green-50 text-green-700 ring-green-200",
  archived: "bg-amber-50 text-amber-700 ring-amber-200",
};

type Props = { status: AssessmentStatus };

export default function StatusBadge({ status }: Props): JSX.Element {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ring-1 ring-inset ${variantClasses[status]}`}
    >
      {status}
    </span>
  );
}
