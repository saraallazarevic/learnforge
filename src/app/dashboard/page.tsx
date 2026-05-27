import type { JSX } from "react";
import Link from "next/link";
import {
  teachers,
  students,
  assessmentProjects,
  enrollments,
} from "@/src/lib/mock-data";
import StatCard from "@/src/components/StatCard";
import ProjectCard from "@/src/components/ProjectCard";

export default function DashboardPage(): JSX.Element {
  const teacher = teachers[0];

  const teacherProjects = assessmentProjects.filter(
    (p) => p.teacherId === teacher.id,
  );
  const teacherStudents = students.filter((s) => s.teacherId === teacher.id);

  const teacherEnrollments = enrollments.filter((e) =>
    teacherProjects.some((p) => p.id === e.projectId),
  );
  const avgCompletion =
    teacherEnrollments.length > 0
      ? Math.round(
          teacherEnrollments.reduce((sum, e) => sum + e.progress, 0) /
            teacherEnrollments.length,
        )
      : 0;

  const recentProjects = [...teacherProjects]
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 3);

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-900">
          Welcome back, {teacher.name}
        </h1>
        <p className="mt-1 text-sm text-zinc-500">{teacher.school}</p>
      </div>

      <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total Projects" value={teacherProjects.length} />
        <StatCard label="Total Students" value={teacherStudents.length} />
        <StatCard label="Avg Completion" value={`${avgCompletion}%`} />
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-zinc-900">
            Recent Projects
          </h2>
          <Link
            href="/dashboard/projects"
            className="text-sm font-medium text-zinc-500 hover:text-zinc-900"
          >
            View all →
          </Link>
        </div>
        <div className="grid gap-4">
          {recentProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </main>
  );
}
