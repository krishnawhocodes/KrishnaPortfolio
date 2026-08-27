/**
 * Single source of truth for every piece of résumé content on the site.
 * Nothing in the UI hardcodes a fact — it all comes from here.
 */

export const profile = {
  name: "Krishna Dixit",
  handle: "krishnawhocodes",
  role: "Lead Software Developer",
  /** The role being sought. Generative AI stays the specialism, not the title. */
  seeking: "SDE",
  seekingLong: "Software Development Engineer (SDE)",
  location: "Gwalior, Madhya Pradesh, India",
  locationShort: "Gwalior, IN",
  // Split so the address never appears as a scrapeable string in the HTML.
  emailUser: "dixitkrishna7777",
  emailDomain: "gmail.com",
  linkedin: "https://linkedin.com/in/kaydee19",
  linkedinLabel: "linkedin.com/in/kaydee19",
  github: "https://github.com/krishnawhocodes",
  githubLabel: "github.com/krishnawhocodes",
  /** Display only. The real origin is resolved at build time in lib/site.ts. */
  siteLabel: "krishnadixit.dev",
  /** The résumé exactly as sent to employers, served from /public. */
  resumePdf: "/Krishna_Dixit_Resume.pdf",
  resumeFileName: "Krishna_Dixit_Resume.pdf",
  startedAt: "2023-09-01",
  tagline: "Computer Science undergraduate shipping AI systems end to end.",
  availability:
    "Rivaem contract completed August 2026. Open to internships now, full-time from June 2027.",
} as const;

export const headlineMetrics = [
  { value: "90%+", label: "extraction accuracy", context: "MedRisk AI · OCR pipeline" },
  { value: "<200ms", label: "inference latency", context: "MedRisk AI · FastAPI backend" },
  { value: "+30%", label: "API response time", context: "Rivaem · production SaaS" },
] as const;

export const education = {
  institution: "Madhav Institute of Technology and Science (MITS)",
  short: "MITS Gwalior",
  location: "Gwalior, Madhya Pradesh",
  degree: "Bachelor of Technology (B.Tech), Computer Science",
  cgpa: "8.0",
  cgpaScale: "10.0",
  start: "September 2023",
  end: "May 2027",
  coursework: [
    "Machine Learning",
    "Data Structures",
    "Algorithms",
    "Object-Oriented Programming",
    "DBMS",
    "Operating Systems",
    "Software Engineering",
    "Computer Networks",
  ],
  mathGrounding: ["Linear Algebra", "Probability", "Statistics"],
} as const;

export const experience = [
  {
    slug: "rivaem",
    company: "Rivaem Technologies Pvt. Ltd.",
    title: "Lead Software Developer",
    type: "Contract",
    location: "Delhi, India (Remote)",
    start: "April 2026",
    end: "August 2026",
    summary:
      "Led backend development for a production SaaS platform, owning API performance and the automation logic behind its data workflows.",
    highlights: [
      "Built and optimized backend services and APIs for a production SaaS platform, writing clean, efficient, well-documented code and improving response times by 30%.",
      "Owned data-backed workflows and automation logic end-to-end, collaborating with a 4-engineer Agile team through sprint planning, code reviews, and testing.",
    ],
    stack: ["Node.js", "Express.js", "PostgreSQL", "REST", "JWT", "Docker", "AWS"],
    /**
     * Shown as an index rather than in milliseconds. The platform's absolute
     * latency is the client's data and is covered by the engagement's
     * confidentiality agreement; the 30% reduction is the measured result and
     * is what the résumé claims.
     */
    benchmark: {
      label: "p95 API response time",
      baselineIndex: 100,
      afterIndex: 70,
      deltaPct: 30,
    },
  },
] as const;

export type Project = {
  slug: string;
  name: string;
  file: string;
  lang: string;
  tagline: string;
  live?: string;
  liveLabel?: string;
  stack: readonly string[];
  highlights: readonly string[];
  metrics: readonly { k: string; v: string }[];
};

export const projects: readonly Project[] = [
  {
    slug: "medrisk-ai",
    name: "MedRisk AI",
    file: "medrisk-ai.tsx",
    lang: "tsx",
    tagline:
      "Turns a multi-page lab report PDF into a six-category disease risk profile in under 200ms.",
    live: "https://medrisk-ai.vercel.app",
    liveLabel: "medrisk-ai.vercel.app",
    stack: ["Next.js", "TypeScript", "FastAPI", "PyMuPDF", "Tesseract OCR", "Scikit-learn"],
    highlights: [
      "Developed an ML pipeline that extracts unstructured text from multi-page lab-report PDFs via OCR, engineers 10+ biomarker features, and classifies risk across 6 disease categories using Scikit-learn multi-label classification, reaching 90%+ extraction accuracy.",
      "Handled data preprocessing, validation rules, and model evaluation to keep backend inference under 200ms.",
    ],
    metrics: [
      { k: "extraction accuracy", v: "90%+" },
      { k: "inference latency", v: "<200ms" },
      { k: "disease categories", v: "6" },
      { k: "engineered features", v: "10+" },
    ],
  },
  {
    slug: "scan-and-save",
    name: "Scan & Save",
    file: "scan-and-save.py",
    lang: "python",
    tagline:
      "A Prophet forecasting service that learns a user's personal FX pricing curve from ten data points.",
    stack: ["Python", "Flask", "Prophet", "React.js", "TypeScript", "MongoDB"],
    highlights: [
      "Built a time-series forecasting service using Prophet on 8,760+ hourly FX records, improving per-user pricing-prediction accuracy by 40% after just 10 data points.",
      "Deployed the model as a Flask microservice integrated with a JWT-authenticated Node.js/MongoDB backend.",
    ],
    metrics: [
      { k: "accuracy gain", v: "+40%" },
      { k: "training records", v: "8,760+" },
      { k: "points to converge", v: "10" },
      { k: "deployment", v: "Flask microservice" },
    ],
  },
  {
    slug: "sagit",
    name: "SAGIT",
    file: "sagit.java",
    lang: "java",
    tagline:
      "Semantic Git Analysis Tool — tells you what a commit means, not just which lines moved.",
    live: "https://sagit.acadable.com",
    liveLabel: "sagit.acadable.com",
    stack: ["Java", "JGit", "Picocli", "AST Parsing"],
    highlights: [
      "Co-built a semantic delta-detection tool applying AST diffing and pattern evaluation, reaching an F1 score of 0.90 across 3 repositories — direct experience in building and evaluating models against ground-truth benchmarks.",
    ],
    metrics: [
      { k: "F1 score", v: "0.90" },
      { k: "repositories evaluated", v: "3" },
      { k: "diff strategy", v: "AST-level" },
      { k: "interface", v: "Picocli CLI" },
    ],
  },
];

export type SkillGroup = {
  slug: string;
  file: string;
  lang: string;
  label: string;
  blurb: string;
  items: readonly string[];
};

export const skillGroups: readonly SkillGroup[] = [
  {
    slug: "document-ai",
    file: "document-ai.py",
    lang: "python",
    label: "NLP-Adjacent & Document AI",
    blurb: "Pulling structure out of documents that were never meant to be parsed.",
    items: [
      "OCR (Tesseract)",
      "PDF/text extraction (PyMuPDF)",
      "Rule-based validation",
      "Structured data extraction from unstructured text",
    ],
  },
  {
    slug: "ml-and-ai",
    file: "ml-and-ai.py",
    lang: "python",
    label: "Machine Learning & AI",
    blurb: "The core direction — applied ML and LLM integration on real data.",
    items: [
      "Python",
      "Scikit-learn",
      "Model evaluation",
      "Multi-label classification",
      "Feature engineering",
      "Data preprocessing",
      "Time-series forecasting (Prophet)",
      "LLM integration (GPT-based)",
    ],
  },
  {
    slug: "backend",
    file: "backend.ts",
    lang: "typescript",
    label: "Backend & APIs",
    blurb: "Services that stay up and stay fast.",
    items: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "Flask",
      "RESTful APIs",
      "JWT",
      "OAuth 2.0",
      "API design",
    ],
  },
  {
    slug: "databases",
    file: "databases.sql",
    lang: "sql",
    label: "Databases",
    blurb: "Relational and document, chosen per problem.",
    items: ["MongoDB", "PostgreSQL", "MySQL"],
  },
  {
    slug: "devops",
    file: "devops.sh",
    lang: "bash",
    label: "Tools & Delivery",
    blurb: "Everything between a passing test and a live URL.",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "AWS (EC2, S3)",
      "Linux/Bash",
      "Postman",
      "Agile/Scrum",
    ],
  },
];

/**
 * The TECHNICAL SKILLS block exactly as the PDF lists it — same five lines,
 * same order, same membership. /resume renders this so the page and the
 * download can never drift apart. `skillGroups` above is a separate concern:
 * it is how the explorer files the same material by language.
 */
export const resumeSkills = [
  {
    label: "Programming & CS Fundamentals",
    items: [
      "Python",
      "Java",
      "JavaScript",
      "TypeScript",
      "Kotlin",
      "SQL",
      "OOP",
      "Data Structures",
      "Algorithms",
      "complexity analysis",
    ],
  },
  {
    label: "NLP-Adjacent & Document AI",
    items: [
      "OCR (Tesseract)",
      "PDF/text extraction (PyMuPDF)",
      "rule-based validation",
      "structured data extraction from unstructured text",
    ],
  },
  {
    label: "Machine Learning & AI",
    items: [
      "Python",
      "Scikit-learn",
      "model evaluation",
      "multi-label classification",
      "feature engineering",
      "data preprocessing",
      "time-series forecasting (Prophet)",
      "LLM integration (GPT-based)",
    ],
  },
  {
    label: "Backend & APIs",
    items: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "Flask",
      "RESTful APIs",
      "JWT",
      "OAuth 2.0",
      "API design",
    ],
  },
  {
    label: "Databases & Tools",
    items: [
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "Git",
      "GitHub",
      "Docker",
      "AWS (EC2, S3)",
      "Linux/Bash",
      "Postman",
      "Agile/Scrum",
    ],
  },
] as const;

export type Achievement = {
  id: string;
  title: string;
  detail: string;
  org: string;
  when: string;
  rank: "winner" | "top" | "podium" | "finalist";
  ms: number;
};

export const achievements: readonly Achievement[] = [
  {
    id: "ikigai",
    title: "Winner — IKIGAI National Hackathon",
    detail: "First place, national level",
    org: "Acropolis Institute of Technology and Research",
    when: "2026",
    rank: "winner",
    ms: 412,
  },
  {
    id: "hacksagon",
    title: "Top Performer — Hacksagon",
    detail: "Web Development track",
    org: "ABV-IIITM Gwalior",
    when: "April 2026",
    rank: "top",
    ms: 287,
  },
  {
    id: "symbiosis",
    title: "2nd Place — Symbiosis Skill Hackathon",
    detail: "Runner-up",
    org: "Symbiosis University of Applied Sciences, Indore",
    when: "February 2026",
    rank: "podium",
    ms: 198,
  },
  {
    id: "hackatron",
    title: "Finalist — Hackatron at Infotsav",
    detail: "Top 20 nationally",
    org: "ABV-IIITM Gwalior",
    when: "October 2025",
    rank: "finalist",
    ms: 156,
  },
  {
    id: "coalescence",
    title: "Top 5 of 200+ — Code Coalescence Contest",
    detail: "Competitive programming",
    org: "MITS Gwalior",
    when: "2024",
    rank: "top",
    ms: 134,
  },
];

export const certifications = [
  {
    id: "oracle-java",
    name: "Java",
    publisher: "Oracle",
    blurb: "Language fundamentals, OOP, and the JVM — the base SAGIT is built on.",
    installs: "1",
  },
  {
    id: "apollo-graphql",
    name: "Graph Developer — Associate",
    publisher: "Apollo GraphQL",
    blurb: "Schema design, resolvers, and federation patterns for graph APIs.",
    installs: "1",
  },
] as const;

export type Commit = {
  sha: string;
  date: string;
  lane: "main" | "work";
  kind: "init" | "commit" | "tag" | "merge" | "branch" | "future";
  title: string;
  detail: string;
  route?: string;
  badge?: string;
};

/** Newest first, the way `git log` actually prints. */
export const commits: readonly Commit[] = [
  {
    sha: "f0a2e91",
    date: "May 2027",
    lane: "main",
    kind: "future",
    title: "B.Tech Computer Science",
    detail: "projected · MITS Gwalior",
    route: "/education",
  },
  {
    sha: "8d41c7b",
    date: "Aug 2026",
    lane: "main",
    kind: "merge",
    title: "Merge branch 'work' — Rivaem contract shipped",
    detail: "+30% API response time · 4-engineer Agile team",
    route: "/experience/rivaem",
  },
  {
    sha: "3c9f014",
    date: "2026",
    lane: "main",
    kind: "tag",
    badge: "WINNER",
    title: "IKIGAI National Hackathon",
    detail: "Acropolis Institute of Technology and Research",
    route: "/achievements",
  },
  {
    sha: "a17b2de",
    date: "Apr 2026",
    lane: "work",
    kind: "branch",
    title: "Lead Software Developer · Rivaem",
    detail: "branch: work — production SaaS backend, Delhi (remote)",
    route: "/experience/rivaem",
  },
  {
    sha: "5e88a3c",
    date: "Apr 2026",
    lane: "main",
    kind: "commit",
    title: "Top Performer — Hacksagon",
    detail: "Web Development track · ABV-IIITM Gwalior",
    route: "/achievements",
  },
  {
    sha: "b2740fa",
    date: "Feb 2026",
    lane: "main",
    kind: "commit",
    title: "2nd Place — Symbiosis Skill Hackathon",
    detail: "Symbiosis University of Applied Sciences, Indore",
    route: "/achievements",
  },
  {
    sha: "c61d8e5",
    date: "Oct 2025",
    lane: "main",
    kind: "commit",
    title: "Finalist — Hackatron, Infotsav",
    detail: "Top 20 nationally · ABV-IIITM",
    route: "/achievements",
  },
  {
    sha: "9af03b1",
    date: "2025",
    lane: "main",
    kind: "commit",
    title: "MedRisk AI · Scan & Save · SAGIT",
    detail: "three shipped projects, three languages",
    route: "/projects/medrisk-ai",
  },
  {
    sha: "77e1cc4",
    date: "2024",
    lane: "main",
    kind: "commit",
    title: "Top 5 of 200+ — Code Coalescence",
    detail: "MITS Gwalior",
    route: "/achievements",
  },
  {
    sha: "0000001",
    date: "Sep 2023",
    lane: "main",
    kind: "init",
    title: "initial commit",
    detail: "B.Tech CSE @ MITS Gwalior",
    route: "/education",
  },
];

export const problems = [
  {
    severity: "warning" as const,
    file: "src/education.json",
    line: 6,
    message: "Graduating May 2027 — available for internships now, full-time from June 2027.",
  },
  {
    severity: "info" as const,
    file: "src/experience/rivaem.ts",
    line: 12,
    message: "Rivaem contract completed August 2026 — currently unassigned.",
  },
  {
    severity: "info" as const,
    file: "src/projects/",
    line: 1,
    message: "3 projects deployed, 0 known blockers.",
  },
];

/** Edges for the skill constellation: which skill powers which project. */
export const skillEdges: readonly { skill: string; project: string }[] = [
  { skill: "Python", project: "MedRisk AI" },
  { skill: "Python", project: "Scan & Save" },
  { skill: "Scikit-learn", project: "MedRisk AI" },
  { skill: "Prophet", project: "Scan & Save" },
  { skill: "FastAPI", project: "MedRisk AI" },
  { skill: "Flask", project: "Scan & Save" },
  { skill: "TypeScript", project: "MedRisk AI" },
  { skill: "TypeScript", project: "Scan & Save" },
  { skill: "Next.js", project: "MedRisk AI" },
  { skill: "Tesseract", project: "MedRisk AI" },
  { skill: "PyMuPDF", project: "MedRisk AI" },
  { skill: "MongoDB", project: "Scan & Save" },
  { skill: "Java", project: "SAGIT" },
  { skill: "JGit", project: "SAGIT" },
  { skill: "Node.js", project: "Scan & Save" },
  { skill: "Node.js", project: "Rivaem" },
  { skill: "PostgreSQL", project: "Rivaem" },
  { skill: "Docker", project: "Rivaem" },
  { skill: "JWT", project: "Scan & Save" },
  { skill: "JWT", project: "Rivaem" },
  { skill: "AWS", project: "Rivaem" },
];

export const projectHubs = [
  "MedRisk AI",
  "Scan & Save",
  "SAGIT",
  "Rivaem",
] as const;
