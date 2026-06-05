// Education + coursework. GPA intentionally not surfaced (per decision).

export const SCHOOLS = [
  {
    id: "sacstate",
    school: "California State University, Sacramento",
    degree: "M.S. Computer Science — AI Specialization",
    standing: "Good Standing",
    dates: "Aug 2025 – May 2027",
    location: "Sacramento, CA",
    notes:
      "Graduate sequence in AI, algorithms, verification, and systems. Building the multimodal salary-prediction pipeline and the .NET schema-mapping API as in-progress grad projects.",
    coursework: [
      { term: "Fall '25", code: "CSC 200", name: "Professional Writing in CS" },
      { term: "Fall '25", code: "CSC 201", name: "Programming Language Principles" },
      { term: "Fall '25", code: "CSC 205", name: "Computer Systems Structure" },
      { term: "Fall '25", code: "CSC 209", name: "Research Methodology" },
      { term: "Spring '26", code: "CSC 206", name: "Algorithms and Paradigms" },
      { term: "Spring '26", code: "CSC 215", name: "Artificial Intelligence" },
      { term: "Spring '26", code: "CSC 234", name: "Software Verification & Validation" },
      { term: "Fall '26", code: "CSC 238", name: "Human-Computer Interface Design", planned: true },
      { term: "Fall '26", code: "CSC 244", name: "Database System Design", planned: true },
    ],
  },
  {
    id: "mumbai",
    school: "University of Mumbai",
    degree: "B.Tech. Information Technology — First Class, Minor in AI",
    standing: "First Class with Distinction",
    dates: "Aug 2021 – May 2025",
    location: "Mumbai, India",
    notes:
      "Three-year leadership arc at ACM MHSSCOE, two back-to-back internships, and a published research paper before graduation.",
    coursework: [
      { code: "", name: "Data Mining & Business Intelligence" },
      { code: "", name: "Artificial Intelligence & Data Science" },
      { code: "", name: "Database Management Systems" },
      { code: "", name: "Software Engineering" },
      { code: "", name: "Internet of Everything" },
      { code: "", name: "Big Data Analytics" },
      { code: "", name: "Blockchain" },
      { code: "", name: "Computer Networks" },
      { code: "", name: "Operating Systems" },
    ],
  },
];

// Map of which course produced which featured project — recruiters love this view.
export const COURSE_TO_PROJECT = [
  { course: "AI & Data Science", project: "Pancreatic Cancer Detection (3D U-Net + ViT)" },
  { course: "Big Data Analytics", project: "Real-time surveillance — Spector" },
  { course: "Software Engineering", project: "Novella Nest (full SDLC)" },
  { course: "Database Management Systems", project: "Schema design across all full-stack projects" },
  { course: "Research Methodology (CSC 209)", project: "IJARSCT publication, Sep '25" },
  { course: "Verification & Validation (CSC 234)", project: "XSLT mapping API V&V reporting" },
];
