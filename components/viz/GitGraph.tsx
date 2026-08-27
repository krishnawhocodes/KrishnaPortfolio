"use client";

import Link from "next/link";

import { commits } from "@/lib/data/resume";

const ROW = 64;
const MAIN_X = 30;
const WORK_X = 68;
const NODE_Y = ROW / 2;

const workRows = commits.reduce<number[]>((a, c, i) => (c.lane === "work" ? [...a, i] : a), []);
const mergeRow = commits.findIndex((c) => c.kind === "merge");
const branchRow = Math.max(...workRows) + 1;

/**
 * The career as `git log --graph`, newest first. Rows are fixed height so a
 * single SVG rail can line up with real HTML text beside it.
 */
export default function GitGraph() {
  const h = commits.length * ROW;

  const nodeFill = (kind: string) =>
    kind === "tag"
      ? "var(--accent)"
      : kind === "commit"
        ? "var(--good)"
        : "var(--bg)";

  const nodeStroke = (kind: string) =>
    kind === "merge" || kind === "branch"
      ? "var(--accent)"
      : kind === "future"
        ? "var(--faint)"
        : kind === "init"
          ? "var(--dim)"
          : "none";

  return (
    <div className="gitgraph">
      <svg
        className="gg-rail"
        width={104}
        height={h}
        viewBox={`0 0 104 ${h}`}
        aria-hidden="true"
      >
        {/* main lane */}
        <line
          x1={MAIN_X}
          y1={NODE_Y}
          x2={MAIN_X}
          y2={ROW + NODE_Y}
          stroke="var(--faint)"
          strokeWidth="1.6"
          strokeDasharray="3 4"
        />
        <line
          x1={MAIN_X}
          y1={ROW + NODE_Y}
          x2={MAIN_X}
          y2={(commits.length - 1) * ROW + NODE_Y}
          stroke="var(--faint)"
          strokeWidth="1.6"
        />

        {/* work branch: out of main at branchRow, back in at mergeRow */}
        <path
          d={
            `M${MAIN_X},${branchRow * ROW + NODE_Y} ` +
            `C${MAIN_X},${branchRow * ROW + 6} ${WORK_X},${(branchRow - 1) * ROW + ROW - 6} ${WORK_X},${(branchRow - 1) * ROW + NODE_Y} ` +
            `L${WORK_X},${mergeRow * ROW + ROW - 4} ` +
            `C${WORK_X},${mergeRow * ROW + 14} ${MAIN_X},${mergeRow * ROW + ROW - 8} ${MAIN_X},${mergeRow * ROW + NODE_Y}`
          }
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.6"
        />

        {commits.map((c, i) => {
          const cx = c.lane === "work" ? WORK_X : MAIN_X;
          const cy = i * ROW + NODE_Y;
          const stroke = nodeStroke(c.kind);
          return (
            <circle
              key={c.sha}
              cx={cx}
              cy={cy}
              r={c.kind === "merge" ? 6.5 : 5.5}
              fill={nodeFill(c.kind)}
              stroke={stroke === "none" ? undefined : stroke}
              strokeWidth={stroke === "none" ? undefined : 2}
              strokeDasharray={c.kind === "future" ? "2.5 2.5" : undefined}
            />
          );
        })}
        {mergeRow >= 0 && (
          <circle cx={MAIN_X} cy={mergeRow * ROW + NODE_Y} r="2.5" fill="var(--accent)" />
        )}
      </svg>

      <ol className="gg-rows">
        {commits.map((c) => (
          <li key={c.sha} style={{ height: ROW }}>
            <Link href={c.route ?? "/timeline"} className="gg-row">
              <span className="gg-date">{c.date}</span>
              <span className="gg-body">
                <span className="gg-title">
                  {c.badge && <span className="gg-badge">{c.badge}</span>}
                  {c.title}
                </span>
                <span className="gg-detail">{c.detail}</span>
              </span>
              <span className="gg-sha">{c.sha}</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
