import type { GeneratedProject } from "./generate-prompt";

const SCIENCE: GeneratedProject = {
  title: "Ecosystems and Environmental Change",
  description:
    "Students explore the interconnected nature of ecosystems and investigate how human activity impacts the environment. This project develops scientific inquiry skills aligned with the Australian Curriculum.",
  courses: [
    {
      title: "Introduction to Ecosystems",
      durationMinutes: 60,
      learningObjectives: [
        "Identify the key components of a local ecosystem",
        "Explain the role of producers, consumers, and decomposers",
        "Analyse how energy flows through a food web",
      ],
      lessons: [
        {
          title: "What Is an Ecosystem?",
          content:
            "An ecosystem is a community of living organisms interacting with their physical environment. These interactions involve the flow of energy and the cycling of nutrients through food webs and decomposition processes.",
        },
        {
          title: "Food Webs and Energy Flow",
          content:
            "Energy enters most ecosystems through photosynthesis and flows from producers to consumers. At each trophic level approximately 90% of energy is lost as heat, limiting the length of food chains.",
        },
      ],
      quiz: {
        title: "Ecosystem Fundamentals",
        questions: [
          {
            prompt:
              "Which organism is a primary producer in most terrestrial ecosystems?",
            options: ["Rabbit", "Grass", "Fox", "Earthworm"],
            correctIndex: 1,
          },
          {
            prompt:
              "What percentage of energy is typically transferred between trophic levels?",
            options: ["50%", "25%", "10%", "75%"],
            correctIndex: 2,
          },
          {
            prompt: "What role do decomposers play in an ecosystem?",
            options: [
              "Photosynthesis",
              "Predation",
              "Breaking down dead organic matter",
              "Seed dispersal",
            ],
            correctIndex: 2,
          },
        ],
      },
    },
    {
      title: "Human Impact and Sustainability",
      durationMinutes: 75,
      learningObjectives: [
        "Evaluate the impact of human activity on local ecosystems",
        "Analyse the causes and consequences of habitat loss",
        "Apply sustainability principles to propose conservation strategies",
      ],
      lessons: [
        {
          title: "Threats to Ecosystems",
          content:
            "Human activities such as deforestation, pollution, and urban expansion are the leading causes of biodiversity loss worldwide. In Australia, habitat clearing has placed hundreds of native species on the threatened list.",
        },
        {
          title: "Sustainable Practices",
          content:
            "Sustainability involves meeting current needs without compromising future generations. Strategies include reforestation, reducing waste, and protecting biodiversity corridors.",
        },
      ],
      quiz: {
        title: "Human Impact Quiz",
        questions: [
          {
            prompt: "What is the primary cause of biodiversity loss in Australia?",
            options: [
              "Climate change",
              "Habitat clearing",
              "Invasive species",
              "Overhunting",
            ],
            correctIndex: 1,
          },
          {
            prompt: "Which best describes a biodiversity corridor?",
            options: [
              "A road through a national park",
              "A strip of habitat connecting isolated ecosystems",
              "A type of invasive plant",
              "A government-funded zoo",
            ],
            correctIndex: 1,
          },
          {
            prompt: "Which action best demonstrates sustainability?",
            options: [
              "Clearing land for farming",
              "Replanting native trees after logging",
              "Increasing plastic packaging",
              "Draining wetlands for housing",
            ],
            correctIndex: 1,
          },
        ],
      },
    },
  ],
};

const HISTORY: GeneratedProject = {
  title: "Australian Democracy and Civic Participation",
  description:
    "Students investigate the foundations of Australian democracy, the role of government, and how citizens participate in civic life. This project builds understanding of rights, responsibilities, and democratic values.",
  courses: [
    {
      title: "Foundations of Australian Democracy",
      durationMinutes: 60,
      learningObjectives: [
        "Identify the key principles underpinning Australian democracy",
        "Explain the structure of Australia's federal system of government",
        "Analyse the importance of the Australian Constitution",
      ],
      lessons: [
        {
          title: "How Australian Democracy Works",
          content:
            "Australia is a constitutional monarchy and federal parliamentary democracy. Power is shared between the federal government and six state governments, with responsibilities divided according to the Constitution.",
        },
        {
          title: "The Australian Constitution",
          content:
            "The Constitution, enacted in 1901, is the foundational legal document that establishes the rules for governing Australia. It can only be changed through a referendum requiring a national majority and a majority in at least four states.",
        },
      ],
      quiz: {
        title: "Democracy Foundations Quiz",
        questions: [
          {
            prompt: "In what year did Australia federate?",
            options: ["1788", "1850", "1901", "1942"],
            correctIndex: 2,
          },
          {
            prompt: "How can the Australian Constitution be changed?",
            options: [
              "By a vote in Parliament only",
              "By the Prime Minister's decision",
              "Through a referendum",
              "By the High Court",
            ],
            correctIndex: 2,
          },
          {
            prompt: "Which level of government is responsible for defence?",
            options: ["Local", "State", "Federal", "Territory"],
            correctIndex: 2,
          },
        ],
      },
    },
    {
      title: "Civic Rights and Responsibilities",
      durationMinutes: 55,
      learningObjectives: [
        "Identify the rights and responsibilities of Australian citizens",
        "Evaluate ways citizens can participate in democracy",
        "Apply understanding of civic responsibility to real-world scenarios",
      ],
      lessons: [
        {
          title: "Rights of Australian Citizens",
          content:
            "Australians have rights protected by common law, the Constitution, and legislation including the right to vote, freedom of religion, and protection from discrimination. The Human Rights Commission monitors and enforces these protections.",
        },
        {
          title: "Getting Involved in Democracy",
          content:
            "Citizens can participate in democracy through voting, contacting elected representatives, joining community groups, attending public meetings, and engaging with local government. Compulsory voting is a distinctive feature of Australian democracy.",
        },
      ],
      quiz: {
        title: "Civic Participation Quiz",
        questions: [
          {
            prompt:
              "At what age are Australians required to enrol to vote?",
            options: ["16", "17", "18", "21"],
            correctIndex: 2,
          },
          {
            prompt:
              "Which of these is NOT a way to participate in Australian democracy?",
            options: [
              "Voting in elections",
              "Contacting your MP",
              "Ignoring government decisions",
              "Joining a community group",
            ],
            correctIndex: 2,
          },
          {
            prompt: "What makes Australian voting unique compared to many democracies?",
            options: [
              "Online voting only",
              "Voting is compulsory",
              "Only land owners can vote",
              "Elections are held monthly",
            ],
            correctIndex: 1,
          },
        ],
      },
    },
  ],
};

const MATHEMATICS: GeneratedProject = {
  title: "Data, Statistics, and Financial Literacy",
  description:
    "Students develop mathematical reasoning by collecting and interpreting data, understanding statistics, and applying financial literacy skills in real-world contexts aligned with the Australian Curriculum.",
  courses: [
    {
      title: "Understanding Data and Statistics",
      durationMinutes: 65,
      learningObjectives: [
        "Identify different types of data and appropriate display methods",
        "Explain measures of central tendency including mean, median, and mode",
        "Analyse and interpret graphs to draw conclusions",
      ],
      lessons: [
        {
          title: "Collecting and Displaying Data",
          content:
            "Data can be categorical or numerical, discrete or continuous. Choosing the right display — bar graph, histogram, pie chart, or scatter plot — depends on the type of data and the question being investigated.",
        },
        {
          title: "Mean, Median, and Mode",
          content:
            "Measures of central tendency summarise a dataset with a single representative value. The mean is the arithmetic average, the median is the middle value, and the mode is the most frequently occurring value.",
        },
      ],
      quiz: {
        title: "Data and Statistics Quiz",
        questions: [
          {
            prompt: "Which measure of central tendency is most affected by outliers?",
            options: ["Mode", "Median", "Mean", "Range"],
            correctIndex: 2,
          },
          {
            prompt:
              "A dataset is: 3, 5, 5, 7, 10. What is the median?",
            options: ["5", "6", "7", "3"],
            correctIndex: 0,
          },
          {
            prompt: "Which graph is best suited for showing how parts make up a whole?",
            options: ["Line graph", "Scatter plot", "Pie chart", "Histogram"],
            correctIndex: 2,
          },
        ],
      },
    },
    {
      title: "Financial Literacy",
      durationMinutes: 60,
      learningObjectives: [
        "Identify key concepts in personal budgeting and savings",
        "Explain how interest works in savings accounts and loans",
        "Apply percentage calculations to real-world financial scenarios",
      ],
      lessons: [
        {
          title: "Budgeting and Saving",
          content:
            "A budget is a plan that allocates income to expenses, savings, and wants. Creating and sticking to a budget is a foundational skill for financial wellbeing and is linked to mathematical concepts of ratio and proportion.",
        },
        {
          title: "Understanding Interest",
          content:
            "Simple interest is calculated as a percentage of the principal over time. Compound interest earns interest on both the principal and accumulated interest, making it a powerful tool for long-term saving.",
        },
      ],
      quiz: {
        title: "Financial Literacy Quiz",
        questions: [
          {
            prompt:
              "Simple interest on $500 at 4% per year for 3 years is:",
            options: ["$20", "$60", "$80", "$120"],
            correctIndex: 1,
          },
          {
            prompt: "Which best describes compound interest?",
            options: [
              "Interest on the original amount only",
              "A fixed fee charged annually",
              "Interest earned on both principal and accumulated interest",
              "A government tax on savings",
            ],
            correctIndex: 2,
          },
          {
            prompt:
              "If you earn $800/week and spend $640, what percentage do you save?",
            options: ["10%", "20%", "25%", "30%"],
            correctIndex: 1,
          },
        ],
      },
    },
  ],
};

const PRESETS: Array<{ keywords: string[]; project: GeneratedProject }> = [
  {
    keywords: [
      "science",
      "ecosystem",
      "environment",
      "biology",
      "nature",
      "climate",
      "sustainability",
      "energy",
    ],
    project: SCIENCE,
  },
  {
    keywords: [
      "history",
      "democracy",
      "civics",
      "government",
      "society",
      "politics",
      "australia",
      "rights",
      "citizenship",
    ],
    project: HISTORY,
  },
  {
    keywords: [
      "maths",
      "mathematics",
      "math",
      "statistics",
      "data",
      "finance",
      "financial",
      "numbers",
      "algebra",
    ],
    project: MATHEMATICS,
  },
];

export function getMockProject(theme: string): GeneratedProject {
  const lower = theme.toLowerCase();
  for (const { keywords, project } of PRESETS) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return project;
    }
  }
  return SCIENCE;
}
