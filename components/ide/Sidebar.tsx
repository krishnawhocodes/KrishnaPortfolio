"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { buildTree, files, type TreeNode } from "@/lib/data/files";
import { certifications, commits, problems, profile } from "@/lib/data/resume";
import { useIde } from "@/lib/store";
import {
  CheckIcon,
  DownloadIcon,
  FileBadge,
  InfoIcon,
  PlayIcon,
  WarnIcon,
} from "@/components/icons";

const TREE = buildTree();

const TITLES: Record<string, string> = {
  explorer: "Explorer",
  search: "Search",
  scm: "Source Control",
  run: "Run and Debug",
  extensions: "Extensions",
};

export default function Sidebar() {
  const activity = useIde((s) => s.activity);

  return (
    <aside className="sidebar" aria-label={TITLES[activity]}>
      <div className="side-head">
        <span>{TITLES[activity]}</span>
        {activity === "explorer" && <span style={{ color: "var(--faint)" }}>{files.length}</span>}
      </div>
      <div className="side-body">
        {activity === "explorer" && <Explorer />}
        {activity === "search" && <SearchView />}
        {activity === "scm" && <SourceControl />}
        {activity === "run" && <RunDebug />}
        {activity === "extensions" && <Extensions />}
      </div>
    </aside>
  );
}

/* ── explorer ─────────────────────────────────────────────────── */

function Explorer() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const setSidebar = useIde((s) => s.setSidebar);

  const closeOnMobile = () => {
    if (window.matchMedia("(max-width: 900px)").matches) setSidebar(false);
  };

  const render = (nodes: TreeNode[], depth: number): React.ReactNode =>
    nodes.map((n) => {
      const pad = { paddingLeft: 8 + depth * 13 };

      if (n.type === "dir") {
        const open = !collapsed[n.path + depth];
        return (
          <div key={n.path + depth}>
            <button
              className="tree-row"
              style={pad}
              onClick={() => setCollapsed((c) => ({ ...c, [n.path + depth]: open }))}
              aria-expanded={open}
            >
              <span className="caret" data-open={open} aria-hidden="true">
                ▾
              </span>
              <span aria-hidden="true">📁</span>
              {n.name}
            </button>
            {open && render(n.children, depth + 1)}
          </div>
        );
      }

      if (n.type === "asset") {
        // A real file from /public — a plain anchor, so it downloads even
        // with JavaScript disabled.
        return (
          <a
            key={n.path}
            href={n.href}
            download={n.download}
            className="tree-row is-file"
            style={pad}
            onClick={closeOnMobile}
          >
            <span className="caret" />
            <span className="ficon" style={{ color: "var(--err)" }} aria-hidden="true">
              ▤
            </span>
            {n.name}
            <DownloadIcon
              width={12}
              height={12}
              style={{ marginLeft: "auto", color: "var(--faint)", flexShrink: 0 }}
            />
          </a>
        );
      }

      return (
        <Link
          key={n.path}
          href={n.route}
          className="tree-row is-file"
          style={pad}
          aria-current={pathname === n.route ? "page" : undefined}
          onClick={closeOnMobile}
        >
          <span className="caret" />
          <FileBadge lang={n.lang} />
          {n.name}
        </Link>
      );
    });

  return <div className="tree">{render(TREE, 0)}</div>;
}

/* ── search ───────────────────────────────────────────────────── */

type Hit = { route: string; path: string; line: number; text: string };

function SearchView() {
  const [q, setQ] = useState("");
  const setSidebar = useIde((s) => s.setSidebar);

  const hits = useMemo<Hit[]>(() => {
    const term = q.trim().toLowerCase();
    if (term.length < 2) return [];
    const found: Hit[] = [];
    for (const f of files) {
      f.code.split("\n").forEach((line, i) => {
        if (found.length < 60 && line.toLowerCase().includes(term)) {
          found.push({ route: f.route, path: f.path, line: i + 1, text: line.trim() });
        }
      });
    }
    return found;
  }, [q]);

  const grouped = useMemo(() => {
    const m = new Map<string, Hit[]>();
    for (const h of hits) {
      const list = m.get(h.path) ?? [];
      list.push(h);
      m.set(h.path, list);
    }
    return [...m.entries()];
  }, [hits]);

  return (
    <div>
      <div style={{ padding: "0 12px 10px" }}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search all files"
          aria-label="Search all files"
          style={{
            width: "100%",
            background: "var(--bg)",
            border: "1px solid var(--line)",
            borderRadius: 6,
            padding: "7px 10px",
            color: "var(--txt)",
            fontFamily: "var(--font-mono), monospace",
            fontSize: 12.5,
            outline: "none",
          }}
        />
      </div>

      {q.trim().length < 2 ? (
        <p className="side-note">
          Type at least two characters. Try <code>FastAPI</code>, <code>Prophet</code>, or{" "}
          <code>OCR</code> — this searches every file in the workspace.
        </p>
      ) : hits.length === 0 ? (
        <p className="side-note">No results for “{q}”.</p>
      ) : (
        <>
          <p className="side-note" style={{ paddingBottom: 6 }}>
            {hits.length} result{hits.length === 1 ? "" : "s"} in {grouped.length} file
            {grouped.length === 1 ? "" : "s"}
          </p>
          {grouped.map(([path, list]) => (
            <div key={path} style={{ marginBottom: 4 }}>
              <div
                style={{
                  padding: "5px 14px",
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: 11,
                  color: "var(--dim)",
                }}
              >
                {path}
              </div>
              {list.map((h) => (
                <Link
                  key={h.line}
                  href={h.route}
                  className="tree-row"
                  style={{ paddingLeft: 22, alignItems: "flex-start" }}
                  onClick={() => {
                    if (window.matchMedia("(max-width: 900px)").matches) setSidebar(false);
                  }}
                >
                  <span style={{ color: "var(--faint)", flexShrink: 0, minWidth: 22 }}>
                    {h.line}
                  </span>
                  <span
                    style={{
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {h.text.slice(0, 60)}
                  </span>
                </Link>
              ))}
            </div>
          ))}
        </>
      )}
    </div>
  );
}

/* ── source control ───────────────────────────────────────────── */

function SourceControl() {
  return (
    <div>
      <p className="side-note">
        Ten commits on <code>main</code>, one <code>work</code> branch for the Rivaem
        contract — merged August 2026.
      </p>
      <Link
        href="/timeline"
        className="btn"
        style={{ margin: "0 12px 12px", height: 32, fontSize: 12.5 }}
      >
        Open career graph
      </Link>
      {commits.map((c) => (
        <Link key={c.sha} href={c.route ?? "/timeline"} className="side-item">
          <div
            style={{
              display: "flex",
              gap: 8,
              alignItems: "baseline",
              fontFamily: "var(--font-mono), monospace",
              fontSize: 10.5,
              color: "var(--faint)",
            }}
          >
            <span style={{ color: c.kind === "tag" ? "var(--accent)" : "var(--faint)" }}>
              {c.sha}
            </span>
            <span>{c.date}</span>
            {c.badge && (
              <span
                style={{
                  marginLeft: "auto",
                  color: "var(--accent)",
                  border: "1px solid var(--accent)",
                  borderRadius: 3,
                  padding: "0 4px",
                }}
              >
                {c.badge}
              </span>
            )}
          </div>
          <div style={{ fontSize: 12.5, color: "var(--txt)", marginTop: 3 }}>{c.title}</div>
        </Link>
      ))}
    </div>
  );
}

/* ── run and debug ────────────────────────────────────────────── */

function RunDebug() {
  const router = useRouter();
  const openPanel = useIde((s) => s.openPanel);
  const pushLines = useIde((s) => s.pushLines);

  const run = (label: string, route: string, block: "tests" | "bench") => {
    pushLines([{ t: "in", text: label }, { t: "block", block }, { t: "gap" }]);
    openPanel(block === "tests" ? "tests" : "terminal");
    router.push(route);
  };

  return (
    <div>
      <p className="side-note">Launch configurations. Each one runs for real.</p>

      <button
        className="side-item"
        onClick={() => run("test", "/achievements", "tests")}
        style={{ display: "flex", alignItems: "center", gap: 10 }}
      >
        <PlayIcon width={14} height={14} style={{ color: "var(--good)" }} />
        <span>
          <span style={{ display: "block", fontSize: 13, color: "var(--txt)" }}>
            achievements.test.js
          </span>
          <span style={{ fontSize: 11.5, color: "var(--dim)" }}>5 tests, all passing</span>
        </span>
      </button>

      <button
        className="side-item"
        onClick={() => run("bench rivaem", "/experience/rivaem", "bench")}
        style={{ display: "flex", alignItems: "center", gap: 10 }}
      >
        <PlayIcon width={14} height={14} style={{ color: "var(--accent)" }} />
        <span>
          <span style={{ display: "block", fontSize: 13, color: "var(--txt)" }}>
            bench: rivaem api
          </span>
          <span style={{ fontSize: 11.5, color: "var(--dim)" }}>p95 before vs after</span>
        </span>
      </button>

      <div className="side-head" style={{ marginTop: 12 }}>
        Watch
      </div>
      <div style={{ padding: "0 14px 12px", fontFamily: "var(--font-mono), monospace", fontSize: 12 }}>
        {[
          ["role", `"${profile.role}"`],
          ["cgpa", "8.0"],
          ["projectsShipped", "3"],
          ["hackathonWins", "1"],
          ["openToWork", "true"],
        ].map(([k, v]) => (
          <div key={k} style={{ display: "flex", gap: 8, padding: "3px 0" }}>
            <span style={{ color: "var(--info)" }}>{k}</span>
            <span style={{ color: "var(--faint)" }}>:</span>
            <span style={{ color: v.startsWith('"') ? "var(--good)" : "var(--err)" }}>{v}</span>
          </div>
        ))}
      </div>

      <div className="side-head">Problems</div>
      {problems.map((p) => (
        <div key={p.message} className="prow">
          <span className="pico">
            {p.severity === "warning" ? (
              <WarnIcon width={13} height={13} style={{ color: "var(--warn)" }} />
            ) : (
              <InfoIcon width={13} height={13} style={{ color: "var(--info)" }} />
            )}
          </span>
          <span style={{ fontSize: 11.5, lineHeight: 1.5 }}>{p.message}</span>
        </div>
      ))}
    </div>
  );
}

/* ── extensions ───────────────────────────────────────────────── */

function Extensions() {
  return (
    <div>
      <p className="side-note">Certifications, installed.</p>
      {certifications.map((c) => (
        <div key={c.id} className="side-item">
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                width: 30,
                height: 30,
                borderRadius: 7,
                background: "var(--accent-wash)",
                border: "1px solid var(--line)",
                display: "grid",
                placeItems: "center",
                color: "var(--accent)",
                fontFamily: "var(--font-mono), monospace",
                fontSize: 12,
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              {c.publisher[0]}
            </span>
            <span style={{ minWidth: 0 }}>
              <span style={{ display: "block", fontSize: 13, color: "var(--txt)" }}>
                {c.name}
              </span>
              <span style={{ fontSize: 11.5, color: "var(--dim)" }}>{c.publisher}</span>
            </span>
            <span
              style={{
                marginLeft: "auto",
                display: "flex",
                alignItems: "center",
                gap: 4,
                fontSize: 10.5,
                color: "var(--good)",
                fontFamily: "var(--font-mono), monospace",
                flexShrink: 0,
              }}
            >
              <CheckIcon width={11} height={11} />
              Installed
            </span>
          </div>
          <p style={{ fontSize: 11.5, color: "var(--dim)", margin: "8px 0 0", lineHeight: 1.55 }}>
            {c.blurb}
          </p>
        </div>
      ))}
    </div>
  );
}
