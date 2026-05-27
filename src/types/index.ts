export type Teacher = {
  id: string;
  name: string;
  email: string;
  school: string;
};

export type Student = {
  id: string;
  name: string;
  email: string;
  teacherId: string;
};

export type AssessmentStatus = "draft" | "published" | "archived";

export type AssessmentProject = {
  id: string;
  title: string;
  description: string;
  teacherId: string;
  createdAt: Date;
  dueDate: Date;
  status: AssessmentStatus;
};

export type Lesson = {
  id: string;
  title: string;
  content: string;
  order: number;
};

export type Quiz = {
  id: string;
  title: string;
  questions: QuizQuestion[];
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
};

export type Course = {
  id: string;
  projectId: string;
  title: string;
  lessons: Lesson[];
  quizzes: Quiz[];
  durationMinutes: number;
};

export type Enrollment = {
  id: string;
  studentId: string;
  projectId: string;
  enrolledAt: Date;
  completedAt: Date | null;
  progress: number;
};

export type QuizAttempt = {
  id: string;
  studentId: string;
  courseId: string;
  score: number;
  maxScore: number;
  completedAt: Date;
};
