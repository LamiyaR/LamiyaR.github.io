// All projects — single source of truth.
// Order matches confirmed featured order:
// 1. Pancreatic Cancer Detection, 2. Spector, 3. MedConnect, 4. Novella, 5. XSLT, 6. Salary Prediction
// `featured: true` -> appears on home. All appear on /projects filter view.

export const PROJECTS = [
  {
    id: "pancreas",
    featured: true,
    tag: "HEALTHCARE AI",
    badge: "PUBLISHED",
    title: "AI-Assisted Pancreatic Cancer Detection",
    subtitle: "3D U-Net + Vision Transformer · IJARSCT '25",
    oneLiner:
      "A deep-learning pipeline that detects 1–1.5 cm pancreatic tumors on non-contrast CT scans — published, with 9-second inference.",
    metrics: [
      { value: "94%", label: "Dice (pancreas)" },
      { value: "91%", label: "Dice (tumor)" },
      { value: "~9 s", label: "Inference / scan" },
      { value: "99.4%", label: "Accuracy" },
    ],
    stack: ["TensorFlow", "Keras", "3D U-Net", "ViT", "Flask", "React", "MongoDB", "DICOM/NIfTI"],
    image: "/images/pancreas_ui.png",
    alt: "Pancreas CT segmentation overlay UI",
    repo: "https://github.com/LamiyaR/AI_Assisted_Pancreatic_Cancer_Using_Non_Contrast_CT_Scan",
    paper: "https://doi.org/10.48175/IJARSCT-28960",
    story:
      "A clinician asked the question that started it: could we surface T1b tumors without contrast? Non-contrast CT is cheaper, safer, far more available — but the tumors are 1–1.5 cm and easy to miss. Early models latched onto vessels because of local intensity gradients. I added vessel-aware augmentations, a ViT block for global context, mixed-precision tiling for memory, and a calibration loop with the radiologist on the labeling pipeline. Inference dropped under 10 seconds. The paper landed in IJARSCT in September 2025.",
    bullets: [
      "Designed 3D U-Net + Vision Transformer pipeline; 94% Dice (pancreas), 91% Dice (tumor), 99.4% accuracy.",
      "Real-time inference ~9 s/scan on 11 GB of data via Google Cloud A100 GPU.",
      "Secure full-stack platform: DICOM/NIfTI support, SSL/TLS, role-based clinician access, audit trails.",
      "First-author publication, IJARSCT Vol. 5, Issue 1, DOI: 10.48175/IJARSCT-28960.",
    ],
    categories: ["ML", "Computer Vision", "Healthcare", "Full-Stack"],
  },
  {
    id: "spector",
    featured: true,
    tag: "COMPUTER VISION",
    badge: "REAL-TIME",
    title: "Spector — Watchful AI",
    subtitle: "30 FPS surveillance with fairness-aware tuning",
    oneLiner:
      "A real-time surveillance system tracking 50+ people per frame at 30 FPS — with fairness-aware sampling that cut false positives 28%.",
    metrics: [
      { value: "30 FPS", label: "Throughput" },
      { value: "<100 ms", label: "Latency" },
      { value: "94%", label: "Detection accuracy" },
      { value: "−28%", label: "False positives" },
    ],
    stack: ["YOLOv8", "Haar Cascade", "OpenCV", "TensorFlow", "Keras", "Python"],
    image: "/images/spector.png",
    alt: "Real-time surveillance dashboard with tracked individuals",
    repo: "https://github.com/LamiyaR/Spector_Watchful_AI",
    story:
      "Built for a campus safety hackathon, but the bottleneck wasn't accuracy — it was trust. The first version over-flagged certain demographics, which made it useless in production. I redid the sampling with demographic balance, added threshold-calibration sessions with the user, and changed the UI to surface uncertainty instead of hide it. False positives dropped 28%. The lesson stuck: a CV system is only as deployed as it is trusted.",
    bullets: [
      "Custom YOLOv8 (1,200+ images) + Haar Cascade; 94% detection, 92% gender classification.",
      "30 FPS video, <100 ms latency, 50+ tracked individuals per frame on standard hardware.",
      "Fairness-aware sampling + calibrated thresholds cut false positives by 28%.",
      "Uncertainty-surfacing UI built with OpenCV and TensorFlow–Keras.",
    ],
    categories: ["ML", "Computer Vision", "Real-Time"],
  },
  {
    id: "medconnect",
    featured: true,
    tag: "FULL-STACK · NLP",
    badge: "LOCAL LLM",
    title: "MedConnect — Sentiment-Moderated Community",
    subtitle: "Real-time NLP moderation on a local Deepseek-r1 model",
    oneLiner:
      "A full-stack community platform with real-time sentiment analysis and content moderation powered by a local LLM — no API costs, no data leaves the box.",
    metrics: [
      { value: "3", label: "NLP signals (Deepseek + VADER + AFINN)" },
      { value: "0", label: "API spend (local inference)" },
      { value: "JWT", label: "Auth + RBAC" },
      { value: "Real-time", label: "Sentiment scoring" },
    ],
    stack: ["React", "TailwindCSS", "DaisyUI", "Node.js", "Express", "MongoDB", "Natural.js", "VADER", "AFINN", "Ollama", "Deepseek-r1", "TanStack Query", "Cloudinary"],
    image: "/images/medconnect.png",
    alt: "MedConnect community feed with moderation badges",
    repo: "https://github.com/LamiyaR",
    story:
      "I wanted a community feed that moderated itself the way a thoughtful human would — not by blocking words, but by reading rooms. I stacked three signals: AFINN for fast lexicon polarity, VADER for social-media nuance, and a local Deepseek-r1 model via Ollama for ambiguous edges. Posts get scored and tagged; the UI surfaces warnings instead of silent removals. Running the LLM locally meant zero API spend and full data sovereignty — which mattered, because the test users were a small group of friends.",
    bullets: [
      "Real-time sentiment analysis on posts and comments using three layered NLP signals.",
      "Local LLM inference (Ollama + Deepseek-r1) for ambiguous moderation — no third-party API.",
      "Full auth flow: JWT + bcrypt + cookie-parser + content moderation hooks.",
      "React + Tailwind + DaisyUI frontend; Node + Express + MongoDB backend with Cloudinary uploads.",
    ],
    categories: ["Full-Stack", "NLP", "LLM"],
  },
  {
    id: "novella",
    featured: false,
    tag: "FULL-STACK",
    badge: "RECOMMENDER",
    title: "Novella Nest — Book Marketplace",
    subtitle: "Recommender + real-time chat for readers and authors",
    oneLiner:
      "A book marketplace with TensorFlow embeddings learned from clickstream behavior and 24/7 Django-Channels community chat.",
    metrics: [
      { value: "24/7", label: "Live chat" },
      { value: "↑ Session depth", label: "Post-recs rollout" },
      { value: "Clickstream", label: "ML signals" },
    ],
    stack: ["Django", "Django Channels", "TensorFlow", "SQLite", "Bootstrap", "WebSockets"],
    image: "/images/novella.png",
    alt: "Book marketplace interface with chat sidebar",
    repo: "https://github.com/LamiyaR/Ecommerce_Book_Selling_Website_Novella_Nest",
    story:
      "Popularity recommendations felt stale; users circled the same 30 titles. I instrumented clickstream events, trained TF embeddings on user-book interactions, and let the recs evolve weekly. The unexpected outcome: bot-curated themed reading clubs emerged from the trending vectors, and session depth grew week-over-week. The lesson: the recommender is half the product; the social layer makes it stick.",
    bullets: [
      "Full-stack book marketplace: Django + SQLite + Bootstrap + REST APIs.",
      "TensorFlow recommendation engine trained on clickstream user-book interactions.",
      "24/7 community chat via Django Channels + WebSockets.",
      "Bot-curated weekly reading clubs emerged from trending recommendation vectors.",
    ],
    categories: ["Full-Stack", "ML"],
  },
  {
    id: "xslt",
    featured: false,
    tag: "DATA ENGINEERING",
    badge: "API + NLP",
    title: "Automated Product Schema Mapping & XSLT Generation",
    subtitle: ".NET API that auto-generates XSLT 1.0 for cross-system data",
    oneLiner:
      "A .NET API that ingests JSON/XML schemas and auto-generates XSLT 1.0 transformations for cross-system product-data mapping.",
    metrics: [
      { value: ">85%", label: "Target mapping accuracy" },
      { value: "XSD", label: "Validation" },
      { value: "V&V", label: "Structured reporting" },
    ],
    stack: [".NET", "C#", "XSLT 1.0", "XSD", "NLP", "Rule-based inference"],
    image: "/images/xslt.png",
    alt: "Schema mapping inference engine diagram",
    repo: "https://github.com/LamiyaR",
    story:
      "The kind of problem nobody writes blog posts about, which is exactly why it was satisfying. Product data lives in a hundred dialects of JSON and XML; mapping it by hand is the dev equivalent of folding fitted sheets. I built an inference engine that combines rule-based normalization (units, categories, naming conventions) with NLP for the messy fuzzy cases, validated outputs against XSD, and wrapped it in structured V&V reporting — making the test plan a first-class artifact, not an afterthought.",
    bullets: [
      ".NET API that ingests JSON/XML and auto-generates XSLT 1.0 for product-data mapping.",
      "Inference engine combining rule-based and NLP techniques for normalization, categorization, unit conversion.",
      "XSD validation + structured V&V reporting under SDLC-driven testing.",
      "Targeted >85% mapping accuracy on production-grade datasets.",
    ],
    categories: ["Data Engineering", "NLP", "Backend"],
  },
  {
    id: "salary",
    featured: false,
    tag: "MULTIMODAL ML",
    badge: "IN PROGRESS · SPRING '26",
    title: "Salary Prediction from Job Postings",
    subtitle: "Multimodal ML pipeline on 10,000+ postings",
    oneLiner:
      "A 5-person grad team building a multimodal ML pipeline on 10,000+ job postings — tabular features + text — to predict salary ranges and benchmark offers.",
    metrics: [
      { value: "10k+", label: "Job postings" },
      { value: "50+", label: "Derived features" },
      { value: "5-fold", label: "Cross-validation" },
      { value: "MAE / RMSE / R²", label: "Error metrics" },
    ],
    stack: ["Python", "scikit-learn", "Random Forest", "Gradient Boosting", "pandas", "TF-IDF"],
    image: "/images/salary.png",
    alt: "Salary prediction dashboard mockup",
    repo: "#",
    story:
      "The dataset has the usual joys: missing values, salary fields encoded as strings ('$80k–$120k'), titles like 'Ninja Engineer.' I built the cleaning pipeline + 50+ derived features, and we're benchmarking tree ensembles against transformer-encoded title embeddings on MAE, RMSE, and R². Expected ship: end of Spring '26.",
    bullets: [
      "5-member grad team building a multimodal ML pipeline on 10,000+ job postings.",
      "End-to-end: missing-value handling, 50+ derived features, train/validation splits, 5-fold CV.",
      "Comparing Random Forest, gradient boosting, and text-embedding approaches on MAE/RMSE/R².",
      "In progress through Spring 2026 — public repo on completion.",
    ],
    categories: ["ML", "NLP"],
  },
];

// All unique categories for the filter chips on the projects section
export const PROJECT_CATEGORIES = [
  "All",
  "ML",
  "Computer Vision",
  "NLP",
  "LLM",
  "Full-Stack",
  "Healthcare",
  "Real-Time",
  "Data Engineering",
  "Backend",
];
