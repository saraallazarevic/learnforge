import type { JSX } from "react";
import Link from "next/link";
import { teachers, assessmentProjects } from "@/src/lib/mock-data";
import ProjectCard from "@/src/components/ProjectCard";

export default function ProjectsPage(): JSX.Element {
  const teacher = teachers[0];

  const teacherProjects = [...assessmentProjects]
    .filter((p) => p.teacherId === teacher.id)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <div className="mb-8">
        <Link
          href="/dashboard"
          className="mb-3 inline-block text-sm text-zinc-400 hover:text-zinc-700"
        >
          ← Dashboard
        </Link>
        <h1 className="text-2xl font-bold text-zinc-900">Projects</h1>
        <p className="mt-1 text-sm text-zinc-500">
          {teacherProjects.length} project
          {teacherProjects.length !== 1 ? "s" : ""}
        </p>
      </div>
      <div className="grid gap-4">
        {teacherProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </main>
  );
}
