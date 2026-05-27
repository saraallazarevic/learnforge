"use client";
// Needs useState, form events, fetch/streaming, localStorage — must be client
import { useState } from "react";
import type { JSX } from "react";
import type { GeneratedProject } from "@/src/lib/generate-prompt";
import GeneratedProjectPreview from "./GeneratedProjectPreview";
import { streamGenerate } from "@/src/lib/generate-api";
import { useProjects } from "@/src/lib/hooks/useProjects";

type State =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "done"; data: GeneratedProject }
  | { status: "error"; message: string };

const QUICK_THEMES = [
  { label: "Year 9 Science", subtitle: "Ecosystems & Environment", value: "Year 9 Science — Ecosystems and Environment" },
  { label: "Year 8 History", subtitle: "Australian Democracy & Civics", value: "Year 8 History — Australian Democracy and Civics" },
  { label: "Year 9 Mathematics", subtitle: "Statistics & Financial Literacy", value: "Year 9 Maths — Statistics and Financial Literacy" },
] as const;

export default function GenerateProjectForm(): JSX.Element {
  const { addProject } = useProjects();
  const [theme, setTheme] = useState("");
  const [state, setState] = useState<State>({ status: "idle" });

  async function generate(themeValue: string): Promise<void> {
    setState({ status: "loading" });
    try {
      const data = await streamGenerate(themeValue);
      addProject({
        id: crypto.randomUUID(),
        title: data.title,
        description: data.description,
        teacherId: "teacher-001",
        createdAt: new Date(),
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        status: "draft",
      });
      setState({ status: "done", data });
    } catch (err) {
      setState({ status: "error", message: err instanceof Error ? err.message : "Generation failed" });
    }
  }

  function handleSubmit(e: { preventDefault(): void }): void {
    e.preventDefault();
    void generate(theme);
  }

  if (state.status === "done") {
    return (
      <div>
        <GeneratedProjectPreview project={state.data} />
        <button
          onClick={() => setState({ status: "idle" })}
          className="mt-6 rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-50"
        >
          Generate another
        </button>
      </div>
    );
  }

  const isLoading = state.status === "loading";

  return (
    <div className="max-w-xl">
      <div className="mb-6">
        <p className="mb-3 text-sm font-medium text-zinc-700">Quick start</p>
        <div className="grid grid-cols-3 gap-3">
          {QUICK_THEMES.map(({ label, subtitle, value }) => (
            <button
              key={value}
              type="button"
              disabled={isLoading}
              onClick={() => { setTheme(value); void generate(value); }}
              className="rounded-lg border border-zinc-200 px-3 py-3 text-left transition-colors hover:border-zinc-400 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span className="block text-sm font-medium text-zinc-900">{label}</span>
              <span className="block text-xs text-zinc-500">{subtitle}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="relative mb-6 flex items-center">
        <div className="flex-grow border-t border-zinc-200" />
        <span className="mx-3 flex-shrink text-xs text-zinc-400">or enter your own</span>
        <div className="flex-grow border-t border-zinc-200" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="theme" className="block text-sm font-medium text-zinc-700">Project theme</label>
          <input
            id="theme"
            type="text"
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            placeholder="e.g. Year 9 Chemistry — Periodic Table"
            disabled={isLoading}
            className="mt-1 block w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500 disabled:opacity-50"
          />
        </div>

        {state.status === "error" && <p className="text-sm text-red-600">{state.message}</p>}

        <button
          type="submit"
          disabled={isLoading || !theme.trim()}
          className="w-full rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? "Generating…" : "Generate Project"}
        </button>
      </form>

      {isLoading && (
        <div className="mt-8 space-y-6">
          {[72, 60, 80].map((w, i) => (
            <div key={i} className="space-y-2">
              <div className="h-4 animate-pulse rounded bg-zinc-200" style={{ width: `${w}%` }} />
              <div className="h-3 animate-pulse rounded bg-zinc-100" style={{ width: "90%" }} />
              <div className="h-3 animate-pulse rounded bg-zinc-100" style={{ width: "75%" }} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
