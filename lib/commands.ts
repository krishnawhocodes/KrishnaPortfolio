import { files, getFile } from "./data/files";
import {
  achievements,
  commits,
  profile,
  projects,
  skillEdges,
  skillGroups,
} from "./data/resume";
import { THEMES, type ThemeId } from "./themes";
import type { ActivityView, PanelTab, TermLine } from "./store";

export type Effect =
  | { type: "navigate"; route: string }
  | { type: "theme"; id: ThemeId }
  | { type: "panel"; tab: PanelTab }
  | { type: "activity"; view: ActivityView }
  | { type: "reader" }
  | { type: "clear" }
  | { type: "download" };

export type CommandResult = { lines: TermLine[]; effect?: Effect };

const out = (text: string, tone?: "dim" | "accent" | "good" | "err"): TermLine => ({
  t: "out",
  text,
  tone,
});
const gap = (): TermLine => ({ t: "gap" });

export const SUGGESTED = [
  "help",
  "neofetch",
  "run medrisk --demo",
  "test",
  "git log",
  "skills --projects",
  "bench rivaem",
  "resume",
  "sudo hire-me",
];

/** Everything the palette and `help` both read from. */
export const COMMAND_HELP: { cmd: string; about: string }[] = [
  { cmd: "help", about: "this list" },
  { cmd: "whoami", about: "the short version" },
  { cmd: "neofetch", about: "system info, career edition" },
  { cmd: "ls [dir]", about: "list files" },
  { cmd: "cat <file>", about: "print a file's summary" },
  { cmd: "open <file>", about: "open it in the editor" },
  { cmd: "projects", about: "the three shipped projects" },
  { cmd: "skills [--projects]", about: "skills, and the work each shipped in" },
  { cmd: "git log", about: "career history as commits" },
  { cmd: "run medrisk --demo", about: "stream the MedRisk AI pipeline" },
  { cmd: "bench rivaem", about: "the +30% API win, measured" },
  { cmd: "test", about: "run achievements.test.js" },
  { cmd: "theme <name>", about: "gwalior-night · gwalior-day · dracula · monokai" },
  { cmd: "resume", about: "download the PDF" },
  { cmd: "reader", about: "read the résumé in the browser" },
  { cmd: "ask \"<question>\"", about: "answers grounded in this workspace" },
  { cmd: "contact", about: "how to reach me" },
  { cmd: "clear", about: "clear the terminal" },
];

function findFile(query: string) {
  const q = query.toLowerCase().replace(/^\.?\//, "");
  return (
    files.find((f) => f.name.toLowerCase() === q) ??
    files.find((f) => f.path.toLowerCase() === q) ??
    files.find((f) => f.route.toLowerCase() === "/" + q) ??
    files.find((f) => f.name.toLowerCase().startsWith(q)) ??
    files.find((f) => f.path.toLowerCase().includes(q))
  );
}

function bar(filled: number, of: number, width = 20) {
  const on = Math.max(1, Math.round((filled / of) * width));
  return "█".repeat(on) + "░".repeat(width - on);
}

export function runCommand(raw: string): CommandResult {
  const input = raw.trim();
  if (!input) return { lines: [] };

  const echo: TermLine = { t: "in", text: input };
  const [cmd, ...args] = input.split(/\s+/);
  const rest = args.join(" ");
  const c = cmd.toLowerCase();

  const wrap = (lines: TermLine[], effect?: Effect): CommandResult => ({
    lines: [echo, ...lines, gap()],
    effect,
  });

  switch (c) {
    case "help":
      return wrap([{ t: "block", block: "help" }]);

    case "whoami":
      return wrap([
        out(profile.name + " — " + profile.role + ", most recently at Rivaem Technologies."),
        out("B.Tech CSE at MITS Gwalior (8.0/10), graduating May 2027."),
        out("Three shipped projects, one production SaaS, five hackathon placements."),
        out("Seeking: SDE roles — backend and applied AI.", "accent"),
      ]);

    case "neofetch":
      return wrap([{ t: "block", block: "neofetch" }]);

    case "ls":
    case "dir": {
      const dir = rest.replace(/\/$/, "").replace(/^\.?\//, "");
      const scope = dir ? files.filter((f) => f.path.startsWith(dir)) : files;
      if (!scope.length) return wrap([out("ls: " + rest + ": no such directory", "err")]);
      if (!dir) {
        const roots = files.filter((f) => !f.path.includes("/")).map((f) => f.name);
        return wrap([
          out("src/", "accent"),
          out([...roots, "resume.pdf"].join("    ")),
          gap(),
          out(files.length + " files. Try: ls src/projects", "dim"),
        ]);
      }
      return wrap(scope.map((f) => out(f.path.padEnd(32) + f.route, undefined)));
    }

    case "cat": {
      if (!rest) return wrap([out("cat: missing operand", "err")]);
      const f = findFile(rest);
      if (!f) return wrap([out("cat: " + rest + ": no such file", "err")]);
      return wrap(
        [
          out(f.path, "accent"),
          out(f.description),
          out("open " + f.name + "  to read it in the editor", "dim"),
        ],
        { type: "navigate", route: f.route }
      );
    }

    case "open":
    case "code": {
      if (!rest) return wrap([out("open: missing file", "err")]);
      const f = findFile(rest);
      if (!f) return wrap([out("open: " + rest + ": no such file", "err")]);
      return wrap([out("Opening " + f.path, "good")], { type: "navigate", route: f.route });
    }

    case "projects":
      return wrap(
        projects.flatMap((p) => [
          out(p.name + "  —  " + p.stack.slice(0, 3).join(", "), "accent"),
          out("  " + p.tagline),
          out("  " + p.metrics.map((m) => m.v + " " + m.k).join("  ·  "), "dim"),
        ])
      );

    case "skills": {
      if (/--projects|--top|--shipped/.test(rest)) {
        return wrap([{ t: "block", block: "skills" }]);
      }
      return wrap([
        ...skillGroups.flatMap((g) => [
          out(g.label, "accent"),
          out("  " + g.items.join(" · ")),
        ]),
        out("Languages", "accent"),
        out("  Python · Java · JavaScript · TypeScript · Kotlin · SQL"),
        gap(),
        out("skills --projects  maps each one to the work it shipped in", "dim"),
      ]);
    }

    case "git": {
      if (args[0] === "log" || !args.length) {
        return wrap([{ t: "block", block: "gitlog" }], { type: "activity", view: "scm" });
      }
      if (args[0] === "status") {
        return wrap([
          out("On branch main"),
          out("Your branch is up to date with 'origin/main'."),
          gap(),
          out("nothing to commit, working tree clean", "dim"),
          out("(1 warning — see the Problems panel)", "dim"),
        ]);
      }
      return wrap([out("git: '" + args[0] + "' is not a command here. Try: git log", "err")]);
    }

    case "run": {
      if (/medrisk/i.test(rest)) {
        return wrap(
          [
            out("MedRisk AI — inference pipeline", "accent"),
            out("Sample run on one representative lab report.", "dim"),
            gap(),
            out("  ✓ extract    PyMuPDF text layer + Tesseract on scans", "good"),
            out("  ✓ normalise  units reconciled across pages", "good"),
            out("  ✓ features   10+ biomarkers engineered", "good"),
            out("  ✓ validate   values checked against reference ranges", "good"),
            out("  ✓ classify   6 disease categories · multi-label", "good"),
            gap(),
            out("  End-to-end inference stays under the 200ms budget.", "accent"),
            out("  Verified: 90%+ extraction accuracy, <200ms, 6 categories.", "dim"),
          ],
          { type: "navigate", route: "/projects/medrisk-ai" }
        );
      }
      return wrap([out("run: try 'run medrisk --demo'", "err")]);
    }

    case "bench":
      return wrap([{ t: "block", block: "bench" }], {
        type: "navigate",
        route: "/experience/rivaem",
      });

    case "test":
    case "vitest":
      return wrap([{ t: "block", block: "tests" }], { type: "panel", tab: "tests" });

    case "theme": {
      const id = rest.toLowerCase().trim();
      const match = THEMES.find((t) => t.id === id || t.label.toLowerCase() === id);
      if (!match) {
        return wrap([
          out("Available themes:", "dim"),
          ...THEMES.map((t) => out("  " + t.id.padEnd(16) + t.label)),
          out("Usage: theme gwalior-day", "dim"),
        ]);
      }
      return wrap([out("Theme → " + match.label, "good")], { type: "theme", id: match.id });
    }

    case "reader":
    case "view":
      return wrap([out("Opening the plain résumé view — no chrome.", "good")], {
        type: "reader",
      });

    case "resume":
    case "cv":
    case "download":
      return wrap(
        [
          out("Downloading " + profile.resumeFileName, "good"),
          out("One page, PDF. Type 'reader' to read it in the browser instead.", "dim"),
        ],
        { type: "download" }
      );

    case "contact":
    case "email":
      return wrap([out("Opening contact.sh", "good")], {
        type: "navigate",
        route: "/contact",
      });

    case "sudo": {
      if (/hire.?me/i.test(rest)) {
        return wrap(
          [
            out("[sudo] password for recruiter: ", "dim"),
            out("Authentication successful.", "good"),
            gap(),
            out(profile.name + " — availability", "accent"),
            out("  Internships   now"),
            out("  Full-time     June 2027, after graduation"),
            out("  Seeking       SDE roles — backend and applied AI"),
            out("  Location      Gwalior, India · open to remote and relocation"),
            gap(),
            out("Opening contact.sh", "dim"),
          ],
          { type: "navigate", route: "/contact" }
        );
      }
      return wrap([out("sudo: try 'sudo hire-me'", "dim")]);
    }

    case "vim":
    case "vi":
    case "nvim":
      return wrap([
        out("~"),
        out("~                    kd-code — vim mode"),
        out("~"),
        out('Type ":wq" to exit.', "dim"),
      ]);

    case ":wq":
    case ":q":
    case ":q!":
    case ":wq!":
      return wrap([out("Saved and quit.", "good")]);

    case "clear":
      return { lines: [], effect: { type: "clear" } };

    case "pwd":
      return wrap([out("~/krishna-dixit")]);

    case "date":
      return wrap([out(new Date().toString())]);

    case "echo":
      return wrap([out(rest)]);

    case "history":
      return wrap([out("Use ↑ and ↓ to walk back through commands.", "dim")]);

    case "ask": {
      const q = rest.replace(/^["']|["']$/g, "");
      return wrap(answer(q));
    }

    case "exit":
    case "quit":
      return wrap([
        out("Nothing to exit — this is the whole application."),
        out("The rest of the work is at " + profile.githubLabel + ".", "dim"),
      ]);

    default:
      return wrap([
        out("command not found: " + cmd, "err"),
        out("Type 'help' for the list.", "dim"),
      ]);
  }
}

/**
 * A deliberately small, fully offline `ask`. Every response is grounded in
 * the résumé data above and cites the file it came from — no model call,
 * no API key on a public URL, no bill.
 */
function answer(q: string): TermLine[] {
  const s = q.toLowerCase();
  if (!s) {
    return [
      out('Usage: ask "does he know FastAPI?"', "dim"),
      out("Answers are grounded in this workspace and cite the file they came from.", "dim"),
    ];
  }

  const hit = (...keys: string[]) => keys.some((k) => s.includes(k));

  if (hit("fastapi", "flask", "backend", "api", "node", "express"))
    return [
      out("Yes. FastAPI powers MedRisk AI's inference backend (kept under 200ms);"),
      out("Flask serves the Prophet model on Scan & Save; Node/Express was the"),
      out("production stack at Rivaem, where p95 dropped 30%."),
      out("→ src/skills/backend.ts", "accent"),
    ];
  if (hit("ml", "machine learning", "model", "sklearn", "scikit", "classif"))
    return [
      out("Scikit-learn multi-label classification across 6 disease categories on"),
      out("MedRisk AI, plus Prophet time-series forecasting on Scan & Save."),
      out("Evaluation is per-label precision/recall, not raw accuracy."),
      out("→ src/skills/ml-and-ai.py", "accent"),
    ];
  if (hit("llm", "genai", "generative", "gpt", "prompt"))
    return [
      out("LLM integration (GPT-based) is on the résumé, and applied AI is the"),
      out("specialism behind the SDE roles I am targeting. This terminal is"),
      out("deliberately rule-based — an unprotected model endpoint is a bill."),
      out("→ src/about.md", "accent"),
    ];
  if (hit("ocr", "pdf", "document", "tesseract", "pymupdf", "extract"))
    return [
      out("MedRisk AI reads multi-page lab-report PDFs: PyMuPDF for the text"),
      out("layer, Tesseract only where the page is a scan, then rule-based"),
      out("validation against reference ranges. 90%+ extraction accuracy."),
      out("→ src/skills/document-ai.py", "accent"),
    ];
  if (hit("java", "sagit", "ast"))
    return [
      out("Java, JGit and Picocli on SAGIT — AST diffing to classify what a"),
      out("commit means. F1 0.90 against a hand-labelled ground truth across"),
      out("3 repositories. Oracle Java certification."),
      out("→ src/projects/sagit.java", "accent"),
    ];
  if (hit("experience", "work", "job", "rivaem", "intern"))
    return [
      out("Lead Software Developer at Rivaem Technologies, April – August 2026."),
      out("Backend services for a production SaaS platform, +30% response time,"),
      out("4-engineer Agile team. Contract completed on schedule."),
      out("→ src/experience/rivaem.ts", "accent"),
    ];
  if (hit("available", "hire", "notice", "start", "graduat", "when"))
    return [
      out("Internships now; full-time from June 2027 after graduating MITS Gwalior."),
      out("The Rivaem contract closed in August 2026, so there is no notice period."),
      out("→ contact.sh", "accent"),
    ];
  if (hit("award", "hackathon", "win", "achievement", "ikigai"))
    return [
      out("Five placements. The headline is Winner of the IKIGAI National"),
      out("Hackathon 2026. Also Top Performer at Hacksagon, 2nd at Symbiosis,"),
      out("Hackatron finalist (top 20 nationally), and Top 5 of 200+ at MITS."),
      out("→ src/achievements.test.js", "accent"),
    ];
  if (hit("education", "college", "cgpa", "degree", "university", "mits"))
    return [
      out("B.Tech Computer Science at MITS Gwalior, CGPA 8.0/10,"),
      out("September 2023 – May 2027. Coursework includes Machine Learning,"),
      out("DSA, DBMS, OS, Software Engineering, and Computer Networks."),
      out("→ src/education.json", "accent"),
    ];
  if (hit("contact", "email", "reach", "linkedin", "github"))
    return [
      out("LinkedIn: " + profile.linkedinLabel),
      out("GitHub:   " + profile.githubLabel),
      out("The email address lives behind the contact form, not in this page's HTML."),
      out("→ contact.sh", "accent"),
    ];

  return [
    out("No grounded answer for that one — this is a rule-based index, not a model."),
    out("Try asking about: projects, backend, ML, OCR, availability, or awards."),
    out("Or press Ctrl+Shift+F to search every file.", "dim"),
  ];
}

/** Used by the `help` block renderer. */
export const HELP_BLOCK = COMMAND_HELP;

export const TERM_STATS = {
  files: files.length,
  commits: commits.length,
  achievements: achievements.length,
  projects: projects.length,
};

/** Résumé order, used to break ties without inventing a competence ranking. */
const RESUME_ORDER: string[] = [
  ...skillGroups.flatMap((g) => [...g.items]),
  "Python",
  "Java",
  "JavaScript",
  "TypeScript",
  "Kotlin",
  "SQL",
];

function resumeRank(skill: string) {
  const i = RESUME_ORDER.findIndex(
    (s) => s === skill || s.toLowerCase().includes(skill.toLowerCase())
  );
  return i === -1 ? RESUME_ORDER.length : i;
}

/**
 * Coverage, not competence. This counts how many shipped projects each skill
 * actually appears in — a fact a reader can check against the project files —
 * rather than a self-assigned percentage nobody can verify. Ties fall back to
 * the order the résumé itself lists them in.
 */
export function skillChart(limit = 8) {
  const counts = new Map<string, string[]>();
  for (const { skill, project } of skillEdges) {
    counts.set(skill, [...(counts.get(skill) ?? []), project]);
  }
  const max = Math.max(...[...counts.values()].map((v) => v.length));

  return [...counts.entries()]
    .sort(
      (a, b) =>
        b[1].length - a[1].length ||
        resumeRank(a[0]) - resumeRank(b[0]) ||
        a[0].localeCompare(b[0])
    )
    .slice(0, limit)
    .map(([label, projects]) => ({
      label,
      count: projects.length,
      projects,
      bar: bar(projects.length, max),
    }));
}

export { getFile };
