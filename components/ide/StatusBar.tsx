"use client";

import Link from "next/link";

import type { VFile } from "@/lib/data/files";
import { problems, profile } from "@/lib/data/resume";
import { useIde } from "@/lib/store";
import { THEMES } from "@/lib/themes";
import { BranchIcon, SparkIcon, TerminalIcon } from "@/components/icons";

const LANG_LABEL: Record<string, string> = {
  typescript: "TypeScript",
  tsx: "TypeScript JSX",
  javascript: "JavaScript",
  python: "Python",
  java: "Java",
  json: "JSON",
  sql: "SQL",
  bash: "Shell Script",
  markdown: "Markdown",
};

export default function StatusBar({ file }: { file?: VFile }) {
  const theme = useIde((s) => s.theme);
  const setTheme = useIde((s) => s.setTheme);
  const panelOpen = useIde((s) => s.panelOpen);
  const setPanel = useIde((s) => s.setPanel);
  const setActivity = useIde((s) => s.setActivity);

  const warnings = problems.filter((p) => p.severity === "warning").length;
  const lines = file ? file.code.split("\n").length : 0;

  const cycleTheme = () => {
    const i = THEMES.findIndex((t) => t.id === theme);
    setTheme(THEMES[(i + 1) % THEMES.length].id);
  };

  return (
    <footer className="statusbar">
      <button className="sb-item sb-accent" onClick={() => setActivity("scm")}>
        <BranchIcon width={12} height={12} />
        main
      </button>

      <button className="sb-item" onClick={() => setPanel(true)}>
        <span>⊗ 0</span>
        <span style={{ color: "var(--warn)" }}>⚠ {warnings}</span>
      </button>

      <span className="sb-item sb-hide-sm">{profile.locationShort}</span>

      <span className="sb-spacer" />

      {file && (
        <span className="sb-item sb-hide-sm">
          {lines} lines
        </span>
      )}

      <button
        className="sb-item sb-hide-sm"
        onClick={() => setPanel(!panelOpen)}
        title="Toggle panel (Ctrl `)"
      >
        <TerminalIcon width={12} height={12} />
      </button>

      <button className="sb-item" onClick={cycleTheme} title="Cycle theme">
        {THEMES.find((t) => t.id === theme)?.label ?? "Theme"}
      </button>

      {file && (
        <span className="sb-item sb-hide-sm">{LANG_LABEL[file.lang] ?? file.lang}</span>
      )}

      <Link className="sb-item sb-hire" href="/contact">
        <SparkIcon width={12} height={12} />
        Open to work
      </Link>
    </footer>
  );
}
