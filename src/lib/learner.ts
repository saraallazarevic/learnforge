import {
  students,
  assessmentProjects,
  courses,
  enrollments,
  quizAttempts,
} from "@/src/lib/mock-data";
import type {
  Student,
  AssessmentProject,
  Course,
  Enrollment,
  QuizAttempt,
} from "@/src/types";

export function getStudent(studentId: string): Student | undefined {
  return students.find((s) => s.id === studentId);
}

export function getStudentEnrolledProjects(studentId: string): Array<{
  project: AssessmentProject;
  enrollment: Enrollment;
}> {
  return enrollments
    .filter((e) => e.studentId === studentId)
    .flatMap((enrollment) => {
      const project = assessmentProjects.find(
        (p) => p.id === enrollment.projectId,
      );
      return project ? [{ project, enrollment }] : [];
    });
}

export function getProjectWithEnrollment(
  projectId: string,
  studentId: string,
): {
  project: AssessmentProject;
  enrollment: Enrollment;
  projectCourses: Course[];
} | null {
  const project = assessmentProjects.find((p) => p.id === projectId);
  const enrollment = enrollments.find(
    (e) => e.projectId === projectId && e.studentId === studentId,
  );
  if (!project || !enrollment) return null;
  const projectCourses = courses.filter((c) => c.projectId === projectId);
  return { project, enrollment, projectCourses };
}

export function getCourseDetail(
  courseId: string,
  studentId: string,
): {
  course: Course;
  project: AssessmentProject;
  attempt: QuizAttempt | null;
} | null {
  const course = courses.find((c) => c.id === courseId);
  if (!course) return null;
  const project = assessmentProjects.find((p) => p.id === course.projectId);
  if (!project) return null;
  const attempt =
    quizAttempts.find(
      (a) => a.courseId === courseId && a.studentId === studentId,
    ) ?? null;
  return { course, project, attempt };
}

export function getStudentQuizAttempts(studentId: string): QuizAttempt[] {
  return quizAttempts.filter((a) => a.studentId === studentId);
}
