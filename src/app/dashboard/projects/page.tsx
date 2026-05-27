"use client";
// Reads localStorage projects via useProjects — must be client
import type { JSX } from "react";
import Link from "next/link";
import { useProjects } from "@/src/lib/hooks/useProjects";
import ProjectCard from "@/src/components/ProjectCard";

const TEACHER_ID = "teacher-001";

export default function ProjectsPage(): JSX.Element {
  const { projects } = useProjects();
  const teacherProjects = projects.filter((p) => p.teacherId === TEACHER_ID);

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
          {teacherProjects.length} project{teacherProjects.length !== 1 ? "s" : ""}
        </p>
      </div>
      <div className="mb-6">
        <Link
          href="/dashboard/projects/new"
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
        >
          + New Project
        </Link>
      </div>
      <div className="grid gap-4">
        {teacherProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </main>
  );
}
