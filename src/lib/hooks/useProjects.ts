import { useState, useEffect } from "react";
import type { AssessmentProject } from "@/src/types";
import { assessmentProjects as MOCK_PROJECTS } from "@/src/lib/mock-data";

const STORAGE_KEY = "learnforge_projects";

type StoredProject = Omit<AssessmentProject, "createdAt" | "dueDate"> & {
  createdAt: string;
  dueDate: string;
};

function readFromStorage(): AssessmentProject[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredProject[];
    return parsed.map((p) => ({
      ...p,
      createdAt: new Date(p.createdAt),
      dueDate: new Date(p.dueDate),
    }));
  } catch {
    return [];
  }
}

function writeToStorage(projects: AssessmentProject[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch {
    // Silently fail — storage quota exceeded or unavailable
  }
}

export function useProjects(): {
  projects: AssessmentProject[];
  addProject: (project: AssessmentProject) => void;
} {
  const [stored, setStored] = useState<AssessmentProject[]>([]);

  useEffect(() => {
    // Reading localStorage after hydration — intentional external store sync
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStored(readFromStorage());
  }, []);

  const mockIds = new Set(MOCK_PROJECTS.map((p) => p.id));
  const uniqueStored = stored.filter((p) => !mockIds.has(p.id));
  const projects = [...MOCK_PROJECTS, ...uniqueStored].sort(
    (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
  );

  function addProject(project: AssessmentProject): void {
    const updated = [...stored, project];
    setStored(updated);
    writeToStorage(updated);
  }

  return { projects, addProject };
}
