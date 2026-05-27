import type { JSX } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  assessmentProjects,
  courses,
  enrollments,
  students,
} from "@/src/lib/mock-data";
import StatusBadge from "@/src/components/StatusBadge";

type Props = { params: Promise<{ id: string }> };

export default async function ProjectDetailPage({
  params,
}: Props): Promise<JSX.Element> {
  const { id } = await params;

  const project = assessmentProjects.find((p) => p.id === id);
  if (!project) notFound();

  const projectCourses = courses.filter((c) => c.projectId === id);
  const projectEnrollments = enrollments.filter((e) => e.projectId === id);
  const enrolledStudents = students.filter((s) =>
    projectEnrollments.some((e) => e.studentId === s.id),
  );

  const dueDate = project.dueDate.toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <Link
        href="/dashboard/projects"
        className="mb-6 inline-block text-sm text-zinc-400 hover:text-zinc-700"
      >
        ← Projects
      </Link>

      <div className="mb-10">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-2xl font-bold text-zinc-900">{project.title}</h1>
          <StatusBadge status={project.status} />
        </div>
        <p className="mt-2 text-sm text-zinc-600">{project.description}</p>
        <p className="mt-3 text-xs text-zinc-400">Due {dueDate}</p>
      </div>

      <section className="mb-10">
        <h2 className="mb-4 text-lg font-semibold text-zinc-900">
          Courses ({projectCourses.length})
        </h2>
        <div className="grid gap-3">
          {projectCourses.map((course) => (
            <div
              key={course.id}
              className="rounded-xl border border-zinc-200 bg-white px-5 py-4"
            >
              <p className="font-medium text-zinc-900">{course.title}</p>
              <p className="mt-1 text-xs text-zinc-400">
                {course.lessons.length} lesson
                {course.lessons.length !== 1 ? "s" : ""} ·{" "}
                {course.quizzes.length} quiz
                {course.quizzes.length !== 1 ? "zes" : ""} ·{" "}
                {course.durationMinutes} min
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-zinc-900">
          Students ({enrolledStudents.length})
        </h2>
        <div className="grid gap-3">
          {enrolledStudents.map((student) => {
            const enrollment = projectEnrollments.find(
              (e) => e.studentId === student.id,
            );
            const progress = enrollment?.progress ?? 0;
            return (
              <div
                key={student.id}
                className="flex items-center gap-4 rounded-xl border border-zinc-200 bg-white px-5 py-4"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium text-zinc-900">
                    {student.name}
                  </p>
                  <p className="text-xs text-zinc-400">{student.email}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-1.5 w-28 overflow-hidden rounded-full bg-zinc-100">
                    <div
                      className="h-full rounded-full bg-zinc-900"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="w-9 text-right text-xs font-medium text-zinc-500">
                    {progress}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
