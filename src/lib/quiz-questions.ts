export type QuizItem = {
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
};

export const QUIZ_QUESTIONS: QuizItem[] = [
  {
    prompt: "What is the primary purpose of formative assessment?",
    options: [
      "To assign a final grade at the end of a unit",
      "To monitor student learning and inform teaching while it is in progress",
      "To rank students relative to their peers",
      "To fulfil mandatory school reporting requirements",
    ],
    correctIndex: 1,
    explanation:
      "Formative assessment is ongoing and embedded in teaching. It monitors learning progress and helps teachers and students adjust their approach while learning is still in progress — not after it has finished.",
  },
  {
    prompt:
      "According to Hattie's Visible Learning research, which feedback type has the highest impact on student achievement?",
    options: [
      "Praise about personal qualities (e.g. 'You're so smart')",
      "A numerical grade without written comments",
      "Task-specific feedback explaining what to improve and how",
      "Feedback delivered only at the end of a term",
    ],
    correctIndex: 2,
    explanation:
      "Hattie found that task-level, actionable feedback — clarifying what was done well and what needs changing — consistently produces the highest gains. Generic praise or grades alone have little effect on future performance.",
  },
  {
    prompt: "Which phrase best describes 'assessment for learning' (AfL)?",
    options: [
      "Assessments that certify a student's final achievement level",
      "Using assessment evidence to adapt teaching and support ongoing learning",
      "Standardised national tests that benchmark schools against each other",
      "Peer assessment activities completed at the conclusion of a unit",
    ],
    correctIndex: 1,
    explanation:
      "Assessment for Learning (AfL) is forward-looking. It uses evidence gathered during learning to adjust teaching and give students actionable guidance — rather than simply recording a result after the fact.",
  },
  {
    prompt:
      "In Bloom's revised taxonomy, which cognitive level represents the highest order of thinking?",
    options: ["Applying", "Analysing", "Evaluating", "Creating"],
    correctIndex: 3,
    explanation:
      "Creating sits at the apex of Bloom's revised taxonomy. It involves synthesising elements to produce something original, which requires all lower-order skills — remembering, understanding, applying, analysing, and evaluating — as a foundation.",
  },
  {
    prompt: "Which of the following is the best example of summative assessment?",
    options: [
      "A teacher asking comprehension questions during a lesson",
      "Students completing an exit ticket at the end of class",
      "A peer review checklist used to improve a draft",
      "A final examination used to determine a student's semester grade",
    ],
    correctIndex: 3,
    explanation:
      "Summative assessment evaluates learning at the end of an instructional period. A final exam used to calculate a grade is the classic example — it summarises what has been learned, rather than guiding what comes next.",
  },
];
