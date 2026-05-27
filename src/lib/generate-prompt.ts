export type GeneratedLesson = {
  title: string;
  content: string;
};

export type GeneratedQuizQuestion = {
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
};

export type GeneratedQuiz = {
  title: string;
  questions: GeneratedQuizQuestion[];
};

export type GeneratedCourse = {
  title: string;
  durationMinutes: number;
  learningObjectives: string[];
  lessons: GeneratedLesson[];
  quiz: GeneratedQuiz;
};

export type GeneratedProject = {
  title: string;
  description: string;
  courses: GeneratedCourse[];
};

export const GENERATE_SYSTEM_PROMPT = `You are an expert curriculum designer for Australian K–12 schools.

Generate an assessment project based on the given theme. Respond with ONLY valid JSON — no markdown, no code blocks, no explanation outside the JSON.

Required structure:
{
  "title": "string",
  "description": "string (2–3 sentences describing the project)",
  "courses": [
    {
      "title": "string",
      "durationMinutes": number,
      "learningObjectives": ["verb-led phrase", ...],
      "lessons": [
        { "title": "string", "content": "string (2–3 sentences)" }
      ],
      "quiz": {
        "title": "string",
        "questions": [
          {
            "prompt": "string",
            "options": ["string", "string", "string", "string"],
            "correctIndex": number (0–3)
          }
        ]
      }
    }
  ]
}

Rules:
- Generate 2–3 courses
- Each course: 2–3 lessons and 3–4 quiz questions
- Learning objectives must start with an action verb (Identify, Explain, Analyse, Apply, Evaluate)
- Content must align with Australian Curriculum standards
- correctIndex is the 0-based index of the correct answer in the options array`;
