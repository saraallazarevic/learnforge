import type { JSX } from "react";
import { teachers, students, assessmentProjects, enrollments } from "@/src/lib/mock-data";
import DashboardContent from "@/src/components/DashboardContent";

export default function DashboardPage(): JSX.Element {
  const teacher = teachers[0];
  const teacherProjects = assessmentProjects.filter((p) => p.teacherId === teacher.id);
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

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-900">
          Welcome back, {teacher.name}
        </h1>
        <p className="mt-1 text-sm text-zinc-500">{teacher.school}</p>
      </div>
      <DashboardContent
        totalStudents={teacherStudents.length}
        avgCompletion={avgCompletion}
      />
    </main>
  );
}
