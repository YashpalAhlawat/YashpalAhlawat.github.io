export type SocialLink = {
  label: string;
  href: string;
};

export type Experience = {
  company: string;
  location: string;
  title: string;
  start: string; // ISO-like or human string; shown as-is
  end: string; // "Present" or date string
  highlights: string[];
};

export type Award = {
  title: string;
  org: string;
  date: string;
  note?: string;
};

export const profile = {
  name: "Yashpal Ahlawat",
  role: "Lead Engineer",
  tagline:
    "I lead teams building agentic platforms and high-scale backend systems that ship measurable outcomes.",
  location: "India",
  email: "yashpalahlawat8@gmail.com",
  // Leaving phone out by default; add if you want it public.
  socials: [
    // Add your real links (e.g. https://www.linkedin.com/in/<handle>/)
    { label: "LinkedIn", href: "" },
    { label: "GitHub", href: "" },
  ] satisfies SocialLink[],
  resumeHref: "/Yashpal_Ahlawat_Resume.pdf",
  summary: [
    "Lead Engineer with a backend-first mindset across Python/FastAPI, distributed systems, data platforms, and applied AI.",
    "I’ve shipped AI search and agent-to-agent capabilities, built event-driven architectures, and improved performance and reliability at scale.",
    "Currently at New Relic, leading a 12-person team (ML Engineers, Backend Engineers, Data Scientists) building an agentic platform.",
  ],
  stats: [
    { k: "Team", v: "12 engineers" },
    { k: "Focus", v: "Agentic platform" },
    { k: "Backend", v: "Python / FastAPI" },
    { k: "Systems", v: "Event-driven, data pipelines" },
  ],
  experience: [
    {
      company: "New Relic",
      location: "India",
      title: "Lead Engineer (Agentic Platform)",
      // NOTE: You specified leaving Freshworks on Jul 18 and joining New Relic on Jul 21.
      // If the year differs, update these strings.
      start: "Jul 21, 2025",
      end: "Present",
      highlights: [
        "Leading a team of 12 engineers (ML, backend, data science) building an agentic platform.",
        "Driving architecture, execution, and operational rigor: roadmap, design reviews, and reliability at scale.",
      ],
    },
    {
      company: "Freshworks",
      location: "Hyderabad, India",
      title: "Lead Software Engineer",
      start: "Jun 2024",
      end: "Jul 18, 2025",
      highlights: [
        "Architected and optimized backend infrastructure for Freshservice, improving performance by ~30%.",
        "Led AI-powered search for MSP solutions, increasing feature adoption by ~20%.",
        "Built AI-powered agent-to-agent communication based on skills, reducing ticket close time from ~24h to ~6h.",
        "Established best practices for code reviews and technical documentation; mentored junior engineers.",
      ],
    },
    {
      company: "Blue Yonder",
      location: "Remote (Hyderabad)",
      title: "Senior Software Engineer",
      start: "Aug 2021",
      end: "May 2024",
      highlights: [
        "Built backend systems for retail replenishment (FastAPI/Flask/PostgreSQL) supporting Fortune 500 retailers; improved forecast accuracy by ~25%.",
        "Drove end-to-end delivery: design docs, JIRA story breakdown, and Scrum ceremonies for efficient execution.",
        "Created a multi-database validation app (PostgreSQL/MySQL/Oracle) reducing testing cycles by ~40%.",
        "Designed distributed inventory optimization architecture; improved observability with ELK and optimized Airflow DAGs.",
      ],
    },
    {
      company: "Axtria",
      location: "Gurugram, India",
      title: "R&D Associate",
      start: "Apr 2019",
      end: "Aug 2021",
      highlights: [
        "Built Python APIs (Flask/FastAPI) for processing and automation across Redshift/Athena/Lambda workflows.",
        "Modernized Talend ETL into Python services, cutting processing time by 30%+ and reducing infrastructure dependencies.",
        "Improved ETL efficiency by ~30% with AWS Glue, and reduced storage costs via S3 optimization and deployment automation.",
        "Developed and optimized classification models (NumPy/scikit-learn/PyTorch) and ran A/B testing in R.",
      ],
    },
    {
      company: "Tata Consultancy Services (TCS)",
      location: "Bengaluru, India",
      title: "Assistant System Engineer",
      start: "Oct 2017",
      end: "Apr 2019",
      highlights: [
        "Built pricing-event alerting with BI Publisher + PL/SQL scheduling; reduced pricing errors by ~80%.",
        "Developed mass upload framework and PL/SQL packages for supply-chain attributes; enabled async processing to improve UX.",
        "Implemented BI Publisher email triggering at runtime (POC to production).",
      ],
    },
    {
      company: "Tata Consultancy Services (TCS)",
      location: "Noida, India",
      title: "Engineer (Intern)",
      start: "Jan 2017",
      end: "Jun 2017",
      highlights: [
        "Automated testing workflows using Selenium + Java; reduced overall testing time by 30%+.",
        "Automated ticket-creation flows for support, reducing creation time by ~80%.",
      ],
    },
  ] satisfies Experience[],
  skills: {
    "Languages & Frameworks": [
      "Python (FastAPI, Flask)",
      "Java (Selenium)",
      "Ruby (Rails)",
      "PySpark",
    ],
    "Data & Platforms": [
      "PostgreSQL",
      "MySQL",
      "Oracle",
      "SQL / T-SQL",
      "Airflow",
      "ELK",
    ],
    "Cloud & Delivery": ["AWS", "Lambda", "CloudFormation", "CI/CD", "Scalability"],
    "AI & Data Science": [
      "Prompt engineering",
      "NumPy / Pandas",
      "scikit-learn",
      "PyTorch",
      "A/B testing",
    ],
    "Product & Leadership": [
      "Story grooming",
      "Agile / Scrum",
      "TDD / BDD",
      "Mentoring",
      "Execution ownership",
    ],
  } as Record<string, string[]>,
  awards: [
    {
      title: "Pillar Award (H2 2023)",
      org: "Blue Yonder",
      date: "Jan 2024",
      note: "Awarded to an extraordinary team for exceeding milestones with out-of-the-box thinking.",
    },
    { title: "SPOT Award", org: "Blue Yonder", date: "Jan 2022" },
    { title: "Kaizen Award", org: "Axtria", date: "Dec 2020" },
    { title: "Bravo Award", org: "Axtria", date: "Feb 2020" },
    {
      title: "Outstanding Contributor",
      org: "TCS & John Lewis LLP",
      date: "Feb 2019",
      note: "Recognized for contributions across Oracle Forms, BI Publisher, and PL/SQL for Retail ERP custom solutions.",
    },
    { title: "LIREL Award", org: "TCS", date: "Dec 2017" },
  ] satisfies Award[],
  education: [
    {
      school: "YMCA University of Science and Technology",
      location: "Faridabad, India",
      degree: "B.Tech. Information Technology",
      dates: "Jul 2013 - Jul 2017",
      note: "GPA: 8.48",
    },
  ],
} as const;
