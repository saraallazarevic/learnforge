import type { JSX } from "react";
import type { GeneratedProject } from "@/src/lib/generate-prompt";

type Props = { project: GeneratedProject };

export default function GeneratedProjectPreview({
  project,
}: Props): JSX.Element {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-zinc-900">{project.title}</h2>
        <p className="mt-1 text-sm text-zinc-600">{project.description}</p>
      </div>

      <div className="space-y-4">
        {project.courses.map((course, i) => (
          <div
            key={i}
            className="rounded-xl border border-zinc-200 bg-white p-5"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-zinc-900">{course.title}</h3>
              <span className="text-xs text-zinc-400">
                {course.durationMinutes} min
              </span>
            </div>

            <div className="mb-4">
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-zinc-400">
                Learning objectives
              </p>
              <ul className="space-y-1">
                {course.learningObjectives.map((obj, j) => (
                  <li key={j} className="flex gap-2 text-sm text-zinc-700">
                    <span className="mt-0.5 shrink-0 text-zinc-300">—</span>
                    {obj}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-4">
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-zinc-400">
                Lessons
              </p>
              <ol className="space-y-1">
                {course.lessons.map((lesson, j) => (
                  <li key={j} className="text-sm text-zinc-700">
                    {j + 1}. {lesson.title}
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-lg bg-zinc-50 px-4 py-3">
              <p className="text-sm font-medium text-zinc-700">
                {course.quiz.title}
              </p>
              <p className="mt-0.5 text-xs text-zinc-400">
                {course.quiz.questions.length} question
                {course.quiz.questions.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
