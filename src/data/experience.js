// Internships + leadership arc.
// Leadership reframed as a 3-year progression, not a bullet list.

export const INTERNSHIPS = [
  {
    role: "ML Developer Intern",
    company: "AL Hatimi",
    location: "Dubai, UAE",
    mode: "Remote",
    dates: "Apr 2024 – Dec 2024",
    eyebrow: "MY FIRST PRODUCTION DEPLOY",
    summary:
      "Shipped a full-stack AI-driven financial analysis tool — React + Node + MongoDB on the surface, Python (Pandas + NLP) on the engine — that cut analyst throughput time by ~60%.",
    bullets: [
      "Built an AI-driven financial analysis platform with React, Node.js, MongoDB, and Python (Pandas, NLP); operational efficiency +60%.",
      "Integrated a ChatGPT-like 1–2 line briefing layer that cut manual reporting effort by ~70%.",
      "Designed REST APIs, sat with analysts to tune thresholds against human judgment; cross-functional rollout achieved 40% higher adoption.",
      "Authored technical documentation: system architecture, API specs, deployment runbook.",
    ],
    tags: ["React", "Node.js", "Python", "Pandas", "NLP", "MongoDB", "REST APIs"],
  },
  {
    role: "Data Analyst Intern",
    company: "Heuristic Academy",
    location: "Mumbai, India",
    mode: "On-site",
    dates: "Aug 2023 – Mar 2024",
    eyebrow: "MY FIRST TIME OWNING A PIPELINE",
    summary:
      "Built and maintained SQL pipelines + dashboards (Python, Power BI, Tableau) for client-facing reporting. The fun part was the strategy room — defining what should be measured before how.",
    bullets: [
      "Designed and maintained SQL queries and data pipelines feeding Python + Power BI + Tableau dashboards.",
      "Collaborated with end users to scope data requirements, document specifications, deliver analytical solutions.",
      "Applied advanced analytics and ML classification across complex datasets to reduce false alarms and surface high-impact variables.",
    ],
    tags: ["SQL", "Python", "Power BI", "Tableau", "ML classification"],
  },
];

// Leadership arc — three years at ACM, plus IEEE and Teaching Assistant roles.
export const LEADERSHIP = [
  {
    role: "Chapter Secretary",
    org: "ACM, MHSSCOE",
    dates: "2024–25",
    description:
      "Led the chapter through state-level hackathons (SIH internal rounds), member development, and event operations.",
  },
  {
    role: "Joint Secretary",
    org: "ACM, MHSSCOE  ·  Technical Member, IEEE",
    dates: "2023–24",
    description:
      "Ran seminars, coding challenges, and community programs. Built and maintained the IEEE chapter website and outreach pipeline.",
  },
  {
    role: "Joint Head",
    org: "ACM, MHSSCOE",
    dates: "2022–23",
    description:
      "Started here. Organized seminars, hackathons, and member onboarding.",
  },
  {
    role: "Teaching Assistant",
    org: "AWS & Oracle Academies",
    dates: "2023–25",
    description:
      "TA for Machine Learning, Java, and Cloud courses. Mentored juniors, ran training sessions, managed events.",
  },
];

// Timeline events — used by the animated timeline section. Newest first.
export const TIMELINE = [
  { date: "2026 →", title: "M.S. CS at Sac State · Year 2", subtitle: "AI, Algorithms, Verification. Building salary-prediction ML + XSLT mapping API.", kind: "education" },
  { date: "Sep 2025", title: "Paper published in IJARSCT", subtitle: "AI-Assisted Early Detection of Pancreatic Cancer Using Non-Contrast CT Scan. First author.", kind: "publication" },
  { date: "Aug 2025", title: "Moved to Sacramento", subtitle: "Started M.S. in Computer Science (AI Specialization) at CSU Sacramento.", kind: "milestone" },
  { date: "May 2025", title: "Graduated University of Mumbai", subtitle: "B.Tech Information Technology, First Class, Minor in AI.", kind: "education" },
  { date: "2024 – 25", title: "ACM Chapter Secretary", subtitle: "Led MHSSCOE chapter through state-level hackathons and member development.", kind: "leadership" },
  { date: "Apr – Dec 2024", title: "ML Developer Intern at AL Hatimi", subtitle: "Built financial-analysis AI; +60% throughput, +40% adoption.", kind: "work" },
  { date: "Aug 2023 – Mar 2024", title: "Data Analyst Intern at Heuristic Academy", subtitle: "SQL pipelines and Power BI / Tableau dashboards.", kind: "work" },
  { date: "2022 – 23", title: "ACM Joint Head", subtitle: "First leadership role. Seminars, hackathons, onboarding.", kind: "leadership" },
  { date: "Aug 2021", title: "Started B.Tech at University of Mumbai", subtitle: "Information Technology, with a Minor in Artificial Intelligence.", kind: "education" },
];
