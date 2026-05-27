import type { JSX } from "react";
import Link from "next/link";
import QuizEngine from "@/src/components/QuizEngine";

type Props = { params: Promise<{ id: string; courseId: string }> };

export default async function QuizPage({ params }: Props): Promise<JSX.Element> {
  const { id, courseId } = await params;

  return (
    <main className="mx-auto max-w-2xl px-6 py-10">
      <Link
        href={`/learner/projects/${id}/courses/${courseId}`}
        className="mb-8 inline-block text-sm text-zinc-400 hover:text-zinc-700"
      >
        ← Back to course
      </Link>
      <QuizEngine projectId={id} courseId={courseId} />
    </main>
  );
}
