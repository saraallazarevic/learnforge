import type { JSX } from "react";
import { notFound } from "next/navigation";
import { getStudent, getStudentEnrolledProjects } from "@/src/lib/learner";
import EnrollmentCard from "@/src/components/EnrollmentCard";

const STUDENT_ID = "student-002";

export default function LearnerDashboardPage(): JSX.Element {
  const student = getStudent(STUDENT_ID);
  if (!student) notFound();

  const enrolled = getStudentEnrolledProjects(STUDENT_ID);

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-900">
          Welcome back, {student.name}
        </h1>
        <p className="mt-1 text-sm text-zinc-500">{student.email}</p>
      </div>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-zinc-900">
          My Projects ({enrolled.length})
        </h2>
        {enrolled.length === 0 ? (
          <p className="text-sm text-zinc-400">No projects assigned yet.</p>
        ) : (
          <div className="grid gap-4">
            {enrolled.map(({ project, enrollment }) => (
              <EnrollmentCard
                key={project.id}
                project={project}
                enrollment={enrollment}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
