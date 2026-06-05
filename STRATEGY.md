# Lamiya Rampurawala — Portfolio Redesign Strategy v1

> Living strategy document. Review, mark up, and we'll iterate before I touch code.
> Stack stays React + Vite + Tailwind + Framer Motion (already good). We're rebuilding the *content, structure, and feature set* on top of it.

---

## 0. North Star

**Positioning statement** (the one line a recruiter should walk away repeating):

> *Lamiya is a Mumbai-to-Sacramento CS graduate student who ships production-grade ML systems — a published pancreatic-tumor-detection pipeline, a real-time surveillance system, a sentiment-moderated community platform — with the polish and personality of someone who treats software like couture.*

Three audiences, three jobs the site must do for each:

| Audience | First 10 seconds must convey | Proof they need |
|---|---|---|
| **SWE / ML recruiter (FAANG, mid-size, startup)** | Technical depth, shipped systems, quantified impact | Projects with metrics, GitHub activity, publication, certifications |
| **Hiring manager / EM** | Can she lead, collaborate, communicate? | Leadership roles (ACM chapter sec., teaching assistant), cross-functional internship outcomes |
| **Founder / research advisor** | Curiosity, range, originality | Personality, narrative arc, breadth of stack, the publication |

Every section below earns its place by serving at least one of those jobs.

---

## 1. Brand Strategy & Voice

### 1.1 The dual-register rule (locked from your tone decision)

**Body copy** = Stripe / Linear / Vercel: precise, confident, quantified, no filler.
**Personality layer** = Gossip Girl × Silicon Valley: the quote ticker, hover states, the crown Easter egg, the loading screen, button microcopy, the 404 page, the contact-form confirmation.

The split lets recruiters at conservative shops (FAANG, finance, healthtech) read straight past the spice and see substance, while the people who *do* notice it remember you forever.

### 1.2 Voice rules

**Body copy DOs**
- Lead with the verb and the number: "Cut inference time from 24 s to 9 s." not "I was able to reduce..."
- Name the stack inline, not as a list dump.
- Show tradeoffs you faced — recruiters can smell rehearsed bullets.
- Past tense for shipped work, present for in-flight.

**Body copy DON'Ts**
- No "passionate," "team player," "self-starter," "I am a..."
- No marketing-speak adjectives (innovative, cutting-edge, robust, seamless).
- No emojis in body. Emojis live in Easter eggs only.

**Personality layer DOs (the spice)**
- Quote ticker: keep ~60% of the existing punchy quotes, sharpen the rest.
- One Gossip-Girl-inflected line per major section header as a *kicker* (small caps, above the H2).
- The crown is the Easter egg gateway.
- 404 / form-confirmation / loading screen all get Gossip Girl moments.

**Personality layer DON'Ts**
- Don't reference the show by name on the site. The vibe is the reference; spelling it out kills it.
- Don't put spice in a project metric line.

### 1.3 Visual identity (keep what works, sharpen what doesn't)

Keep:
- Navy `#0b1a3a` primary + off-white `#f7f7f2` paper.
- Serif display + sans body (newspaper / editorial feel).
- Tilt cards (subtle, real, on-brand).

Sharpen:
- **Add a second accent.** Current gold `#d3b25a` reads dated. I'd swap to either:
  - **Burgundy** `#7a1f2b` (richer editorial feel, pairs with navy beautifully) — *recommended*, or
  - **Ivory cream** `#ede7d3` + a deep blush `#b9526a` for a more Upper East Side palette.
- **Refine typography.** Pair a stronger serif (Fraunces or PP Editorial New) with Inter for body. Current sans-serif is generic.
- **Loosen the grid.** Editorial layouts breathe. Increase section padding, vary column widths, occasionally let an image bleed past the gutter.

### 1.4 Tagline candidates (pick one for the hero subhead)

1. *"Discipline in the code. Drama in the outcome."* — your current vibe, sharpened.
2. *"Shipping ML with the discretion of a confidante and the cadence of a release engineer."*
3. *"Mumbai-trained. Sacramento-built. Production-ready."*
4. *"I build models that ship. Stories optional, results compulsory."*
5. *"From Mumbai to Sacramento — engineering with intent."*

My pick: **#1 for hero, #3 as a secondary line under the headshot.**

---

## 2. Narrative Arc — Mumbai → Sacramento → Future

The site should read like a three-act story, not a resume dump.

**Act I — Mumbai (where I learned to build)**
University of Mumbai BTech IT with an **AI minor**, first-class. Two internships back-to-back (Heuristic in Mumbai, AL Hatimi in Dubai). Led ACM chapter from Joint Head → Joint Secretary → Chapter Secretary across three years. Won/placed in hackathons. Published research as an undergrad — uncommon.

**Act II — Sacramento (where I leveled up)**
M.S. in CS, AI specialization at CSU Sacramento. Graduate coursework in Algorithms, AI, Verification, Programming Languages. Currently building multimodal ML (salary prediction) and infrastructure-grade tooling (.NET schema-mapping API). Continued shipping side projects (MedConnect, ROSP). First-author publication landed during this transition.

**Act III — What's next (the call to action)**
Open to SWE / ML internships and full-time. The work that excites me: ML systems that meet real users (healthcare, safety, communication). The teams I want: small enough to ship weekly, serious enough to care about latency and correctness.

This arc lives in three places on the site:
1. **Hero** (one-line condensed version)
2. **About** (full 3-paragraph version)
3. **Interactive timeline + map** (visual version)

---

## 3. Information Architecture

```
/                            Home (hero, cover story, featured project carousel)
/about                       Full narrative (Mumbai → Sacramento → Future), fun facts, headshot
/projects                    All 6 projects, filter by tech stack
/projects/[slug]             Deep-dive per project
/experience                  Internships + leadership timeline
/skills                      Categorized matrix + interactive stack viz
/coursework                  BTech + Sac State, course → project mapping
/achievements                Publications, certifications, scholarships, hackathons
/github                      Live GitHub dashboard
/resume                      Interactive timeline + downloadable PDF
/contact                     Form + socials
/recruiter                   "30-second tour" — one-page condensed version
/404                         Gossip Girl Easter egg page
```

**Navigation:** Single sticky top nav. On mobile, hamburger → full-screen sheet. The `/recruiter` route is reachable via a discrete "30-sec tour" pill in the hero, and via `Cmd+K` → "Recruiter mode."

**Scroll vs. routed pages?** I recommend **hybrid**: home is a long-scroll editorial layout (hero → cover story → featured projects → experience preview → skills preview → CTA), and the dedicated pages are for depth. Best of both: scannable on first visit, deep on the second.

---

## 4. Section-by-Section Copy

> Every line below is ready to ship. Mark `[REWRITE]` next to anything you want changed.

### 4.1 Hero (`/`)

**Eyebrow (small caps):** `AI · ML SYSTEMS · EDITORIAL ENGINEERING`

**Headline (display serif, 4 lines, staggered reveal):**
> Ambition,
> compiled.
> Shipped from
> Mumbai to Sacramento.

**Subhead:**
> Discipline in the code. Drama in the outcome. I build ML systems that meet real users — pancreatic-tumor detection (published, IJARSCT '25), real-time surveillance at 30 FPS, sentiment-moderated community at scale.

**CTAs:**
- Primary: `See the work →` (anchors to featured projects)
- Secondary: `30-second tour` (links to `/recruiter`)
- Tertiary text link: `Download résumé (PDF)`

**Hero side card (replaces current "Cover Story"):**
> **Currently**
> M.S. CS (AI) at CSU Sacramento · Open to SWE / ML internships Summer '26 · Building a multimodal salary-prediction pipeline on 10k+ postings · Last shipped: a sentiment-aware community platform on local LLM (Ollama + Deepseek).

### 4.2 About (`/about`)

**Headline:** `The Long Version`
**Eyebrow:** `A FEW THINGS WORTH KNOWING`

**Body (three acts, with image breaks):**

> **Mumbai — where I learned to build.**
> I grew up in Mumbai and stayed for my B.Tech in Information Technology at the University of Mumbai, where I picked up a minor in Artificial Intelligence almost as a dare to myself. By second year I was the Joint Head of ACM at MHSSCOE; by fourth I'd led it as Chapter Secretary through state-level hackathons and back-to-back internships. The work I'm proudest of from those years isn't on a transcript — it's the surveillance system that ran at 30 FPS on a teaching-lab laptop, and the paper on pancreatic-tumor detection that made it into IJARSCT.

> **Sacramento — where I leveled up.**
> I moved to CSU Sacramento for my M.S. in Computer Science with an AI specialization in Fall 2025. The graduate sequence here — Algorithms and Paradigms, Programming Language Principles, Verification and Validation, AI — has been the rigor I wanted. I'm currently on a five-person team building a multimodal ML pipeline that predicts salary ranges from 10,000+ job postings, and a .NET-based schema-mapping API that auto-generates XSLT 1.0 for cross-system product data. Side projects pick up the slack: MedConnect (community + local LLM sentiment moderation), the notes app I shipped in a weekend because I was bored.

> **What's next.**
> Open to SWE and ML roles — internship for Summer 2026, full-time for 2027. I'm drawn to teams that ship weekly, care about latency, and believe a good UI is a moral position. Healthcare, safety, developer tooling, communication infra — all categories that excite me.

**Side panel — "Fun facts":**
- Trilingual (English, Hindi, Gujarati).
- Will defend the Oxford comma.
- Built her current portfolio's quote ticker because she wanted the site to feel like a magazine, not a CV.
- Earliest love language: the `git diff`.
- Will accept a coffee meeting in any city she can reach in under 24 hours.

### 4.3 Featured Projects (`/` and `/projects`)

Six projects total, three featured on home, all six on `/projects` with filters.

#### Project 1 — `Pancreatic Cancer Detection (3D U-Net + ViT)` ⭐ FEATURED · PUBLISHED

**Eyebrow:** `HEALTHCARE AI · PUBLISHED RESEARCH`

**One-liner:** A 3D U-Net + Vision Transformer pipeline that detects 1–1.5 cm pancreatic tumors on *non-contrast* CT scans — published in IJARSCT, Vol. 5, Issue 1.

**Metrics:** Dice 94% (pancreas) · Dice 91% (tumor) · 99.4% accuracy · ~9 s/scan on 11 GB · A100 GPU

**Tech:** TensorFlow · Keras · 3D U-Net · Vision Transformer · Flask · React · MongoDB · DICOM/NIfTI · SSL/TLS · RBAC

**Story (the part that doesn't fit in a resume):**
> A clinician asked: *can we surface T1b tumors without contrast?* Non-contrast CT is cheaper, safer, and far more available — but the tumors are 1–1.5 cm and easy to miss. Early models latched onto vessels because of the local intensity gradients. I added vessel-aware augmentations, a ViT block for global context, mixed-precision tiling for memory, and a calibration loop with the radiologist on the labeling pipeline. Inference dropped under 10 s. The paper landed in IJARSCT in September 2025.

**Links:** GitHub · Paper (DOI 10.48175/IJARSCT-28960) · Demo video · Architecture deep-dive

#### Project 2 — `Spector — Watchful AI` ⭐ FEATURED

**Eyebrow:** `COMPUTER VISION · REAL-TIME SYSTEMS`

**One-liner:** A real-time surveillance system that tracks 50+ people per frame at 30 FPS on commodity hardware, with fairness-aware sampling that cut false positives 28%.

**Metrics:** 94% detection · 92% gender classification · <100 ms latency · 30 FPS · 50+ tracked/frame

**Tech:** YOLOv8 (custom-trained on 1,200+ images) · Haar Cascade · OpenCV · TensorFlow · Keras

**Story:**
> Built for a campus safety hackathon, but the bottleneck wasn't accuracy — it was trust. The first version over-flagged certain demographics, which made it useless in production. I redid the sampling with demographic balance, added threshold-calibration sessions with the user, and changed the UI to surface uncertainty instead of hide it. False positives dropped 28%. The lesson stuck: a CV system is only as deployed as it is trusted.

**Links:** GitHub · Demo video · Fairness writeup

#### Project 3 — `MedConnect — Sentiment-Moderated Community Platform` ⭐ FEATURED · NEW

> ⚠️ **Naming decision needed.** Folder is "MedConnect," README says "Community Page with Sentiment Analysis," `package.json` says "twitter-clone." I'd rename for the portfolio. Candidates: **"Sentinel"** (lean editorial), **"Atrium"** (community-room metaphor), or keep **"MedConnect"** if the project is paired with a healthcare/medical community use case. *Tell me which.*

**Eyebrow:** `FULL-STACK · NLP · LOCAL LLM`

**One-liner:** A full-stack community platform with real-time sentiment analysis and content moderation powered by a *local* LLM (Ollama + Deepseek-r1) — no API costs, no data leaves the box.

**Tech:** React · TailwindCSS · DaisyUI · Node.js · Express · MongoDB · Natural.js · VADER · AFINN · Ollama · Deepseek-r1 · JWT auth · Cloudinary image pipeline · TanStack Query

**Story:**
> I wanted a community feed that moderated itself the way a thoughtful human would — not by blocking words, but by reading rooms. So I stacked three signals: AFINN for fast lexicon polarity, VADER for social-media-aware nuance, and a local Deepseek-r1 model via Ollama for ambiguous edge cases. Posts get scored and tagged; the UI surfaces warnings instead of silent removals. Running the LLM locally meant zero API spend and full data sovereignty — which mattered, because the test users were a small WhatsApp group of friends.

**Links:** GitHub · Architecture diagram · NLP comparison notes

#### Project 4 — `Novella Nest — Book Marketplace + Recs`

**Eyebrow:** `FULL-STACK · RECOMMENDER · REAL-TIME CHAT`

**One-liner:** A book marketplace with TensorFlow embeddings learned from clickstream behavior and 24/7 Django-Channels community chat.

**Tech:** Django · Django Channels · TensorFlow · SQLite · Bootstrap · WebSockets · social-media APIs

**Story:**
> Popularity recs felt stale; users circled the same 30 titles. I instrumented clickstream events, trained embeddings on user-book interactions, and let the recs evolve weekly. The unexpected outcome: bot-curated themed reading clubs emerged from the trending vectors, and session depth grew week-over-week. The lesson: the recommender is half the product; the social layer makes it stick.

**Links:** GitHub · Recommendation writeup

#### Project 5 — `Automated Product Schema Mapping & XSLT Generation` 🆕

**Eyebrow:** `DATA ENGINEERING · NLP · .NET API`

**One-liner:** A .NET API that ingests JSON/XML schemas and auto-generates XSLT 1.0 transformations for cross-system product-data mapping — target ≥85% mapping accuracy on production data.

**Tech:** .NET · C# · XSLT 1.0 · XSD validation · NLP normalization · rule-based inference engine

**Story:**
> The kind of problem nobody writes blog posts about, which is exactly why it was satisfying. Product data lives in a hundred dialects of JSON and XML; mapping it by hand is the dev equivalent of folding fitted sheets. I built an inference engine that combines rule-based normalization (units, categories, naming conventions) with NLP for the messy fuzzy cases, validated outputs against XSD, and wrapped it in structured V&V reporting so the test plan was a first-class artifact, not an afterthought.

**Links:** Architecture writeup · Test plan

#### Project 6 — `Salary Prediction from Job Postings (ML + NLP)` 🆕 IN PROGRESS

**Eyebrow:** `MULTIMODAL ML · IN PROGRESS · SPRING '26`

**One-liner:** A 5-person grad team building a multimodal ML pipeline on 10,000+ job postings — tabular features + text from titles and descriptions — to predict salary ranges and benchmark offers.

**Tech:** Python · scikit-learn · Random Forest · Gradient Boosting · pandas · TF-IDF / embeddings · 5-fold CV

**Story (in-progress, so written in present tense):**
> The dataset has the usual joys: missing values, salary fields encoded as strings ("$80k–$120k"), titles like "Ninja Engineer." I built the cleaning + 50+ derived features and now we're benchmarking tree ensembles against transformer-encoded title embeddings on MAE, RMSE, and R². Expected ship: end of Spring '26.

**Links:** GitHub (private until graded) · Project plan

#### Project 7 — `ROSPNotesApp` (Course Projects subsection — not headlined)

> Brief mention with a screenshot under "Course Projects." Not strong enough to feature alongside the published / production-grade work.

**Eyebrow:** `MERN · LEARNING PROJECT`

**One-liner:** Full-stack notes app — React + Bootstrap UI, Express + MongoDB API, JWT auth, toast notifications. Built to internalize MERN end-to-end in a weekend.

### 4.4 Experience (`/experience`)

#### ML Developer Intern — AL Hatimi, Dubai (Apr 2024 – Dec 2024)

**Eyebrow:** `MY FIRST PRODUCTION DEPLOY`

> Shipped a full-stack AI-driven financial-analysis tool — React + Node + MongoDB on the surface, Python (Pandas + NLP) on the engine — that cut analyst throughput time by ~60%.
>
> The win that mattered most wasn't the model: it was the one-to-two-line summary feature. We replaced 30-minute manual triage runs with instant briefings, cut manual reporting effort ~70%, and got 40% higher cross-functional adoption because I sat with analysts and tuned thresholds against their judgment instead of a benchmark.
>
> Wrote the technical docs (architecture, API specs, deployment runbook) because the team that came after me deserved better than my Slack DMs.

**Tags:** React · Node.js · Python · Pandas · NLP · MongoDB · REST APIs

#### Data Analyst Intern — Heuristic Academy, Mumbai (Aug 2023 – Mar 2024)

**Eyebrow:** `MY FIRST TIME OWNING A PIPELINE`

> Built and maintained SQL pipelines + dashboards (Python, Power BI, Tableau) for client-facing reporting. The fun part was the strategy room — defining what *should* be measured before how — and the ML side, where we used classification models to reduce false alarms and surface the variables that actually moved client KPIs.

**Tags:** SQL · Python · Power BI · Tableau · ML classification

### 4.5 Leadership & Service (subsection of `/experience`)

> Reframe the extracurriculars from a bullet list to a leadership arc.

**Chapter Secretary — ACM, MHSSCOE (2024–25)**
Led the chapter through state-level hackathons (SIH internal rounds), member development, and event ops.

**Joint Secretary — ACM (2023–24) · Technical Member — IEEE (2023–24)**
Ran seminars, coding challenges, and community programs. Built and maintained the IEEE chapter website and outreach pipeline.

**Joint Head — ACM (2022–23)**
Started here. Organized seminars, hackathons, member onboarding.

**Teaching Assistant — AWS & Oracle Academies (2023–25)**
TA for the Machine Learning, Java, and Cloud courses. Mentored junior students, ran training sessions, managed events.

> **The throughline:** three years, four titles, one chapter built into something. This is the leadership story recruiters miss when extracurriculars are just bullets.

### 4.6 Education & Coursework (`/coursework`)

#### California State University, Sacramento — M.S. Computer Science (AI Specialization)
*Aug 2025 – May 2027 · Sacramento, CA · Good Standing*

> Graduate coursework so far:

| Term | Course | Topic |
|---|---|---|
| Fall '25 | CSC 200 — Professional Writing in CS | Tech comm, system architecture writing |
| Fall '25 | CSC 201 — Programming Language Principles | Type systems, evaluation, paradigms |
| Fall '25 | CSC 205 — Computer Systems Structure | OS, memory, processes |
| Fall '25 | CSC 209 — Research Methodology | Lit review, experimental design |
| Spring '26 | CSC 206 — Algorithms and Paradigms | Advanced algorithms, complexity |
| Spring '26 | CSC 215 — Artificial Intelligence | Search, knowledge rep, ML |
| Spring '26 | CSC 234 — Software Verification & Validation | Testing, V&V, quality |
| Fall '26 | CSC 238 — Human-Computer Interface Design | (planned) |
| Fall '26 | CSC 244 — Database System Design | (planned) |

> ⚠️ **GPA decision.** Current cumulative grad GPA is 3.333. I recommend we *don't* surface the GPA number directly — instead, show "Good Standing" with the coursework table and let the projects do the talking. Recruiters who care will ask; the ones who screen on number alone will pass either way. *Tell me if you'd rather list it.*

#### University of Mumbai — B.Tech. Information Technology, First Class, Minor: AI
*Aug 2021 – May 2025 · Mumbai, India*

> Coursework:
> Data Mining & Business Intelligence · Artificial Intelligence & Data Science · Database Management Systems · Software Engineering · Internet of Everything · Big Data Analytics · Blockchain · Computer Networks · Operating Systems

**Course-to-project map** (this is the part recruiters love):

| Course | Project / Outcome |
|---|---|
| AI & Data Science | Pancreatic Cancer Detection (3D U-Net + ViT) |
| Big Data Analytics | Real-time surveillance pipeline (Spector) |
| Software Engineering | Novella Nest (full SDLC, requirements → deploy) |
| Database Management | Schema design for both above + ROSPNotes |
| Blockchain | Course project (mention if you want) |
| IoT | Course project (mention if you want) |

### 4.7 Skills (`/skills`)

**Interactive matrix.** Four columns, expandable. Each skill chip clicks open to show 1–2 projects where you used it. This is the wow piece — *evidenced* skills, not a sticker book.

| Languages | ML / Deep Learning | Data & Cloud | Web & Frameworks |
|---|---|---|---|
| Python ⭐ | TensorFlow ⭐ | Pandas, NumPy | React, Next.js |
| SQL ⭐ | Keras, PyTorch | Matplotlib, Seaborn | Node.js, Express |
| Java | OpenCV | Tableau, Power BI | Django, Flask |
| JavaScript / TypeScript | YOLOv8, Haar Cascade | MATLAB, SAS | Angular, Bootstrap |
| C | Vision Transformers | MySQL, MongoDB | TailwindCSS, DaisyUI |
| HTML / CSS | CNNs, RNNs | AWS (EC2, S3, Lambda, SageMaker) | REST APIs |
| C# / .NET (new) | Ollama / local LLMs (Deepseek) | GCP (Colab A100) | Django Channels, WebSockets |
| | NLP (Natural.js, VADER, AFINN) | Git, CI/CD | JWT, RBAC, SSL/TLS |

⭐ = strongest / most-used.

**"Currently learning" mini-strip** (live, you edit it as you go):
- LangChain / RAG patterns
- PyTorch Lightning for the salary-prediction pipeline
- Rust (purely for fun)
- Systems-level: refreshing OS/networking for technical screens

### 4.8 Achievements (`/achievements`)

**Publications**
- *AI-Assisted Early Detection of Pancreatic Cancer Using Non-Contrast CT Scan.* IJARSCT, Vol. 5, Issue 1, Sep 2025. DOI: 10.48175/IJARSCT-28960. **[First author]**

**Certifications** (all verifiable, linked to credential)
- AWS Academy Cloud Developing — AWS (Apr 2025, 40 hrs)
- AWS Academy Machine Learning Foundations — AWS (Oct 2024, 20 hrs)
- Machine Learning Specialization — DeepLearning.AI & Stanford via Coursera (Jul 2024)
- Java Foundations — Oracle Academy (Nov 2023)
- AI with Machine Learning in Java — Infosys Springboard (Apr 2025)
- LaTeX certification — (your provider)
- Recognizing Plagiarism — Indiana University

**Recognitions / participations** *(I need you to fill grades / details where I'm guessing)*
- ISIH participation certificate
- EDC certificate
- Journal certificate (RnD)
- Letters of recommendation: 2 on file *(consider linking redacted versions or naming the recommenders)*

**Standardized tests** *(don't surface scores unless top quartile — tell me)*
- TOEFL · GRE on record (scores in your transcripts folder)

### 4.9 GitHub Dashboard (`/github`)

**Live data via unauthenticated GitHub REST API + GraphQL.** Build a `useGithub(username)` hook that fetches on mount, caches in `sessionStorage` for 10 minutes, and degrades gracefully.

What we show:
- **Contribution graph** — embed via `ghchart.rshah.org/{theme}/LamiyaR` (no rate limit).
- **Top repositories** — `GET /users/LamiyaR/repos?sort=updated` → curate top 6 by stars + recency.
- **Language distribution** — aggregate from repo `language` field → ring chart.
- **Total stats** — total repos, followers, total stars, total commits (the last requires GraphQL).
- **Last commit** — timestamp + repo, formatted "last shipped 3 hours ago" — extremely effective.
- **Streak** — derived from contributions graph.

**Rate-limit plan:**
- Unauth = 60 req/hour per IP. Each page visit costs ≤4 requests (user, repos, languages, events).
- Cache aggressively in `sessionStorage`; show cached data while revalidating.
- On 429/403, fall back to static `/public/github_snapshot.json` we ship with the build. Document the snapshot date.

### 4.10 Recruiter Mode (`/recruiter`)

**A single page. 60 seconds, max.**

```
                LAMIYA RAMPURAWALA
                M.S. CS (AI), CSU Sacramento · May 2027
                Open: SWE/ML internships Summer '26 · FT 2027

   ┌──────────────────────────────────────────────────────────┐
   │ TL;DR                                                    │
   │ Published ML researcher (IJARSCT '25). Two internships   │
   │ shipping production AI. Six projects across CV, NLP,     │
   │ full-stack. Mumbai → Sacramento.                          │
   └──────────────────────────────────────────────────────────┘

   ┌──────────────────────────────────────────────────────────┐
   │ PROOF OF WORK (with one metric each)                     │
   │ · Pancreatic-tumor detection · Dice 94/91, ~9s, IJARSCT  │
   │ · Real-time surveillance · 30 FPS, 50+ tracked, -28% FP  │
   │ · Sentiment-moderated platform · Local LLM, 0 API cost   │
   │ · Financial-analysis AI (internship) · +60% throughput   │
   └──────────────────────────────────────────────────────────┘

   ┌──────────────────────────────────────────────────────────┐
   │ STACK SUMMARY                                            │
   │ Strongest: Python, TensorFlow, React, Node, MongoDB      │
   │ Production: AWS, GCP, REST APIs, MongoDB, MySQL          │
   │ Specialty: Computer Vision, NLP, Local LLMs              │
   └──────────────────────────────────────────────────────────┘

   [Download résumé]   [GitHub]   [LinkedIn]   [Email]
   [Full portfolio →]
```

This is the page you send when applying. The full portfolio is for people who want depth.

### 4.11 Resume (`/resume`)

Two views:
1. **Interactive timeline** — vertical, scroll-snap, alternating sides, with project + role markers.
2. **PDF embed** — your latest résumé inline + download button.

The interactive timeline is the *evidence* the résumé summarizes. Click any marker → opens the related project / role page.

### 4.12 Contact (`/contact`)

Keep current form (it works). Sharpen copy:

**Header:** `Let's Collaborate`
**Sub:** `Drop the brief, keep the drama — I'll bring the data.` *(your line, keeping it)*

Add:
- A line about response time: *"I reply within 48 hours. Usually faster."*
- A direct calendly link if you want intro chats (optional).
- A list of what you're open to: SWE/ML internship · FT 2027 · research collabs · coffee in Sacramento or anywhere I'm visiting.

### 4.13 404

> **"Spotted: a missing page."**
> *XOXO,* — *the router.*
> [Take me home]

---

## 5. Wow Features Spec

| # | Feature | Build cost | Recruiter value | Phase |
|---|---|---|---|---|
| 1 | Command palette (Cmd+K) | M | Very high | P2 |
| 2 | Dark / light mode | S | Medium | P2 |
| 3 | Live GitHub dashboard | M | High | P2 |
| 4 | Interactive Mumbai → Sacramento map | M | High (narrative) | P2 |
| 5 | Animated vertical timeline | M | High | P1 |
| 6 | Project filter by tech stack | S | High | P1 |
| 7 | Achievement counters (CountUp on scroll) | XS | Medium | P2 |
| 8 | Currently Learning / Building Now strip | XS | Medium (shows agency) | P1 |
| 9 | Typing effect in hero | XS | Low-Medium | P2 |
| 10 | Recruiter mode page | S | Very high | P1 |
| 11 | Loading screen w/ Gossip Girl Easter egg | S | Memorable | P2 |
| 12 | Crown → fun facts modal (already exists, expand) | XS | Memorable | P1 |
| 13 | 404 Easter egg page | XS | Memorable | P2 |
| 14 | Search across content (Cmd+K powered) | M | Medium | P2 |
| 15 | Interactive tech-stack viz (force-directed graph) | L | Medium-high | P3 |
| 16 | Page-transition motion | S | Polish | P3 |
| 17 | Reduced-motion respect throughout | S | Accessibility | P1 |
| 18 | Keyboard-only navigation (full) | S | Accessibility / polish | P1 |

**Skip list** (you mentioned these; I'd skip):
- Sound effects on hover. They date the site instantly and recruiters mute everything.
- Custom cursor. Same reason.
- Particle background. Generic.

### 5.1 Command palette specifics

`Cmd+K` opens a modal. Three actions:
1. **Navigate** — jump to any section / page.
2. **Mode** — toggle recruiter mode / dark mode / reduced motion.
3. **Quick send** — pre-fills the contact form ("Hi Lamiya, we have a [SWE / ML / research] role at [company]…").

Implementation: `kbar` or `cmdk` library, ~200 LOC.

### 5.2 Interactive map

Mapbox / Leaflet with two pinned cities and an animated curve between them. On hover, each pin reveals a card:
- **Mumbai** — *Where I started. BTech IT, AI minor, ACM chapter, two internships, the paper.*
- **Sacramento** — *Where I leveled up. M.S. CS at Sac State. Currently here. Building.*

Optional: add Dubai pin for the AL Hatimi internship (you visited / worked remotely / both — let me know).

### 5.3 GitHub dashboard implementation

```jsx
// Pseudo-spec
useGithub("LamiyaR") -> {
  user: { followers, following, public_repos, avatar_url },
  repos: [ { name, description, stars, language, updated_at, html_url } ][],
  languages: { Python: 45%, JavaScript: 22%, ... },
  lastCommit: { repo, when, message },
  loading, error,
}
```
- Cache key: `gh:LamiyaR:v1` in `sessionStorage`, 10-min TTL.
- Hardcoded `/public/github_snapshot.json` as fallback. Regenerate via a `npm run snapshot` script.

---

## 6. SEO Playbook

### 6.1 Meta + OG

Per page, set:
- `<title>` — `"<Section> · Lamiya Rampurawala"` (35–60 chars)
- `<meta name="description">` — distinct per page, 140–160 chars
- `<meta property="og:title|description|image|type|url">` — for every share
- `<meta name="twitter:card" content="summary_large_image">`
- `<link rel="canonical">` per page

**OG image:** Design a single 1200×630 card in the editorial style (navy bg, serif headline, your name, headshot). Generate per-page variants if budget allows.

### 6.2 Structured data (JSON-LD)

Two schemas in `<head>` on every page:
1. **Person** — name, jobTitle, alumniOf, sameAs (LinkedIn, GitHub), worksFor.
2. **WebSite** — name, url, search-action (if you have site search).

On `/projects/[slug]`:
3. **CreativeWork** or **SoftwareApplication** for each project.

On `/achievements`:
4. **ScholarlyArticle** for the IJARSCT paper.

### 6.3 Crawlability

- `/public/robots.txt` — allow all.
- `/public/sitemap.xml` — generate at build time, list every route.
- Add `<link rel="alternate" hreflang="en" href="...">` (you're English-only, but mark it).

### 6.4 Targeting

Optimize page titles + H1s for these intent keywords:
- "Lamiya Rampurawala portfolio"
- "Sac State CS graduate student AI" *(geographically rare → easy to rank)*
- "Pancreatic cancer detection deep learning" *(your paper)*
- "ML internship Summer 2026 candidate" *(soft, for niche searches)*

---

## 7. Personal Branding Recommendations

| Asset | Recommendation |
|---|---|
| **Domain** | Buy `lamiyarampurawala.com` or `lamiya.dev`. The GitHub Pages URL is fine, but a real domain is a credibility lift for under $15/yr. |
| **Headshot** | One professional shot for the hero + about; one casual / on-campus for the fun-facts panel. Same person; different contexts. |
| **Favicon** | Crown monogram in navy on cream, 32×32 + 192×192 + apple-touch-icon. |
| **Email signature** | `Lamiya Rampurawala — M.S. CS (AI) · Sac State · lamiyarampurawala.com`. Used in every recruiter reply. |
| **LinkedIn alignment** | Mirror the hero tagline on your LinkedIn headline. Mirror the About copy in your LinkedIn About. Add the portfolio link to the LinkedIn featured section as a "Personal Site" link. |
| **GitHub profile README** | Build a `LamiyaR/LamiyaR` repo with a profile README. Mirror the recruiter-mode page in markdown there. This is the second site recruiters check after your portfolio. |
| **Email** | Keep `rampurawallamiya@gmail.com` if you want, but consider `hello@lamiyarampurawala.com` once the domain is up. Looks more deliberate. |
| **Social handles** | Reserve `@lamiyabuilds` or `@lamiyacodes` on Twitter/X and Threads even if you don't post — denies impersonation and keeps options open. |

---

## 8. UI/UX Recommendations

### 8.1 Type system

- Display: **Fraunces** (variable, expressive) for H1/H2.
- Body: **Inter** for everything else.
- Mono: **JetBrains Mono** for code snippets.

### 8.2 Color system (proposal)

```
--navy-900: #0b1a3a   (primary bg)
--navy-700: #16284f   (gradient stop)
--paper:    #f7f7f2   (light surface)
--ink:      #0a0e1a   (text on light)
--burgundy: #7a1f2b   (accent, replaces gold)
--cream:    #ede7d3   (warm divider / hover)
--white:    #ffffff
```

### 8.3 Motion

- Default: `easeOut`, 0.4 s.
- Hero reveal: stagger 0.06 s per word.
- Tilt cards: keep (subtle, on-brand).
- All animations gated on `prefers-reduced-motion`.

### 8.4 Accessibility checklist

- Contrast: every text/bg pair ≥ 4.5:1 (WCAG AA).
- Keyboard nav: every interactive element reachable via Tab; visible focus ring (you have this — keep).
- Skip-to-content link (you have this — keep).
- Form labels: every input labeled (you have this — keep).
- Reduced motion: gate every Framer animation (partially done — finish in P3).
- Alt text: every image, descriptive.
- ARIA: dialog, dialog-modal, region landmarks (you have these — keep).

### 8.5 Performance budget

- LCP < 2.0 s on 4G.
- CLS < 0.05.
- TBT < 200 ms.
- Bundle size: < 200 KB gzipped JS.
- Lazy-load images (already done) + videos.
- Pre-render at build time via Vite's `build` (no SSR needed for personal site).

---

## 9. Easter Eggs Playbook

The personality layer. None of these are advertised; finders feel clever.

1. **Crown click** (header) → modal with rotating fun facts. *Exists; expand the content.*
2. **`Cmd+K` → type "spotted"** → triggers a *Spotted: …* toast that reveals a personal anecdote.
3. **Konami code** (↑↑↓↓←→←→BA) → site briefly switches to "Upper East Side" mode (cream bg, burgundy accent, serif everywhere).
4. **404 page** → "Spotted: a missing page." with a clickable XOXO that returns home.
5. **Form submission success** → modal with a random quote from the ticker + a *"P.S."* with a hidden link to a Spotify playlist (your call).
6. **Hero typing effect** → cycles through 4 versions of the headline, one of which is *"the algorithm isn't the drama, I am."*
7. **GitHub dashboard** → if last commit was within an hour, banner reads *"Lamiya just shipped. Be impressed."*
8. **Resume download click** → fires a small confetti burst.
9. **Footer** → contains a single line in tiny caps: *"And that's the final word from your one and only source into the scandalous lives of code on the Upper Sac side."*

---

## 10. Implementation Phases

### Phase 1 — Core structure + content refresh (1–2 sessions)

- Split monolithic `App.jsx` → `components/`, `sections/`, `data/`.
- Migrate to a tiny route setup (`react-router-dom`) — needed for `/recruiter`, `/projects/[slug]`, `/404`.
- Add `data/projects.ts` (single source of truth for all 6 projects).
- Add `data/experience.ts`, `data/education.ts`, `data/achievements.ts`.
- Replace hero, about, projects, experience, education copy with the new copy above.
- Add **Recruiter Mode** page.
- Add **Animated timeline**.
- Add **Project filter** (P1 wow feature).
- Add **Currently Learning** strip.
- Update favicon, OG image placeholder, meta tags.

### Phase 2 — Wow features (1–2 sessions)

- Live GitHub dashboard hook + cache + fallback snapshot.
- Command palette (`cmdk` library).
- Dark / light mode toggle (Tailwind `class` strategy, persisted).
- Interactive Mumbai → Sacramento map (Leaflet, lightweight).
- Achievement counters with `CountUp` on scroll.
- Typing effect in hero.
- Loading screen with Easter egg.
- Konami code Easter egg.
- 404 page.

### Phase 3 — Polish + deploy (1 session)

- SEO: full meta + OG + JSON-LD.
- Sitemap + robots.
- Lighthouse pass → fix anything < 95.
- Accessibility full audit.
- Page-transition motion.
- Deploy: GitHub Pages or Vercel (Vercel is free, custom domain, CI). I'd switch from `gh-pages` to Vercel.
- Domain + DNS hookup.

---

## 11. Open Decisions for You

> Mark each one. These are the gates.

1. **Tagline pick** — which of the 5 hero taglines?
2. **Accent color** — burgundy vs. blush?
3. **MedConnect name** — rename to Sentinel / Atrium / keep MedConnect?
4. **GPA disclosure** — surface 3.333 or hide and say "Good Standing"?
5. **Dubai pin on map** — add it? Visited AL Hatimi in-person, remote, or hybrid?
6. **Cultural / faith identity surfacing** — On the *recruiter-facing portfolio*, do you want to mention Dawoodi Bohra community, SF Jamaat involvement, the Ashara relay site you're building voluntarily? I'd lean *no* on the main portfolio (it doesn't help the SWE/ML pitch), but it'd be very strong on a *separate* "Community" or "Volunteering" section if you want. Your call.
7. **Letters of recommendation** — link redacted versions, name recommenders only, or leave private?
8. **Standardized test scores** — surface GRE / TOEFL? (Only if top quartile.)
9. **Domain** — should I help you buy `lamiyarampurawala.com` and set up Vercel?
10. **Deploy target** — Stay on GitHub Pages, or switch to Vercel (recommended)?
11. **Quote ticker rewrite** — keep all 30 current quotes, or trim to ~15 and add 5 new sharper ones I'll draft?
12. **Featured project order** — confirm: Pancreatic Cancer → Spector → MedConnect → Novella → XSLT → Salary? Or different order?
13. **Headshot** — do you have a professional one? If not, that's a P1 blocker for the hero.
14. **Projects to add later** — anything I missed? (Anything from coursework — Blockchain, IoT — worth featuring?)

---

## 12. Recruiter-Fit Mapping

> A reverse-engineering of the site: for each recruiter question, which section answers it?

| Recruiter question | Answer lives in |
|---|---|
| "What did she build?" | Featured projects, Recruiter mode |
| "Can she ship?" | Internship outcomes (AL Hatimi), GitHub dashboard (last commit), Novella's recommender deployment |
| "Is she a researcher or an engineer?" | Both. Publication + GitHub activity. Stated explicitly in About. |
| "Can she lead / collaborate?" | Leadership arc in Experience (3 years at ACM), TA work at AWS/Oracle academies |
| "What's her stack depth?" | Skills matrix with project-evidenced chips |
| "Where is she based / can she relocate?" | Hero + About (Mumbai → Sacramento, open to relocate) |
| "When can she start?" | Hero side card + Recruiter mode (Summer '26 intern, May 2027 FT) |
| "Why should I bet on her vs. 50 other apps?" | The narrative + the publication + the personality. This is the whole site. |

---

## 13. What I Need From You to Start Phase 1

- Answers to the 14 Open Decisions above.
- Confirmation that the section-by-section copy is directionally right (mark `[REWRITE]` next to anything to change).
- Your latest headshot (or "skip for now, I'll add it later").
- Confirmation on tagline + accent color.

Once those are in, Phase 1 ships in one focused session.

— *end of strategy v1* —
