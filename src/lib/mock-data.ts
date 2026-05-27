import type {
  Teacher,
  Student,
  AssessmentProject,
  Course,
  Enrollment,
  QuizAttempt,
} from "@/src/types";

export const teachers: Teacher[] = [
  {
    id: "teacher-001",
    name: "Priya Nair",
    email: "p.nair@camberwell.vic.edu.au",
    school: "Camberwell High School",
  },
  {
    id: "teacher-002",
    name: "James Kowalski",
    email: "j.kowalski@scotchcollege.vic.edu.au",
    school: "Scotch College Melbourne",
  },
];

export const students: Student[] = [
  // Priya's class
  {
    id: "student-001",
    name: "Anika Sharma",
    email: "anika.sharma@student.camberwell.vic.edu.au",
    teacherId: "teacher-001",
  },
  {
    id: "student-002",
    name: "Lachlan Byrne",
    email: "lachlan.byrne@student.camberwell.vic.edu.au",
    teacherId: "teacher-001",
  },
  {
    id: "student-003",
    name: "Mei-Ling Zhou",
    email: "meiling.zhou@student.camberwell.vic.edu.au",
    teacherId: "teacher-001",
  },
  // James's class
  {
    id: "student-004",
    name: "Oliver Papadopoulos",
    email: "oliver.papadopoulos@student.scotchcollege.vic.edu.au",
    teacherId: "teacher-002",
  },
  {
    id: "student-005",
    name: "Zara Nguyen",
    email: "zara.nguyen@student.scotchcollege.vic.edu.au",
    teacherId: "teacher-002",
  },
  {
    id: "student-006",
    name: "Flynn O'Brien",
    email: "flynn.obrien@student.scotchcollege.vic.edu.au",
    teacherId: "teacher-002",
  },
];

export const assessmentProjects: AssessmentProject[] = [
  {
    id: "project-001",
    title: "Year 10 English — Persuasive Writing Unit",
    description:
      "Students analyse and construct persuasive texts across print and digital media, focusing on rhetorical devices and audience awareness.",
    teacherId: "teacher-001",
    createdAt: new Date("2026-02-03"),
    dueDate: new Date("2026-05-30"),
    status: "published",
  },
  {
    id: "project-002",
    title: "Year 10 English — Close Reading of Poetry",
    description:
      "A deep-dive into contemporary Australian poetry, covering form, voice, and cultural context.",
    teacherId: "teacher-001",
    createdAt: new Date("2026-03-10"),
    dueDate: new Date("2026-06-20"),
    status: "draft",
  },
  {
    id: "project-003",
    title: "Year 11 Biology — Cell Biology and Genetics",
    description:
      "Covers cell structure, mitosis, meiosis, Mendelian genetics, and introductory molecular biology.",
    teacherId: "teacher-002",
    createdAt: new Date("2026-02-17"),
    dueDate: new Date("2026-06-13"),
    status: "published",
  },
];

export const courses: Course[] = [
  // project-001 courses
  {
    id: "course-001",
    projectId: "project-001",
    title: "Foundations of Persuasion",
    durationMinutes: 45,
    lessons: [
      {
        id: "lesson-001",
        title: "What Makes an Argument Persuasive?",
        content:
          "An introduction to ethos, pathos, and logos with examples drawn from Australian political speeches.",
        order: 1,
      },
      {
        id: "lesson-002",
        title: "Identifying Rhetorical Devices",
        content:
          "Survey of anaphora, tricolon, rhetorical questions, and loaded language, with annotated text samples.",
        order: 2,
      },
    ],
    quizzes: [
      {
        id: "quiz-001",
        title: "Rhetorical Devices Check",
        questions: [
          {
            id: "qq-001",
            prompt: "Which rhetorical appeal targets the audience's emotions?",
            options: ["Ethos", "Logos", "Pathos", "Kairos"],
            correctIndex: 2,
          },
          {
            id: "qq-002",
            prompt:
              "Repeating a phrase at the start of successive clauses is called:",
            options: ["Tricolon", "Anaphora", "Epistrophe", "Chiasmus"],
            correctIndex: 1,
          },
          {
            id: "qq-003",
            prompt: "A rhetorical question is asked primarily to:",
            options: [
              "Receive a factual answer",
              "Confuse the audience",
              "Create emphasis or provoke thought",
              "Introduce new evidence",
            ],
            correctIndex: 2,
          },
        ],
      },
    ],
  },
  {
    id: "course-002",
    projectId: "project-001",
    title: "Constructing a Persuasive Essay",
    durationMinutes: 60,
    lessons: [
      {
        id: "lesson-003",
        title: "Essay Structure and Contention",
        content:
          "How to frame a clear contention, structure body paragraphs using TEEL, and write a compelling conclusion.",
        order: 1,
      },
      {
        id: "lesson-004",
        title: "Integrating Evidence",
        content:
          "Selecting and embedding quotations, statistics, and expert opinion to support arguments.",
        order: 2,
      },
      {
        id: "lesson-005",
        title: "Counter-arguments and Rebuttals",
        content:
          "Strategies for acknowledging opposing views without undermining your own position.",
        order: 3,
      },
    ],
    quizzes: [
      {
        id: "quiz-002",
        title: "Essay Craft Quiz",
        questions: [
          {
            id: "qq-004",
            prompt: "In the TEEL paragraph structure, what does 'E' stand for?",
            options: ["Emphasis", "Evidence", "Explain", "Either evidence or explain"],
            correctIndex: 3,
          },
          {
            id: "qq-005",
            prompt:
              "Which of the following best introduces a counter-argument?",
            options: [
              "Furthermore, ...",
              "Admittedly, some argue that ...",
              "In conclusion, ...",
              "As a result, ...",
            ],
            correctIndex: 1,
          },
        ],
      },
    ],
  },
  // project-002 courses
  {
    id: "course-003",
    projectId: "project-002",
    title: "Reading Australian Poetry",
    durationMinutes: 50,
    lessons: [
      {
        id: "lesson-006",
        title: "Form and Free Verse",
        content:
          "Comparing structured forms (sonnet, villanelle) with free verse, and why contemporary Australian poets favour the latter.",
        order: 1,
      },
      {
        id: "lesson-007",
        title: "Voice and Persona",
        content:
          "Distinguishing between the poet, speaker, and persona; analysing how voice shapes meaning.",
        order: 2,
      },
    ],
    quizzes: [
      {
        id: "quiz-003",
        title: "Poetry Fundamentals",
        questions: [
          {
            id: "qq-006",
            prompt: "A villanelle has how many lines?",
            options: ["14", "19", "16", "12"],
            correctIndex: 1,
          },
          {
            id: "qq-007",
            prompt: "The 'speaker' of a poem refers to:",
            options: [
              "The poet themselves",
              "The fictional voice narrating the poem",
              "The publisher",
              "The reader",
            ],
            correctIndex: 1,
          },
        ],
      },
    ],
  },
  // project-003 courses
  {
    id: "course-004",
    projectId: "project-003",
    title: "Cell Structure and Function",
    durationMinutes: 55,
    lessons: [
      {
        id: "lesson-008",
        title: "Prokaryotic vs Eukaryotic Cells",
        content:
          "Key structural differences, with electron micrograph examples from common organisms studied in Australian Year 11 Biology.",
        order: 1,
      },
      {
        id: "lesson-009",
        title: "Organelles and Their Roles",
        content:
          "Detailed walkthrough of the nucleus, mitochondria, endoplasmic reticulum, Golgi apparatus, and chloroplasts.",
        order: 2,
      },
    ],
    quizzes: [
      {
        id: "quiz-004",
        title: "Cell Biology Quiz",
        questions: [
          {
            id: "qq-008",
            prompt: "Which organelle is responsible for ATP synthesis?",
            options: ["Ribosome", "Mitochondria", "Golgi apparatus", "Vacuole"],
            correctIndex: 1,
          },
          {
            id: "qq-009",
            prompt: "Prokaryotic cells lack a:",
            options: [
              "Cell membrane",
              "Ribosome",
              "Membrane-bound nucleus",
              "DNA molecule",
            ],
            correctIndex: 2,
          },
          {
            id: "qq-010",
            prompt: "Chloroplasts are found in:",
            options: [
              "Animal cells only",
              "All eukaryotic cells",
              "Plant and algal cells",
              "Prokaryotic cells only",
            ],
            correctIndex: 2,
          },
        ],
      },
    ],
  },
  {
    id: "course-005",
    projectId: "project-003",
    title: "Genetics and Inheritance",
    durationMinutes: 70,
    lessons: [
      {
        id: "lesson-010",
        title: "Mendelian Genetics",
        content:
          "Dominant and recessive alleles, monohybrid crosses, and Punnett squares using real trait examples.",
        order: 1,
      },
      {
        id: "lesson-011",
        title: "Mitosis and Meiosis",
        content:
          "Stage-by-stage comparison of mitosis and meiosis, with focus on genetic variation produced by meiosis.",
        order: 2,
      },
    ],
    quizzes: [
      {
        id: "quiz-005",
        title: "Genetics Quiz",
        questions: [
          {
            id: "qq-011",
            prompt:
              "A cross between two heterozygous parents (Aa × Aa) produces what ratio of dominant to recessive phenotype?",
            options: ["1:1", "2:1", "3:1", "4:0"],
            correctIndex: 2,
          },
          {
            id: "qq-012",
            prompt: "How many chromosomes does a human gamete contain?",
            options: ["46", "23", "92", "44"],
            correctIndex: 1,
          },
          {
            id: "qq-013",
            prompt: "Genetic variation in offspring is primarily produced by:",
            options: ["Mitosis", "Binary fission", "Meiosis", "DNA replication"],
            correctIndex: 2,
          },
        ],
      },
    ],
  },
];

// All students enrolled in their teacher's projects
export const enrollments: Enrollment[] = [
  // Priya's students → project-001
  {
    id: "enrol-001",
    studentId: "student-001",
    projectId: "project-001",
    enrolledAt: new Date("2026-02-05"),
    completedAt: new Date("2026-05-10"),
    progress: 100,
  },
  {
    id: "enrol-002",
    studentId: "student-002",
    projectId: "project-001",
    enrolledAt: new Date("2026-02-05"),
    completedAt: null,
    progress: 72,
  },
  {
    id: "enrol-003",
    studentId: "student-003",
    projectId: "project-001",
    enrolledAt: new Date("2026-02-05"),
    completedAt: null,
    progress: 45,
  },
  // Priya's students → project-002 (draft, so lower engagement)
  {
    id: "enrol-004",
    studentId: "student-001",
    projectId: "project-002",
    enrolledAt: new Date("2026-03-12"),
    completedAt: null,
    progress: 30,
  },
  {
    id: "enrol-005",
    studentId: "student-002",
    projectId: "project-002",
    enrolledAt: new Date("2026-03-12"),
    completedAt: null,
    progress: 0,
  },
  {
    id: "enrol-006",
    studentId: "student-003",
    projectId: "project-002",
    enrolledAt: new Date("2026-03-12"),
    completedAt: null,
    progress: 15,
  },
  // James's students → project-003
  {
    id: "enrol-007",
    studentId: "student-004",
    projectId: "project-003",
    enrolledAt: new Date("2026-02-19"),
    completedAt: null,
    progress: 88,
  },
  {
    id: "enrol-008",
    studentId: "student-005",
    projectId: "project-003",
    enrolledAt: new Date("2026-02-19"),
    completedAt: null,
    progress: 60,
  },
  {
    id: "enrol-009",
    studentId: "student-006",
    projectId: "project-003",
    enrolledAt: new Date("2026-02-19"),
    completedAt: new Date("2026-05-20"),
    progress: 100,
  },
];

export const quizAttempts: QuizAttempt[] = [
  // Anika — strong performer
  {
    id: "attempt-001",
    studentId: "student-001",
    courseId: "course-001",
    score: 3,
    maxScore: 3,
    completedAt: new Date("2026-02-20"),
  },
  {
    id: "attempt-002",
    studentId: "student-001",
    courseId: "course-002",
    score: 2,
    maxScore: 2,
    completedAt: new Date("2026-03-05"),
  },
  // Lachlan — mid-range
  {
    id: "attempt-003",
    studentId: "student-002",
    courseId: "course-001",
    score: 2,
    maxScore: 3,
    completedAt: new Date("2026-02-22"),
  },
  {
    id: "attempt-004",
    studentId: "student-002",
    courseId: "course-002",
    score: 1,
    maxScore: 2,
    completedAt: new Date("2026-03-10"),
  },
  // Mei-Ling — still catching up
  {
    id: "attempt-005",
    studentId: "student-003",
    courseId: "course-001",
    score: 1,
    maxScore: 3,
    completedAt: new Date("2026-03-01"),
  },
  // Oliver — high achiever
  {
    id: "attempt-006",
    studentId: "student-004",
    courseId: "course-004",
    score: 3,
    maxScore: 3,
    completedAt: new Date("2026-03-03"),
  },
  {
    id: "attempt-007",
    studentId: "student-004",
    courseId: "course-005",
    score: 3,
    maxScore: 3,
    completedAt: new Date("2026-04-08"),
  },
  // Zara — solid but not perfect
  {
    id: "attempt-008",
    studentId: "student-005",
    courseId: "course-004",
    score: 2,
    maxScore: 3,
    completedAt: new Date("2026-03-05"),
  },
  {
    id: "attempt-009",
    studentId: "student-005",
    courseId: "course-005",
    score: 2,
    maxScore: 3,
    completedAt: new Date("2026-04-14"),
  },
  // Flynn — completed everything, top marks
  {
    id: "attempt-010",
    studentId: "student-006",
    courseId: "course-004",
    score: 3,
    maxScore: 3,
    completedAt: new Date("2026-03-02"),
  },
  {
    id: "attempt-011",
    studentId: "student-006",
    courseId: "course-005",
    score: 3,
    maxScore: 3,
    completedAt: new Date("2026-04-07"),
  },
];
