import type { JSX } from "react";
import type { AssessmentProject, Enrollment } from "@/src/types";
import Link from "next/link";
import StatusBadge from "./StatusBadge";

type Props = {
  project: AssessmentProject;
  enrollment: Enrollment;
};

export default function EnrollmentCard({
  project,
  enrollment,
}: Props): JSX.Element {
  const dueDate = project.dueDate.toLocaleDateString("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <Link
      href={`/learner/projects/${project.id}`}
      className="block rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-base font-semibold leading-snug text-zinc-900">
          {project.title}
        </h3>
        <StatusBadge status={project.status} />
      </div>
      <p className="mt-2 line-clamp-2 text-sm text-zinc-500">
        {project.description}
      </p>
      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-xs text-zinc-400">Progress</span>
          <span className="text-xs font-medium text-zinc-600">
            {enrollment.progress}%
          </span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-zinc-100">
          <div
            className="h-full rounded-full bg-zinc-900"
            style={{ width: `${enrollment.progress}%` }}
          />
        </div>
      </div>
      <p className="mt-3 text-xs text-zinc-400" suppressHydrationWarning>Due {dueDate}</p>
    </Link>
  );
}
