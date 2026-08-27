"use client";

import { useState } from "react";

type Row = { text: string; mark?: "add" | "del" | "noise" };

const BEFORE: Row[] = [
  { text: "public String token(User u) {" },
  { text: "    if (u != null) {", mark: "del" },
  { text: "        if (u.isActive()) {", mark: "del" },
  { text: "            return issue(u);", mark: "del" },
  { text: "        }", mark: "del" },
  { text: "    }", mark: "del" },
  { text: "    return null;", mark: "del" },
  { text: "}" },
  { text: "", mark: "noise" },
  { text: "// TODO: revisit expiry", mark: "noise" },
];

const AFTER: Row[] = [
  { text: "public String token(User u) {" },
  { text: "    if (!isValid(u)) {", mark: "add" },
  { text: "        return null;", mark: "add" },
  { text: "    }", mark: "add" },
  { text: "", mark: "add" },
  { text: "    return issue(u);", mark: "add" },
  { text: "}" },
  { text: "", mark: "noise" },
  { text: "/* TODO: revisit expiry */", mark: "noise" },
  { text: "", mark: "noise" },
];

const BENCH = [
  { k: "precision", v: "0.91" },
  { k: "recall", v: "0.89" },
  { k: "F1", v: "0.90" },
  { k: "repositories", v: "3" },
];

export default function SemanticDiff() {
  const [semantic, setSemantic] = useState(false);

  const cls = (m?: Row["mark"]) => {
    if (!semantic) return m === "noise" ? "diff-noise" : m ? "diff-" + m : "";
    // In semantic mode only structural change is highlighted; comment
    // reformatting and blank-line churn are filtered out entirely.
    if (m === "noise") return "diff-muted";
    return m ? "diff-sem" : "";
  };

  return (
    <div>
      <h2 className="viz-title">Textual diff vs. semantic diff</h2>
      <p className="viz-sub">
        The same commit, read two ways. Git sees nine changed lines. SAGIT parses both
        versions into syntax trees and reports one thing: a guard-clause refactor that
        preserves behaviour. Everything else is churn.
      </p>

      <div className="seg">
        <button
          className="seg-btn"
          aria-pressed={!semantic}
          onClick={() => setSemantic(false)}
        >
          git diff
        </button>
        <button
          className="seg-btn"
          aria-pressed={semantic}
          onClick={() => setSemantic(true)}
        >
          sagit analyse
        </button>
      </div>

      <div className="diff">
        <div className="diff-pane">
          <div className="diff-head">a/Auth.java</div>
          {BEFORE.map((r, i) => (
            <div key={i} className={"diff-line " + cls(r.mark)}>
              <span className="diff-n">{i + 1}</span>
              <code>{r.text || " "}</code>
            </div>
          ))}
        </div>
        <div className="diff-pane">
          <div className="diff-head">b/Auth.java</div>
          {AFTER.map((r, i) => (
            <div key={i} className={"diff-line " + cls(r.mark)}>
              <span className="diff-n">{i + 1}</span>
              <code>{r.text || " "}</code>
            </div>
          ))}
        </div>
      </div>

      <div className="verdict" data-mode={semantic ? "semantic" : "textual"}>
        {semantic ? (
          <>
            <span className="verdict-tag">GUARD_CLAUSE_REFACTOR</span>
            <span>
              1 structural delta · behaviour preserved · 8 lines of churn filtered out
            </span>
          </>
        ) : (
          <>
            <span className="verdict-tag muted">9 lines changed</span>
            <span>
              No indication of whether anything actually behaves differently.
            </span>
          </>
        )}
      </div>

      <div className="kv" style={{ marginTop: 18 }}>
        {BENCH.map((b) => (
          <div className="kv-item" key={b.k}>
            <div className="k">{b.k}</div>
            <div className="v">{b.v}</div>
          </div>
        ))}
      </div>

      <div className="viz-foot">
        <span>
          Scored against a hand-labelled ground truth — building the benchmark was most of
          the work, and it is the part that transfers to model evaluation.
        </span>
      </div>
    </div>
  );
}
