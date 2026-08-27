"use client";

import { usePathname } from "next/navigation";

import { getFile } from "@/lib/data/files";
import { achievements, problems } from "@/lib/data/resume";
import { useIde, type PanelTab } from "@/lib/store";
import { CheckIcon, CloseIcon, InfoIcon, TerminalIcon, WarnIcon } from "@/components/icons";

import Terminal from "./Terminal";

const TABS: { id: PanelTab; label: string; count?: number }[] = [
  { id: "terminal", label: "Terminal" },
  { id: "problems", label: "Problems", count: problems.length },
  { id: "output", label: "Output" },
  { id: "tests", label: "Tests", count: achievements.length },
];

export default function PanelDock({
  height,
  onNavigate,
}: {
  height: number;
  onNavigate: (route: string) => void;
}) {
  const open = useIde((s) => s.panelOpen);
  const tab = useIde((s) => s.panelTab);
  const setPanel = useIde((s) => s.setPanel);
  const setPanelTab = useIde((s) => s.setPanelTab);

  if (!open) {
    return (
      <button
        className="ptab"
        onClick={() => setPanel(true)}
        style={{
          borderTop: "1px solid var(--line)",
          background: "var(--panel)",
          justifyContent: "flex-start",
          height: 30,
          width: "100%",
        }}
      >
        <TerminalIcon width={13} height={13} />
        Terminal
        <span className="ct">Ctrl `</span>
      </button>
    );
  }

  return (
    <section className="panel" data-open="true" style={{ height }} aria-label="Panel">
      <div className="panel-head" role="tablist" aria-label="Panel views">
        {TABS.map((t) => (
          <button
            key={t.id}
            className="ptab"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setPanelTab(t.id)}
          >
            {t.label}
            {t.count !== undefined && <span className="ct">{t.count}</span>}
          </button>
        ))}
        <div className="panel-actions">
          <button
            className="tab-action"
            onClick={() => setPanel(false)}
            aria-label="Close panel"
            title="Close panel (Ctrl `)"
          >
            <CloseIcon />
          </button>
        </div>
      </div>

      <div className="panel-body">
        {tab === "terminal" && <Terminal onNavigate={onNavigate} />}
        {tab === "problems" && <Problems />}
        {tab === "output" && <Output />}
        {tab === "tests" && <Tests />}
      </div>
    </section>
  );
}

function Problems() {
  const errors = 0;
  const warnings = problems.filter((p) => p.severity === "warning").length;
  const infos = problems.length - warnings;

  return (
    <div className="plist">
      {problems.map((p) => (
        <div key={p.message} className="prow">
          <span className="pico">
            {p.severity === "warning" ? (
              <WarnIcon width={14} height={14} style={{ color: "var(--warn)" }} />
            ) : (
              <InfoIcon width={14} height={14} style={{ color: "var(--info)" }} />
            )}
          </span>
          <span>{p.message}</span>
          <span className="ploc">
            {p.file}:{p.line}
          </span>
        </div>
      ))}
      <div className="psum">
        {errors} errors · {warnings} warning · {infos} info — the warning is a graduation
        date, not a defect.
      </div>
    </div>
  );
}

function Output() {
  const pathname = usePathname();
  const file = getFile(pathname);

  return (
    <div className="plist">
      <div className="prow" style={{ color: "var(--dim)" }}>
        [build] kd-code — static export, 16 routes prerendered
      </div>
      <div className="prow" style={{ color: "var(--good)" }}>
        [ready] compiled successfully
      </div>
      {file && (
        <>
          <div className="prow" style={{ color: "var(--dim)" }}>
            [open] {file.path} · {file.lang} · {file.code.split("\n").length} lines
          </div>
          <div className="prow" style={{ color: "var(--dim)" }}>
            [meta] {file.description}
          </div>
        </>
      )}
      <div className="psum">
        Statically prerendered — every route above is real HTML, so the résumé is
        readable with JavaScript disabled and indexable by search engines.
      </div>
    </div>
  );
}

function Tests() {
  const total = achievements.reduce((a, b) => a + b.ms, 0);
  return (
    <div className="plist">
      <div className="prow" style={{ color: "var(--dim)" }}>
        PASS src/achievements.test.js
      </div>
      {achievements.map((a) => (
        <div key={a.id} className="prow">
          <span className="pico">
            <CheckIcon width={13} height={13} style={{ color: "var(--good)" }} />
          </span>
          <span>
            <span style={{ color: "var(--txt)" }}>{a.title}</span>
            <span style={{ color: "var(--dim)" }}> — {a.org}, {a.when}</span>
          </span>
          <span className="ploc">{a.ms}ms</span>
        </div>
      ))}
      <div className="psum">
        <span style={{ color: "var(--good)" }}>
          Tests: {achievements.length} passed
        </span>
        , {achievements.length} total · Time {(total / 1000).toFixed(2)}s
      </div>
    </div>
  );
}
