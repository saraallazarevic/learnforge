import type { JSX } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getCourseDetail } from "@/src/lib/learner";
import QuizStatusButton from "@/src/components/QuizStatusButton";

const STUDENT_ID = "student-002";

type Props = { params: Promise<{ id: string; courseId: string }> };

export default async function LearnerCoursePage({
  params,
}: Props): Promise<JSX.Element> {
  const { id, courseId } = await params;
  const result = getCourseDetail(courseId, STUDENT_ID);
  if (!result) notFound();

  const { course, project } = result;

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <Link
        href={`/learner/projects/${id}`}
        className="mb-6 inline-block text-sm text-zinc-400 hover:text-zinc-700"
      >
        ← {project.title}
      </Link>

      <div className="mb-10">
        <h1 className="text-2xl font-bold text-zinc-900">{course.title}</h1>
        <p className="mt-1 text-xs text-zinc-400">{course.durationMinutes} min</p>
      </div>

      <section className="mb-10">
        <h2 className="mb-4 text-lg font-semibold text-zinc-900">
          Lessons ({course.lessons.length})
        </h2>
        <div className="grid gap-3">
          {course.lessons
            .slice()
            .sort((a, b) => a.order - b.order)
            .map((lesson, i) => (
              <div
                key={lesson.id}
                className="rounded-xl border border-zinc-200 bg-white px-5 py-4"
              >
                <p className="text-sm font-medium text-zinc-900">
                  {i + 1}. {lesson.title}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-500">
                  {lesson.content}
                </p>
              </div>
            ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-zinc-900">Quiz</h2>
        <div className="grid gap-3">
          {course.quizzes.map((quiz) => (
            <div
              key={quiz.id}
              className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-5 py-4"
            >
              <div>
                <p className="font-medium text-zinc-900">{quiz.title}</p>
                <p className="mt-0.5 text-xs text-zinc-400">
                  {quiz.questions.length} question
                  {quiz.questions.length !== 1 ? "s" : ""}
                </p>
              </div>
              <QuizStatusButton
                courseId={courseId}
                quizHref={`/learner/projects/${id}/courses/${courseId}/quiz`}
              />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
