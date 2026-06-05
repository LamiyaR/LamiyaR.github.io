// Categorized skill matrix. `evidence` = which project(s) prove the skill.
// star: true = strongest / most-used (gets a small ★ marker).

export const SKILL_GROUPS = [
  {
    name: "Languages",
    skills: [
      { name: "Python",         star: true,  evidence: ["pancreas", "spector", "salary"] },
      { name: "SQL",            star: true,  evidence: ["medconnect", "novella"] },
      { name: "JavaScript / TypeScript", evidence: ["medconnect", "novella"] },
      { name: "Java",           evidence: [] },
      { name: "C / C#",         evidence: ["xslt"] },
      { name: "HTML / CSS",     evidence: ["medconnect", "novella"] },
    ],
  },
  {
    name: "ML / Deep Learning",
    skills: [
      { name: "TensorFlow",      star: true, evidence: ["pancreas", "novella", "spector"] },
      { name: "Keras",           evidence: ["pancreas", "spector"] },
      { name: "PyTorch",         evidence: [] },
      { name: "OpenCV",          evidence: ["spector"] },
      { name: "YOLOv8 / Haar",   evidence: ["spector"] },
      { name: "Vision Transformers", evidence: ["pancreas"] },
      { name: "CNNs / RNNs",     evidence: ["pancreas", "spector"] },
      { name: "NLP — VADER, AFINN, Natural.js", evidence: ["medconnect"] },
      { name: "Local LLMs — Ollama, Deepseek-r1", star: true, evidence: ["medconnect"] },
    ],
  },
  {
    name: "Data & Cloud",
    skills: [
      { name: "Pandas / NumPy",  evidence: ["salary", "pancreas"] },
      { name: "Matplotlib / Seaborn", evidence: ["salary"] },
      { name: "Tableau / Power BI", evidence: [] },
      { name: "MySQL / MongoDB", evidence: ["medconnect", "novella"] },
      { name: "AWS — EC2, S3, Lambda, SageMaker", evidence: [] },
      { name: "GCP — Colab A100", evidence: ["pancreas"] },
      { name: "Git / CI/CD",      evidence: [] },
    ],
  },
  {
    name: "Web & Frameworks",
    skills: [
      { name: "React",            star: true, evidence: ["medconnect", "pancreas"] },
      { name: "Node.js / Express",            evidence: ["medconnect"] },
      { name: "Django / Channels",            evidence: ["novella"] },
      { name: "Flask",            evidence: ["pancreas"] },
      { name: "Angular",          evidence: [] },
      { name: "TailwindCSS / Bootstrap",      evidence: ["medconnect", "novella"] },
      { name: "REST APIs / WebSockets",       evidence: ["medconnect", "novella"] },
      { name: "JWT / RBAC / SSL/TLS",         evidence: ["medconnect", "pancreas"] },
    ],
  },
];

// "Currently learning" strip — edit this as you go. Live feel.
export const CURRENTLY_LEARNING = [
  "LangChain & RAG patterns",
  "PyTorch Lightning (for salary-pred)",
  "Rust (for fun)",
  "Refreshing OS / networking for screens",
  "Vector databases (pgvector, Pinecone)",
];

// "Building now" strip — what's actively in your editor this week.
export const BUILDING_NOW = [
  "Multimodal salary-prediction pipeline (Spring '26 grad project)",
  ".NET XSLT schema-mapping API",
  "This portfolio (v2)",
];
