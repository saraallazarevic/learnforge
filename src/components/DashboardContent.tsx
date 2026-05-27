"use client";
// Reads localStorage projects via useProjects — must be client
import type { JSX } from "react";
import Link from "next/link";
import { useProjects } from "@/src/lib/hooks/useProjects";
import StatCard from "@/src/components/StatCard";
import ProjectCard from "@/src/components/ProjectCard";

const TEACHER_ID = "teacher-001";

type Props = {
  totalStudents: number;
  avgCompletion: number;
};

export default function DashboardContent({
  totalStudents,
  avgCompletion,
}: Props): JSX.Element {
  const { projects } = useProjects();
  const teacherProjects = projects.filter((p) => p.teacherId === TEACHER_ID);
  const recentProjects = teacherProjects.slice(0, 3);

  return (
    <>
      <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total Projects" value={teacherProjects.length} />
        <StatCard label="Total Students" value={totalStudents} />
        <StatCard label="Avg Completion" value={`${avgCompletion}%`} />
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-zinc-900">
            Recent Projects
          </h2>
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard/projects/new"
              className="rounded-lg bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-zinc-700"
            >
              + New Project
            </Link>
            <Link
              href="/dashboard/projects"
              className="text-sm font-medium text-zinc-500 hover:text-zinc-900"
            >
              View all →
            </Link>
          </div>
        </div>
        <div className="grid gap-4">
          {recentProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </>
  );
}
