"use client";

import { useEffect, useRef, useState } from "react";

import { runCommand, skillChart, SUGGESTED, COMMAND_HELP } from "@/lib/commands";
import { achievements, commits, education, experience, profile } from "@/lib/data/resume";
import { downloadResume } from "@/lib/download";
import { useIde, type TermLine } from "@/lib/store";
import type { ThemeId } from "@/lib/themes";

const ASCII = [
  "   ██╗  ██╗██████╗ ",
  "   ██║ ██╔╝██╔══██╗",
  "   █████╔╝ ██║  ██║",
  "   ██╔═██╗ ██║  ██║",
  "   ██║  ██╗██████╔╝",
  "   ╚═╝  ╚═╝╚═════╝ ",
];

function uptime() {
  const start = new Date(profile.startedAt).getTime();
  const months = Math.floor((Date.now() - start) / (1000 * 60 * 60 * 24 * 30.44));
  return Math.floor(months / 12) + " yrs " + (months % 12) + " mos";
}

export default function Terminal({ onNavigate }: { onNavigate: (r: string) => void }) {
  const lines = useIde((s) => s.lines);
  const history = useIde((s) => s.history);
  const pushLines = useIde((s) => s.pushLines);
  const pushHistory = useIde((s) => s.pushHistory);
  const clearTerm = useIde((s) => s.clearTerm);
  const setTheme = useIde((s) => s.setTheme);
  const setPanelTab = useIde((s) => s.setPanelTab);
  const setActivity = useIde((s) => s.setActivity);

  const [value, setValue] = useState("");
  const [histIdx, setHistIdx] = useState(-1);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  const submit = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    const { lines: next, effect } = runCommand(text);
    pushHistory(text);
    setHistIdx(-1);
    setValue("");

    if (effect?.type === "clear") {
      clearTerm();
      return;
    }
    pushLines(next);

    switch (effect?.type) {
      case "navigate":
        onNavigate(effect.route);
        break;
      case "reader":
        onNavigate("/resume");
        break;
      case "download":
        downloadResume();
        break;
      case "theme":
        setTheme(effect.id as ThemeId);
        break;
      case "panel":
        setPanelTab(effect.tab);
        break;
      case "activity":
        setActivity(effect.view);
        break;
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      submit(value);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const i = histIdx < 0 ? history.length - 1 : Math.max(0, histIdx - 1);
      if (history[i] !== undefined) {
        setHistIdx(i);
        setValue(history[i]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx < 0) return;
      const i = histIdx + 1;
      if (i >= history.length) {
        setHistIdx(-1);
        setValue("");
      } else {
        setHistIdx(i);
        setValue(history[i]);
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      clearTerm();
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100%" }}>
      <div
        className="term"
        onClick={(e) => {
          if (window.getSelection()?.toString()) return;
          if ((e.target as HTMLElement).tagName !== "BUTTON") inputRef.current?.focus();
        }}
        style={{ flex: 1 }}
      >
        {lines.map((l, i) => (
          <Line key={i} line={l} />
        ))}

        <div className="term-input">
          <span className="term-prompt">
            <span className="p-path">~/krishna-dixit</span> <span className="p-arrow">❯</span>
          </span>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal input"
            placeholder="type a command…"
          />
        </div>
        <div ref={endRef} />
      </div>

      <div className="term-chips">
        {SUGGESTED.map((c) => (
          <button key={c} className="term-chip" onClick={() => submit(c)}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ── line + block rendering ───────────────────────────────────── */

function Line({ line }: { line: TermLine }) {
  if (line.t === "gap") return <div style={{ height: 8 }} />;

  if (line.t === "in") {
    return (
      <div className="term-line">
        <span className="term-prompt">
          <span className="p-path">~/krishna-dixit</span> <span className="p-arrow">❯</span>
        </span>{" "}
        {line.text}
      </div>
    );
  }

  if (line.t === "out") {
    const cls =
      line.tone === "dim"
        ? "term-dim"
        : line.tone === "accent"
          ? "term-accent"
          : line.tone === "good"
            ? "term-good"
            : line.tone === "err"
              ? "term-err"
              : "";
    return <div className={"term-line " + cls}>{line.text || " "}</div>;
  }

  switch (line.block) {
    case "neofetch":
      return <Neofetch />;
    case "help":
      return <Help />;
    case "skills":
      return <SkillBars />;
    case "tests":
      return <TestRun />;
    case "gitlog":
      return <GitLog />;
    case "bench":
      return <Bench />;
  }
}

function Neofetch() {
  const row = (k: string, v: React.ReactNode) => (
    <div key={k}>
      <span style={{ color: "var(--info)", whiteSpace: "pre" }}>{k.padEnd(9)}</span>
      <span className="term-dim">: </span>
      {v}
    </div>
  );

  return (
    <div style={{ display: "flex", gap: 24, flexWrap: "wrap", padding: "6px 0 4px" }}>
      <pre
        style={{
          margin: 0,
          color: "var(--accent)",
          fontSize: 11,
          lineHeight: 1.32,
          fontFamily: "inherit",
        }}
        aria-hidden="true"
      >
        {ASCII.join("\n")}
      </pre>
      <div style={{ fontSize: 12, lineHeight: 1.8, minWidth: 0 }}>
        <div>
          <span className="term-accent">krishna</span>
          <span className="term-dim">@</span>
          <span className="term-accent">gwalior</span>
        </div>
        <div className="term-dim">─────────────────────────────────</div>
        {row("Role", <>Lead SWE · Rivaem <span className="term-dim">(Apr–Aug 2026)</span></>)}
        {row("Seeking", "SDE roles · backend and applied AI")}
        {row(
          "Uptime",
          <>
            {uptime()} <span className="term-dim">(since Sep 2023)</span>
          </>
        )}
        {row(
          "CGPA",
          <>
            <span className="term-err">{education.cgpa}</span> / {education.cgpaScale} ·{" "}
            {education.short}
          </>
        )}
        {row("Shipped", <><span className="term-err">3</span> projects · <span className="term-err">1</span> production SaaS</>)}
        {row(
          "Trophies",
          <>
            <span className="term-err">{achievements.length}</span>{" "}
            <span className="term-dim">— incl.</span>{" "}
            <span className="term-good">IKIGAI National · Winner</span>
          </>
        )}
        {row("Stack", "Python · TypeScript · FastAPI · Next.js")}
        <div style={{ display: "flex", gap: 4, marginTop: 7 }} aria-hidden="true">
          {["#b085f5", "#7fbf9b", "#f2a03d", "#f27d72", "#5fb8c4", "#6fa8dc"].map((c) => (
            <span key={c} style={{ width: 26, height: 11, background: c, borderRadius: 2 }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Help() {
  return (
    <div style={{ padding: "4px 0" }}>
      {COMMAND_HELP.map((h) => (
        <div key={h.cmd} style={{ display: "flex", gap: 12 }}>
          <span className="term-accent" style={{ minWidth: 168, display: "inline-block" }}>
            {h.cmd}
          </span>
          <span className="term-dim">{h.about}</span>
        </div>
      ))}
      <div style={{ height: 8 }} />
      <div className="term-dim">
        Ctrl K command palette · Ctrl P files · Ctrl Shift F search · Ctrl ` panel
      </div>
    </div>
  );
}

function SkillBars() {
  return (
    <div style={{ padding: "4px 0" }}>
      <div className="term-dim" style={{ marginBottom: 4 }}>
        Coverage across shipped work — how many projects each skill appears in,
        not a self-assessed score.
      </div>
      {skillChart().map((s) => (
        <div key={s.label} style={{ display: "flex", gap: 12 }}>
          <span style={{ minWidth: 108, display: "inline-block", color: "var(--txt)" }}>
            {s.label}
          </span>
          <span className="term-accent">{s.bar}</span>
          <span className="term-dim">{s.projects.join(", ")}</span>
        </div>
      ))}
    </div>
  );
}

function TestRun() {
  const total = achievements.reduce((a, b) => a + b.ms, 0);
  return (
    <div style={{ padding: "4px 0" }}>
      <div className="term-dim">PASS src/achievements.test.js</div>
      {achievements.map((a) => (
        <div key={a.id} style={{ display: "flex", gap: 9 }}>
          <span className="term-good">✓</span>
          <span>{a.title}</span>
          <span className="term-dim" style={{ marginLeft: "auto" }}>
            {a.ms}ms
          </span>
        </div>
      ))}
      <div style={{ height: 6 }} />
      <div>
        <span className="term-good">Tests: {achievements.length} passed</span>
        <span className="term-dim">, {achievements.length} total</span>
        <span className="term-dim">   Time: {(total / 1000).toFixed(2)}s</span>
      </div>
    </div>
  );
}

function GitLog() {
  return (
    <div style={{ padding: "4px 0" }}>
      {commits.map((c) => (
        <div key={c.sha} style={{ display: "flex", gap: 10 }}>
          <span style={{ color: c.lane === "work" ? "var(--accent)" : "var(--faint)" }}>
            {c.lane === "work" ? "│ ●" : "●  "}
          </span>
          <span className="term-accent" style={{ minWidth: 62 }}>
            {c.sha}
          </span>
          <span className="term-dim" style={{ minWidth: 68 }}>
            {c.date}
          </span>
          <span>{c.title}</span>
        </div>
      ))}
      <div className="term-dim" style={{ marginTop: 6 }}>
        Source Control is open in the sidebar. Open the full graph at /timeline.
      </div>
    </div>
  );
}

function Bench() {
  const b = experience[0].benchmark;
  const rows = [
    { label: "baseline", idx: b.baselineIndex, color: "var(--err)" },
    { label: "after", idx: b.afterIndex, color: "var(--good)" },
  ];
  return (
    <div style={{ padding: "4px 0" }}>
      <div className="term-dim">rivaem · {b.label} (indexed, baseline = 100)</div>
      {rows.map((r) => (
        <div key={r.label} style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <span style={{ minWidth: 72, color: "var(--txt)" }}>{r.label}</span>
          <span style={{ color: r.color }}>{"█".repeat(Math.round(r.idx / 4))}</span>
          <span className="term-dim">{r.idx}</span>
        </div>
      ))}
      <div className="term-accent" style={{ marginTop: 4 }}>
        −{b.deltaPct}% — fewer round trips, covering indexes on the hottest filters, and
        report generation moved off the request path.
      </div>
      <div className="term-dim">
        Indexed rather than absolute: the platform&apos;s latency figures are the
        client&apos;s, under NDA. The reduction is the measured result.
      </div>
    </div>
  );
}
