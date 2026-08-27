/**
 * The virtual file system. Every route in the app is a file in this list,
 * and the explorer tree is derived from the paths.
 */

import { profile } from "./resume";

export type VizKey =
  | "pipeline"
  | "forecast"
  | "semantic-diff"
  | "skills"
  | "tests"
  | "benchmark"
  | "education"
  | "contact";

export type VFile = {
  /** Display path, also the explorer tree key. */
  path: string;
  /** Real URL. */
  route: string;
  name: string;
  /** Shiki language id. */
  lang: string;
  kind: "code" | "markdown" | "graph";
  title: string;
  description: string;
  /** Source shown in the editor. */
  code: string;
  /** Interactive output rendered under the source. */
  viz?: VizKey;
};

const README = `# Krishna Dixit

**Lead Software Developer** · Seeking SDE roles
Gwalior, Madhya Pradesh, India

---

Computer Science undergraduate (B.Tech, MITS Gwalior, graduating May 2027)
who ships AI systems end to end — OCR pipelines, forecasting services, and
production SaaS backends.

Most recently **Lead Software Developer at Rivaem Technologies**
(April – August 2026), where I owned backend performance for a production
SaaS platform and cut API response times by 30%.

## Highlights

- 90%+ extraction accuracy on multi-page medical PDFs — MedRisk AI
- Under 200ms backend inference, end to end
- +30% API response time on a production SaaS platform
- Winner, IKIGAI National Hackathon 2026

## Currently

Open to SDE internships now.
Available full-time from June 2027.

> Press \\\`Ctrl\\\` \\\`K\\\` to jump anywhere, or type \\\`help\\\` in the terminal.
`;

const ABOUT = `# About

I build systems that turn messy, human-shaped input into something a
machine can act on.

## How I got here

I started my B.Tech at MITS Gwalior in September 2023. The coursework gave
me the fundamentals — data structures, algorithms, DBMS, operating systems,
computer networks — and Machine Learning gave me the direction.

What actually taught me the craft was shipping. Three projects, three
languages, three problem shapes:

- **MedRisk AI** — document AI. Lab reports arrive as scanned PDFs with no
  structure at all. Getting to 90%+ extraction accuracy was less about the
  model and more about validation rules, preprocessing, and knowing what
  a biomarker is supposed to look like.
- **Scan & Save** — time series. Prophet on 8,760+ hourly FX records, but
  the interesting constraint was personalisation: the model has to be useful
  after ten data points, not ten thousand.
- **SAGIT** — static analysis. AST diffing to detect what a commit *means*.
  Reaching F1 0.90 across three repositories meant building a ground-truth
  benchmark first, then arguing with it.

## Then production

At Rivaem Technologies I moved from projects to a live SaaS platform as
**Lead Software Developer**, April to August 2026. Different discipline —
sprint planning, code review, tests, and a 4-engineer team depending on the
thing not breaking. I improved API response times by 30% and owned the
automation logic behind the platform's data workflows end to end.

## Where I'm going

Software development engineering, with applied AI as the specialism.
The through-line in everything above is the same:
unstructured input, a model in the middle, and a hard requirement that the
output be trustworthy and fast. That is the problem I want to keep solving.

## Outside the editor

Five hackathon placements since 2024, including a national win at IKIGAI 2026.
Hackathons are the closest thing to production pressure you get as an
undergraduate — a real deadline, a real demo, and no partial credit.
`;

const EDUCATION_JSON = `{
  "institution": "Madhav Institute of Technology and Science (MITS)",
  "location": "Gwalior, Madhya Pradesh, India",
  "degree": "Bachelor of Technology (B.Tech)",
  "major": "Computer Science",
  "cgpa": 8.0,
  "scale": 10.0,
  "start": "2023-09",
  "expectedGraduation": "2027-05",
  "status": "in_progress",

  "coursework": [
    "Machine Learning",
    "Data Structures",
    "Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Operating Systems",
    "Software Engineering",
    "Computer Networks"
  ],

  "mathematicalGrounding": [
    "Linear Algebra",
    "Probability",
    "Statistics"
  ],

  "note": "Mathematics is embedded in the DSA and ML curriculum rather than taught as standalone papers."
}`;

const RIVAEM_TS = `import type { Role, Outcome } from "@/career";

/**
 * Rivaem Technologies Pvt. Ltd. — Delhi, India (Remote)
 * Contract engagement. Backend ownership on a live SaaS product.
 */
export const rivaem: Role = {
  company: "Rivaem Technologies Pvt. Ltd.",
  title: "Lead Software Developer",
  type: "Contract",
  location: "Delhi, India (Remote)",
  period: { start: "2026-04", end: "2026-08" },

  team: { engineers: 4, process: "Agile / Scrum" },

  stack: ["Node.js", "Express.js", "PostgreSQL", "REST", "JWT", "Docker", "AWS"],

  responsibilities: [
    "Built and optimized backend services and APIs for a production SaaS platform",
    "Wrote clean, efficient, well-documented code under review by a 4-engineer team",
    "Owned data-backed workflows and automation logic end-to-end",
    "Participated in sprint planning, code reviews, and testing",
  ],

  // Indexed, not absolute: the platform's latency figures belong to the client
  // and are covered by the engagement's confidentiality agreement. The
  // reduction is the measured result and is what the resume claims.
  outcomes: [
    {
      metric: "p95 API response time",
      baselineIndex: 100,
      afterIndex: 70,
      delta: "-30%",
    },
  ] satisfies Outcome[],
};

/** The contract closed on schedule in August 2026. */
export const status = "completed" as const;
`;

const MEDRISK_TSX = `import type { Project, LabReport, RiskProfile } from "@/types";

/**
 * MedRisk AI — medrisk-ai.vercel.app
 *
 * Lab reports arrive as scanned, multi-page PDFs with no consistent
 * structure. This pipeline reads them, engineers biomarker features,
 * and returns a multi-label risk profile across six disease categories.
 */
export const MedRiskAI: Project = {
  name: "MedRisk AI",
  live: "medrisk-ai.vercel.app",
  stack: ["Next.js", "TypeScript", "FastAPI", "PyMuPDF", "Tesseract", "scikit-learn"],

  async pipeline(pdf: LabReport): Promise<RiskProfile> {
    // 1 — Text layer first, OCR only where the PDF is a scan.
    const pages = await extractText(pdf);          // PyMuPDF + Tesseract
    const cleaned = normalizeUnits(pages);         // mg/dL vs mmol/L, etc.

    // 2 — Rule-based validation catches OCR damage before the model sees it.
    const markers = engineerBiomarkers(cleaned);   // 10+ features
    assertPlausible(markers);                      // reference ranges

    // 3 — One pass, six independent labels.
    return classify(markers, { labels: 6, strategy: "multi-label" });
  },

  metrics: {
    extractionAccuracy: "90%+",
    inferenceLatency: "<200ms",
    diseaseCategories: 6,
    engineeredFeatures: "10+",
  },

  notes: [
    "Accuracy came from preprocessing and validation rules, not model size.",
    "Latency budget is enforced in tests — a slow model fails CI.",
  ],
};
`;

const SCAN_PY = `"""Scan & Save — per-user FX pricing forecasts.

Prophet trained on 8,760+ hourly foreign-exchange records, then
personalised per user. The hard constraint is cold start: the forecast
has to be useful after ten observations, not ten thousand.
"""

from dataclasses import dataclass

import pandas as pd
from prophet import Prophet


BASE_RECORDS = 8_760  # one year of hourly FX data
CONVERGES_AT = 10     # user data points before personalisation lands


@dataclass
class Forecast:
    horizon_days: int
    accuracy_gain: float  # vs. the non-personalised baseline
    interval: tuple[float, float]


def build_model(history: pd.DataFrame) -> Prophet:
    """Global seasonality from the base corpus, tuned for volatile series."""
    model = Prophet(
        daily_seasonality=True,
        weekly_seasonality=True,
        yearly_seasonality=False,
        changepoint_prior_scale=0.08,
        interval_width=0.80,
    )
    model.fit(history.rename(columns={"timestamp": "ds", "rate": "y"}))
    return model


def personalise(model: Prophet, user_points: pd.DataFrame) -> Forecast:
    """Fold a single user's observations into the global model.

    Accuracy improves by ~40% once the user has logged 10 points.
    """
    blended = pd.concat([model.history, user_points], ignore_index=True)
    model.fit(blended)

    future = model.make_future_dataframe(periods=30)
    out = model.predict(future)
    lo, hi = out["yhat_lower"].iloc[-1], out["yhat_upper"].iloc[-1]

    return Forecast(
        horizon_days=30,
        accuracy_gain=0.40 if len(user_points) >= CONVERGES_AT else 0.0,
        interval=(float(lo), float(hi)),
    )


# Served as a Flask microservice behind a JWT-authenticated
# Node.js / MongoDB backend.
`;

const SAGIT_JAVA = `package com.sagit.analysis;

import org.eclipse.jgit.revwalk.RevCommit;
import picocli.CommandLine.Command;

import java.util.List;

/**
 * SAGIT — Semantic Git Analysis Tool.  sagit.acadable.com
 * Co-built project. My share: the AST diffing and the evaluation harness.
 *
 * A textual diff tells you which lines moved. This tells you what the
 * commit meant: a rename, an extracted method, a guard-clause refactor,
 * a genuine behavioural change.
 *
 * Evaluated against a hand-labelled ground truth across 3 repositories.
 * F1 = 0.90.
 */
@Command(name = "sagit", mixinStandardHelpOptions = true)
public final class SemanticDelta {

    private final AstParser parser = new AstParser();
    private final PatternEvaluator patterns = new PatternEvaluator();

    /** Classify one commit by comparing parse trees, not text. */
    public List<Delta> analyse(RevCommit parent, RevCommit child) {
        Tree before = parser.parse(parent);
        Tree after  = parser.parse(child);

        List<Delta> deltas = TreeDiff.between(before, after);

        // Purely textual churn is filtered out here: reformatting,
        // import reordering, and comment edits never reach the report.
        return deltas.stream()
                .filter(Delta::isStructural)
                .map(patterns::classify)
                .toList();
    }

    public enum Kind {
        GUARD_CLAUSE_REFACTOR,
        METHOD_EXTRACTED,
        SIGNATURE_CHANGED,
        RENAME,
        BEHAVIOURAL_CHANGE
    }

    /** Benchmark: precision 0.91, recall 0.89, F1 0.90 (n = 3 repositories). */
    public static final double F1 = 0.90;
}
`;

const STACK_TS = `/**
 * The whole stack, grouped by what it is actually for.
 * Each group has its own file in this folder.
 */
export const stack = {
  machineLearning: {
    file: "./ml-and-ai.py",
    core: ["Python", "Scikit-learn", "Prophet"],
    practice: ["Model evaluation", "Feature engineering", "Multi-label classification"],
    llm: ["LLM integration (GPT-based)", "Prompt design", "Grounded retrieval"],
  },

  documentAI: {
    file: "./document-ai.py",
    core: ["Tesseract OCR", "PyMuPDF"],
    practice: ["Rule-based validation", "Structured extraction from unstructured text"],
  },

  backend: {
    file: "./backend.ts",
    runtimes: ["Node.js", "Express.js"],
    python: ["FastAPI", "Flask"],
    auth: ["JWT", "OAuth 2.0"],
  },

  data: {
    file: "./databases.sql",
    relational: ["PostgreSQL", "MySQL"],
    document: ["MongoDB"],
  },

  delivery: {
    file: "./devops.sh",
    tools: ["Git", "GitHub", "Docker", "Postman"],
    cloud: ["AWS EC2", "AWS S3"],
    process: ["Agile/Scrum", "Code review", "Linux/Bash"],
  },

  languages: ["Python", "Java", "JavaScript", "TypeScript", "Kotlin", "SQL"],
} as const;
`;

const ML_PY = `"""Machine Learning & AI — the direction, not just the toolbox."""

from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report
from sklearn.multioutput import MultiOutputClassifier
from sklearn.model_selection import cross_val_score

CORE = ["Python", "Scikit-learn", "NumPy", "pandas"]

PRACTICE = [
    "Multi-label classification",   # MedRisk AI, 6 categories
    "Feature engineering",          # 10+ biomarkers from raw text
    "Data preprocessing",           # unit normalisation, imputation
    "Model evaluation",             # precision / recall / F1, not accuracy alone
    "Time-series forecasting",      # Prophet, Scan & Save
]

LLM = [
    "LLM integration (GPT-based)",
    "Grounded prompting over private context",
    "Cost and rate-limit control on public endpoints",
]


def evaluate(model, X, y):
    """What 'model evaluation' means in practice.

    Accuracy on an imbalanced multi-label problem is close to meaningless;
    per-label precision and recall are what actually get reported.
    """
    clf = MultiOutputClassifier(RandomForestClassifier(n_estimators=300))
    scores = cross_val_score(clf, X, y, cv=5, scoring="f1_macro")

    clf.fit(X, y)
    print(classification_report(y, clf.predict(X), zero_division=0))
    return scores.mean()
`;

const DOC_AI_PY = `"""NLP-adjacent & Document AI.

Getting structure out of documents that were never designed to give it up.
This is where most of MedRisk AI's accuracy actually came from.
"""

import re

import fitz  # PyMuPDF
import pytesseract

REFERENCE_RANGES = {
    "hemoglobin":   (12.0, 17.5),   # g/dL
    "glucose_fast": (70.0, 100.0),  # mg/dL
    "creatinine":   (0.6, 1.3),     # mg/dL
    "ldl":          (0.0, 130.0),   # mg/dL
}

VALUE = re.compile(r"([A-Za-z][A-Za-z \\-]+?)\\s*[:\\-]?\\s*([0-9]+\\.?[0-9]*)\\s*([a-zA-Z/%]+)?")


def read_page(page: "fitz.Page") -> str:
    """Prefer the embedded text layer. Fall back to OCR only for scans.

    Running OCR on every page is slower and noticeably less accurate
    than using the text layer when one exists.
    """
    text = page.get_text("text").strip()
    if len(text) > 40:
        return text

    pixmap = page.get_pixmap(dpi=300)
    return pytesseract.image_to_string(pixmap.tobytes("png"), config="--psm 6")


def validate(marker: str, value: float) -> bool:
    """Rule-based validation catches OCR damage before the model sees it.

    A decimal point lost to a smudge turns 1.1 into 11 — plausible-looking,
    completely wrong, and invisible to the classifier without this check.
    """
    low, high = REFERENCE_RANGES.get(marker, (float("-inf"), float("inf")))
    return low * 0.2 <= value <= high * 5.0
`;

const BACKEND_TS = `import express, { type Request, type Response } from "express";
import jwt from "jsonwebtoken";

/**
 * Backend & APIs — what I reach for and why.
 *
 * Node/Express for product surfaces, FastAPI or Flask when the endpoint
 * is really a model in a trench coat.
 */
export const backend = {
  runtimes: ["Node.js", "Express.js"],
  python: ["FastAPI", "Flask"],
  design: ["RESTful APIs", "Resource modelling", "Versioning", "Pagination"],
  auth: ["JWT", "OAuth 2.0"],
  testing: ["Postman", "Integration tests", "Contract tests"],
};

/** Auth middleware, roughly as it shipped on Scan & Save. */
export function requireAuth(secret: string) {
  return (req: Request, res: Response, next: () => void) => {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Missing bearer token" });
    }

    try {
      const claims = jwt.verify(header.slice(7), secret);
      (req as Request & { user?: unknown }).user = claims;
      next();
    } catch {
      // Never echo the token or the verification error back to the client.
      return res.status(401).json({ error: "Invalid or expired token" });
    }
  };
}

/** Where the 30% at Rivaem came from: fewer round trips, not faster hardware. */
export const optimisations = [
  "Collapsed N+1 queries behind a single join",
  "Added covering indexes for the three hottest filters",
  "Cached derived aggregates with explicit invalidation",
  "Moved report generation off the request path",
] as const;
`;

const DB_SQL = `-- Databases — relational where the shape is known,
-- document where it is still moving.

-- PostgreSQL / MySQL · MongoDB

-- The Rivaem hot path, before: one query per row.
-- After: one query, one index, ~30% off p95.

CREATE INDEX CONCURRENTLY idx_events_tenant_created
    ON events (tenant_id, created_at DESC)
    INCLUDE (event_type, payload);

-- Rolling 30-day activity per tenant, computed once instead of per request.
SELECT
    t.id                                   AS tenant_id,
    t.name,
    COUNT(e.id)                            AS events_30d,
    COUNT(DISTINCT e.actor_id)             AS active_users,
    MAX(e.created_at)                      AS last_seen
FROM tenants           AS t
LEFT JOIN events       AS e
       ON e.tenant_id = t.id
      AND e.created_at >= NOW() - INTERVAL '30 days'
WHERE t.status = 'active'
GROUP BY t.id, t.name
HAVING COUNT(e.id) > 0
ORDER BY events_30d DESC;

-- MongoDB is used on Scan & Save, where each user's observation
-- history is genuinely schemaless and grows one document at a time.
`;

const DEVOPS_SH = `#!/usr/bin/env bash
# Tools & delivery — everything between a passing test and a live URL.
set -euo pipefail

TOOLS=(git github docker postman)
CLOUD=(aws-ec2 aws-s3)
PROCESS=(agile scrum code-review linux bash)

# The MedRisk AI inference image. Small base, no build tooling in the
# runtime layer, model weights baked in so cold starts stay predictable.
build_inference_image() {
  docker build \\
    --file infra/inference.Dockerfile \\
    --build-arg PYTHON_VERSION=3.12-slim \\
    --tag medrisk/inference:"\${1:-latest}" \\
    .
}

deploy() {
  local tag="\${1:?usage: deploy <tag>}"

  build_inference_image "\$tag"
  docker push "medrisk/inference:\$tag"

  # EC2 pulls and restarts; S3 holds the model artefacts and report fixtures.
  ssh "\$DEPLOY_HOST" "docker pull medrisk/inference:\$tag && systemctl restart inference"

  echo "deployed \$tag"
}

# CI gate: the latency budget is a test, not a hope.
check_latency_budget() {
  local p95
  p95="\$(curl -s "\$STAGING/metrics" | jq -r '.inference.p95_ms')"
  (( "\${p95%.*}" < 200 )) || { echo "p95 \${p95}ms over budget"; exit 1; }
}
`;

const ACHIEVEMENTS_JS = `import { describe, it, expect } from "vitest";
import { record } from "@/career";

/**
 * Five placements since 2024. Run this file to watch them pass.
 * Ordered by weight, not by date — a national win goes first.
 */
describe("achievements", () => {
  it("Winner — IKIGAI National Hackathon", () => {
    const r = record("ikigai", { year: 2026, level: "national" });
    expect(r.host).toBe("Acropolis Institute of Technology and Research");
    expect(r.placement).toBe(1);
  });

  it("Top Performer — Hacksagon, Web Development track", () => {
    const r = record("hacksagon", { month: "2026-04" });
    expect(r.host).toBe("ABV-IIITM Gwalior");
    expect(r.track).toBe("Web Development");
  });

  it("2nd Place — Symbiosis Skill Hackathon", () => {
    const r = record("symbiosis", { month: "2026-02" });
    expect(r.host).toBe("Symbiosis University of Applied Sciences, Indore");
    expect(r.placement).toBe(2);
  });

  it("Finalist — Hackatron at Infotsav", () => {
    const r = record("hackatron", { month: "2025-10" });
    expect(r.host).toBe("ABV-IIITM Gwalior");
    expect(r.nationalRank).toBeLessThanOrEqual(20);
  });

  it("Top 5 of 200+ — Code Coalescence Contest", () => {
    const r = record("coalescence", { year: 2024 });
    expect(r.host).toBe("MITS Gwalior");
    expect(r.percentile).toBeGreaterThan(97);
  });
});

// Certifications install separately — see the Extensions panel.
// Java (Oracle) · Graph Developer Associate (Apollo GraphQL)
`;

const CONTACT_SH = `#!/usr/bin/env bash
# Reach me. Everything here is real and monitored.
set -euo pipefail

NAME="Krishna Dixit"
ROLE="Lead Software Developer"
LOCATION="Gwalior, Madhya Pradesh, India"
SEEKING="SDE — Software Development Engineer"

# Availability
#   Internships      → now
#   Full-time        → June 2027, after graduation
#   Rivaem contract  → completed August 2026

open_linkedin() { xdg-open "https://linkedin.com/in/kaydee19"; }
open_github()   { xdg-open "https://github.com/krishnawhocodes"; }

# The form below posts to a server action — my address is never
# rendered into this page's HTML, because scrapers read HTML.
send_message() {
  curl -fsS -X POST "\$SITE/api/contact" \\
    -H 'content-type: application/json' \\
    -d "{\\"from\\":\\"\$1\\",\\"body\\":\\"\$2\\"}"
}

echo "Reply time: usually within a day."
`;

const TIMELINE_MD = `# Career graph

Ten commits, newest first, exactly the way \\\`git log --graph\\\` prints it.

The **work** branch opens in April 2026 when the Rivaem contract starts
and merges back in August 2026 when it ships. Everything else lands on
**main**: coursework, projects, and five hackathon placements.

Click any commit to open the file it belongs to.
`;

export const files: readonly VFile[] = [
  {
    path: "README.md",
    route: "/",
    name: "README.md",
    lang: "markdown",
    kind: "markdown",
    title: "Krishna Dixit — Lead Software Developer",
    description:
      "Computer Science undergraduate and Lead Software Developer building AI systems end to end. 90%+ extraction accuracy, sub-200ms inference, +30% API response time.",
    code: README,
  },
  {
    path: "src/about.md",
    route: "/about",
    name: "about.md",
    lang: "markdown",
    kind: "markdown",
    title: "About",
    description:
      "How Krishna Dixit went from B.Tech coursework to shipping document AI, forecasting services, and a production SaaS backend as lead developer.",
    code: ABOUT,
  },
  {
    path: "src/education.json",
    route: "/education",
    name: "education.json",
    lang: "json",
    kind: "code",
    title: "Education — MITS Gwalior",
    description:
      "B.Tech Computer Science at Madhav Institute of Technology and Science, Gwalior. CGPA 8.0/10. September 2023 – May 2027.",
    code: EDUCATION_JSON,
    viz: "education",
  },
  {
    path: "src/experience/rivaem.ts",
    route: "/experience/rivaem",
    name: "rivaem.ts",
    lang: "typescript",
    kind: "code",
    title: "Rivaem — Lead Software Developer",
    description:
      "Lead Software Developer at Rivaem Technologies, April – August 2026. Backend services for a production SaaS platform, 30% faster API responses, 4-engineer Agile team.",
    code: RIVAEM_TS,
    viz: "benchmark",
  },
  {
    path: "src/projects/medrisk-ai.tsx",
    route: "/projects/medrisk-ai",
    name: "medrisk-ai.tsx",
    lang: "tsx",
    kind: "code",
    title: "MedRisk AI — document AI pipeline",
    description:
      "An ML pipeline that extracts biomarkers from multi-page lab-report PDFs via OCR and classifies risk across 6 disease categories. 90%+ extraction accuracy, sub-200ms inference.",
    code: MEDRISK_TSX,
    viz: "pipeline",
  },
  {
    path: "src/projects/scan-and-save.py",
    route: "/projects/scan-and-save",
    name: "scan-and-save.py",
    lang: "python",
    kind: "code",
    title: "Scan & Save — FX forecasting",
    description:
      "A Prophet time-series service trained on 8,760+ hourly FX records that improves per-user pricing accuracy by 40% after just 10 data points.",
    code: SCAN_PY,
    viz: "forecast",
  },
  {
    path: "src/projects/sagit.java",
    route: "/projects/sagit",
    name: "sagit.java",
    lang: "java",
    kind: "code",
    title: "SAGIT — semantic Git analysis",
    description:
      "A semantic delta-detection tool using AST diffing and pattern evaluation to classify what a commit means. F1 score of 0.90 across 3 repositories.",
    code: SAGIT_JAVA,
    viz: "semantic-diff",
  },
  {
    path: "src/skills/stack.ts",
    route: "/skills/stack",
    name: "stack.ts",
    lang: "typescript",
    kind: "code",
    title: "Technical stack",
    description:
      "The full technical stack grouped by purpose, with an interactive graph linking each skill to the projects it powered.",
    code: STACK_TS,
    viz: "skills",
  },
  {
    path: "src/skills/ml-and-ai.py",
    route: "/skills/ml-and-ai",
    name: "ml-and-ai.py",
    lang: "python",
    kind: "code",
    title: "Machine Learning & AI",
    description:
      "Python, Scikit-learn, multi-label classification, feature engineering, model evaluation, Prophet forecasting, and LLM integration.",
    code: ML_PY,
  },
  {
    path: "src/skills/document-ai.py",
    route: "/skills/document-ai",
    name: "document-ai.py",
    lang: "python",
    kind: "code",
    title: "Document AI & OCR",
    description:
      "OCR with Tesseract, PDF and text extraction with PyMuPDF, rule-based validation, and structured extraction from unstructured text.",
    code: DOC_AI_PY,
  },
  {
    path: "src/skills/backend.ts",
    route: "/skills/backend",
    name: "backend.ts",
    lang: "typescript",
    kind: "code",
    title: "Backend & APIs",
    description:
      "Node.js, Express, FastAPI, Flask, RESTful API design, JWT and OAuth 2.0 — and how the 30% response-time win at Rivaem was actually achieved.",
    code: BACKEND_TS,
  },
  {
    path: "src/skills/databases.sql",
    route: "/skills/databases",
    name: "databases.sql",
    lang: "sql",
    kind: "code",
    title: "Databases",
    description: "PostgreSQL, MySQL, and MongoDB — chosen per problem shape.",
    code: DB_SQL,
  },
  {
    path: "src/skills/devops.sh",
    route: "/skills/devops",
    name: "devops.sh",
    lang: "bash",
    kind: "code",
    title: "Tools & Delivery",
    description:
      "Git, Docker, AWS EC2 and S3, Linux/Bash, Postman, and Agile delivery — everything between a passing test and a live URL.",
    code: DEVOPS_SH,
  },
  {
    path: "src/achievements.test.js",
    route: "/achievements",
    name: "achievements.test.js",
    lang: "javascript",
    kind: "code",
    title: "Achievements",
    description:
      "Winner of IKIGAI National Hackathon 2026, Top Performer at Hacksagon, 2nd place at Symbiosis, Hackatron finalist, and Top 5 of 200+ at Code Coalescence.",
    code: ACHIEVEMENTS_JS,
    viz: "tests",
  },
  {
    path: "CAREER.graph",
    route: "/timeline",
    name: "CAREER.graph",
    lang: "markdown",
    kind: "graph",
    title: "Career graph",
    description:
      "Krishna Dixit's career rendered as a git commit graph — ten commits, one work branch for the Rivaem contract, merged August 2026.",
    code: TIMELINE_MD,
  },
  {
    path: "contact.sh",
    route: "/contact",
    name: "contact.sh",
    lang: "bash",
    kind: "code",
    title: "Contact",
    description:
      "Get in touch with Krishna Dixit — open to SDE internships now, full-time from June 2027.",
    code: CONTACT_SH,
    viz: "contact",
  },
];

export const byRoute = new Map(files.map((f) => [f.route, f]));

export function getFile(route: string): VFile | undefined {
  return byRoute.get(route);
}

/* ── explorer tree ───────────────────────────────────────────── */

export type TreeNode =
  | { type: "dir"; name: string; path: string; children: TreeNode[] }
  | { type: "file"; name: string; path: string; route: string; lang: string }
  | {
      type: "asset";
      name: string;
      path: string;
      href: string;
      /** Set for real files served from /public rather than app routes. */
      download?: string;
    };

function insert(root: TreeNode[], segments: string[], file: VFile) {
  if (segments.length === 1) {
    root.push({
      type: "file",
      name: segments[0],
      path: file.path,
      route: file.route,
      lang: file.lang,
    });
    return;
  }
  const [head, ...rest] = segments;
  let dir = root.find((n): n is Extract<TreeNode, { type: "dir" }> =>
    n.type === "dir" && n.name === head
  );
  if (!dir) {
    dir = { type: "dir", name: head, path: head, children: [] };
    root.push(dir);
  }
  insert(dir.children, rest, file);
}

export function buildTree(): TreeNode[] {
  const root: TreeNode[] = [];
  // Directories first so src/ sits above the loose root files.
  for (const f of files.filter((f) => f.path.includes("/"))) {
    insert(root, f.path.split("/"), f);
  }
  for (const f of files.filter((f) => !f.path.includes("/"))) {
    insert(root, f.path.split("/"), f);
  }
  root.push({
    type: "asset",
    name: "resume.pdf",
    path: "resume.pdf",
    href: profile.resumePdf,
    download: profile.resumeFileName,
  });
  return root;
}
