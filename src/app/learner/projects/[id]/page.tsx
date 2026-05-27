import type { JSX } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getProjectWithEnrollment,
  getStudentQuizAttempts,
} from "@/src/lib/learner";
import StatusBadge from "@/src/components/StatusBadge";

const STUDENT_ID = "student-002";

type Props = { params: Promise<{ id: string }> };

export default async function LearnerProjectPage({
  params,
}: Props): Promise<JSX.Element> {
  const { id } = await params;
  const result = getProjectWithEnrollment(id, STUDENT_ID);
  if (!result) notFound();

  const { project, enrollment, projectCourses } = result;
  const attempts = getStudentQuizAttempts(STUDENT_ID);

  const dueDate = project.dueDate.toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <Link
        href="/learner"
        className="mb-6 inline-block text-sm text-zinc-400 hover:text-zinc-700"
      >
        ← My Projects
      </Link>

      <div className="mb-10">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-2xl font-bold text-zinc-900">{project.title}</h1>
          <StatusBadge status={project.status} />
        </div>
        <p className="mt-2 text-sm text-zinc-600">{project.description}</p>
        <p className="mt-2 text-xs text-zinc-400">Due {dueDate}</p>
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs text-zinc-400">Overall progress</span>
            <span className="text-xs font-medium text-zinc-600">
              {enrollment.progress}%
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
            <div
              className="h-full rounded-full bg-zinc-900"
              style={{ width: `${enrollment.progress}%` }}
            />
          </div>
        </div>
      </div>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-zinc-900">
          Courses ({projectCourses.length})
        </h2>
        <div className="grid gap-3">
          {projectCourses.map((course) => {
            const attempt = attempts.find((a) => a.courseId === course.id);
            return (
              <Link
                key={course.id}
                href={`/learner/projects/${id}/courses/${course.id}`}
                className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-5 py-4 transition-shadow hover:shadow-sm"
              >
                <div>
                  <p className="font-medium text-zinc-900">{course.title}</p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    {course.lessons.length} lesson
                    {course.lessons.length !== 1 ? "s" : ""} ·{" "}
                    {course.durationMinutes} min
                  </p>
                </div>
                {attempt ? (
                  <span className="rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-200">
                    {attempt.score}/{attempt.maxScore}
                  </span>
                ) : (
                  <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-500">
                    Not started
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
