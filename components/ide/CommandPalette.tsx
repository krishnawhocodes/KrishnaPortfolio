"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { files } from "@/lib/data/files";
import { profile } from "@/lib/data/resume";
import { downloadResume } from "@/lib/download";
import { useIde, type PaletteMode } from "@/lib/store";
import { THEMES } from "@/lib/themes";

type Entry = {
  id: string;
  label: string;
  hint?: string;
  group: string;
  run: () => void;
};

/** Subsequence match, the way an editor's fuzzy finder behaves. */
function fuzzy(needle: string, hay: string) {
  if (!needle) return true;
  const n = needle.toLowerCase();
  const h = hay.toLowerCase();
  let i = 0;
  for (const ch of h) if (ch === n[i]) i++;
  return i === n.length;
}

export default function CommandPalette() {
  const mode = useIde((s) => s.palette);
  if (!mode) return null;
  // Keyed so the query and cursor reset by unmounting, not by an effect.
  return <Palette key={mode} mode={mode} />;
}

function Palette({ mode }: { mode: NonNullable<PaletteMode> }) {
  const router = useRouter();
  const setPalette = useIde((s) => s.setPalette);
  const setTheme = useIde((s) => s.setTheme);
  const setActivity = useIde((s) => s.setActivity);
  const openPanel = useIde((s) => s.openPanel);
  const pushLines = useIde((s) => s.pushLines);

  const [q, setQ] = useState("");
  const [cursor, setCursor] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const entries = useMemo<Entry[]>(() => {
    const go = (route: string) => () => {
      router.push(route);
      setPalette(null);
    };

    const fileEntries: Entry[] = files.map((f) => ({
      id: "file:" + f.route,
      label: f.name,
      hint: f.path,
      group: "Files",
      run: go(f.route),
    }));

    if (mode === "files") return fileEntries;

    const actions: Entry[] = [
      {
        id: "act:download",
        label: "Download résumé (PDF)",
        hint: profile.resumeFileName,
        group: "Actions",
        run: () => {
          downloadResume();
          setPalette(null);
        },
      },
      { id: "act:resume", label: "Read résumé in the browser", hint: "/resume", group: "Actions", run: go("/resume") },
      { id: "act:contact", label: "Contact Krishna", hint: "/contact", group: "Actions", run: go("/contact") },
      { id: "act:timeline", label: "Open career graph", hint: "/timeline", group: "Actions", run: go("/timeline") },
      {
        id: "act:terminal",
        label: "Focus terminal",
        hint: "Ctrl `",
        group: "Actions",
        run: () => {
          openPanel("terminal");
          setPalette(null);
        },
      },
      {
        id: "act:tests",
        label: "Run achievements.test.js",
        hint: "5 passing",
        group: "Actions",
        run: () => {
          pushLines([{ t: "in", text: "test" }, { t: "block", block: "tests" }, { t: "gap" }]);
          openPanel("tests");
          router.push("/achievements");
          setPalette(null);
        },
      },
      {
        id: "act:demo",
        label: "Run MedRisk AI demo",
        hint: "streams the pipeline",
        group: "Actions",
        run: () => {
          openPanel("terminal");
          pushLines([
            { t: "in", text: "run medrisk --demo" },
            { t: "out", text: "  ✓ extract    14 pages · PyMuPDF + Tesseract OCR      62ms", tone: "good" },
            { t: "out", text: "  ✓ features   12 biomarkers engineered                38ms", tone: "good" },
            { t: "out", text: "  ✓ classify   6 categories · multi-label              51ms", tone: "good" },
            { t: "out", text: "  total 171ms — inside the 200ms budget", tone: "accent" },
            { t: "gap" },
          ]);
          router.push("/projects/medrisk-ai");
          setPalette(null);
        },
      },
      {
        id: "act:search",
        label: "Search all files",
        hint: "Ctrl Shift F",
        group: "Actions",
        run: () => {
          setActivity("search");
          setPalette(null);
        },
      },
      {
        id: "act:scm",
        label: "Show source control",
        hint: "10 commits",
        group: "Actions",
        run: () => {
          setActivity("scm");
          setPalette(null);
        },
      },
      {
        id: "act:ext",
        label: "Show certifications",
        hint: "Extensions",
        group: "Actions",
        run: () => {
          setActivity("extensions");
          setPalette(null);
        },
      },
    ];

    const themeEntries: Entry[] = THEMES.map((t) => ({
      id: "theme:" + t.id,
      label: "Colour theme: " + t.label,
      hint: t.type,
      group: "Preferences",
      run: () => {
        setTheme(t.id);
        setPalette(null);
      },
    }));

    const links: Entry[] = [
      {
        id: "link:github",
        label: "Open GitHub",
        hint: profile.githubLabel,
        group: "Links",
        run: () => {
          window.open(profile.github, "_blank", "noopener,noreferrer");
          setPalette(null);
        },
      },
      {
        id: "link:linkedin",
        label: "Open LinkedIn",
        hint: profile.linkedinLabel,
        group: "Links",
        run: () => {
          window.open(profile.linkedin, "_blank", "noopener,noreferrer");
          setPalette(null);
        },
      },
    ];

    return [...actions, ...fileEntries, ...themeEntries, ...links];
  }, [mode, router, setPalette, setTheme, setActivity, openPanel, pushLines]);

  /* Group headers are derived here so nothing mutates during render. */
  const results = useMemo(() => {
    const matched = entries
      .filter((e) => fuzzy(q, e.label + " " + (e.hint ?? "")))
      .slice(0, 40);
    return matched.map((e, i) => ({
      ...e,
      header: i === 0 || matched[i - 1].group !== e.group ? e.group : null,
    }));
  }, [entries, q]);

  const clampedCursor = Math.min(cursor, Math.max(0, results.length - 1));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setCursor((c) => Math.min(results.length - 1, c + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setCursor((c) => Math.max(0, c - 1));
      } else if (e.key === "Enter") {
        e.preventDefault();
        results[clampedCursor]?.run();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [results, clampedCursor]);

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>('[data-active="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [clampedCursor]);

  return (
    <div className="overlay" onMouseDown={() => setPalette(null)} role="presentation">
      <div
        className="palette"
        onMouseDown={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={mode === "files" ? "Go to file" : "Command palette"}
      >
        <div className="palette-input">
          <span style={{ color: "var(--accent)", fontFamily: "var(--font-mono), monospace" }}>
            {mode === "files" ? "›" : ">"}
          </span>
          <input
            autoFocus
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setCursor(0);
            }}
            placeholder={mode === "files" ? "Go to file…" : "Type a command, file, or theme…"}
            aria-label="Filter"
            spellCheck={false}
          />
          <kbd>Esc</kbd>
        </div>

        <div className="palette-list" ref={listRef}>
          {results.length === 0 && (
            <div className="palette-empty">
              Nothing matches “{q}”. Try <code>medrisk</code>, <code>theme</code>, or{" "}
              <code>résumé</code>.
            </div>
          )}
          {results.map((e, i) => (
            <div key={e.id}>
              {e.header && <div className="palette-group">{e.header}</div>}
              <button
                className="palette-item"
                data-active={i === clampedCursor}
                onMouseEnter={() => setCursor(i)}
                onClick={e.run}
              >
                <span>{e.label}</span>
                {e.hint && <span className="pi-sub">{e.hint}</span>}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
