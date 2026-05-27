import type { JSX } from "react";
import type { AssessmentProject } from "@/src/types";
import Link from "next/link";
import StatusBadge from "./StatusBadge";

type Props = { project: AssessmentProject };

export default function ProjectCard({ project }: Props): JSX.Element {
  const dueDate = project.dueDate.toLocaleDateString("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <Link
      href={`/dashboard/projects/${project.id}`}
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
      <p className="mt-4 text-xs text-zinc-400" suppressHydrationWarning>Due {dueDate}</p>
    </Link>
  );
}
