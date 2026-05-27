import type { JSX } from "react";
import Link from "next/link";
import GenerateProjectForm from "@/src/components/GenerateProjectForm";

export default function NewProjectPage(): JSX.Element {
  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <div className="mb-8">
        <Link
          href="/dashboard/projects"
          className="mb-3 inline-block text-sm text-zinc-400 hover:text-zinc-700"
        >
          ← Projects
        </Link>
        <h1 className="text-2xl font-bold text-zinc-900">Generate Project</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Enter a curriculum theme and Claude will generate a full assessment
          project with courses and learning objectives.
        </p>
      </div>
      <GenerateProjectForm />
    </main>
  );
}
