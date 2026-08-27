"use client";

import { useMemo, useState } from "react";

import { skillEdges } from "@/lib/data/resume";

const W = 660;
const H = 320;

const HUBS: Record<string, { x: number; y: number }> = {
  "MedRisk AI": { x: 168, y: 78 },
  "Scan & Save": { x: 168, y: 240 },
  SAGIT: { x: 500, y: 78 },
  Rivaem: { x: 500, y: 240 },
};

type Node = { id: string; x: number; y: number; hub: boolean };

/** Deterministic relaxation — same layout every render, no physics loop. */
function layout(): Node[] {
  const skills = [...new Set(skillEdges.map((e) => e.skill))];
  const nodes: Node[] = Object.entries(HUBS).map(([id, p]) => ({ id, ...p, hub: true }));

  const skillNodes: Node[] = skills.map((id, i) => {
    const hubs = skillEdges.filter((e) => e.skill === id).map((e) => HUBS[e.project]);
    const cx = hubs.reduce((a, h) => a + h.x, 0) / hubs.length;
    const cy = hubs.reduce((a, h) => a + h.y, 0) / hubs.length;
    const a = (i / skills.length) * Math.PI * 2;
    return { id, x: cx + Math.cos(a) * 46, y: cy + Math.sin(a) * 34, hub: false };
  });

  for (let step = 0; step < 220; step++) {
    for (const n of skillNodes) {
      let fx = 0;
      let fy = 0;

      for (const o of [...skillNodes, ...nodes]) {
        if (o === n) continue;
        const dx = n.x - o.x;
        const dy = n.y - o.y;
        const d2 = Math.max(120, dx * dx + dy * dy);
        const min = o.hub ? 5200 : 3000;
        const push = min / d2;
        fx += dx * push * 0.09;
        fy += dy * push * 0.09;
      }

      const hubs = skillEdges.filter((e) => e.skill === n.id).map((e) => HUBS[e.project]);
      for (const h of hubs) {
        fx += (h.x - n.x) * 0.026;
        fy += (h.y - n.y) * 0.026;
      }

      n.x = Math.max(58, Math.min(W - 58, n.x + fx));
      n.y = Math.max(26, Math.min(H - 26, n.y + fy));
    }
  }

  return [...nodes, ...skillNodes];
}

const NODES = layout();
const POS = new Map(NODES.map((n) => [n.id, n]));

export default function SkillGraph() {
  const [focus, setFocus] = useState<string | null>(null);

  const related = useMemo(() => {
    if (!focus) return null;
    const set = new Set<string>([focus]);
    for (const e of skillEdges) {
      if (e.skill === focus) set.add(e.project);
      if (e.project === focus) set.add(e.skill);
    }
    return set;
  }, [focus]);

  const on = (id: string) => !related || related.has(id);
  const edgeOn = (s: string, p: string) => !related || (related.has(s) && related.has(p));

  return (
    <div>
      <h2 className="viz-title">Every skill, and what it shipped</h2>
      <p className="viz-sub">
        Skills connect to the things they actually built. Tap any node to isolate it — a
        skill with no edges is a skill nobody should take on trust.
      </p>

      <div className="graph-card">
        <svg viewBox={`0 0 ${W} ${H}`} className="skillgraph" role="img"
          aria-label="Graph linking each technical skill to the projects it was used in">
          {skillEdges.map((e, i) => {
            const a = POS.get(e.skill);
            const b = POS.get(e.project);
            if (!a || !b) return null;
            const lit = edgeOn(e.skill, e.project);
            return (
              <line
                key={i}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={lit ? "var(--accent)" : "var(--line)"}
                strokeWidth={lit ? 1.3 : 1}
                opacity={lit ? 0.55 : 0.3}
              />
            );
          })}

          {NODES.map((n) => {
            const lit = on(n.id);
            const r = n.hub ? 30 : 8;
            return (
              <g
                key={n.id}
                className="gnode"
                onMouseEnter={() => setFocus(n.id)}
                onMouseLeave={() => setFocus(null)}
                onClick={() => setFocus((f) => (f === n.id ? null : n.id))}
                tabIndex={0}
                role="button"
                aria-label={n.id}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setFocus((f) => (f === n.id ? null : n.id));
                  }
                }}
              >
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={r}
                  fill={n.hub ? "var(--accent-wash)" : "var(--panel)"}
                  stroke={lit ? "var(--accent)" : "var(--line)"}
                  strokeWidth={n.hub ? 1.6 : 1.3}
                  opacity={lit ? 1 : 0.4}
                />
                <text
                  x={n.x}
                  y={n.hub ? n.y + 4 : n.y - 14}
                  textAnchor="middle"
                  className={n.hub ? "gn-hub" : "gn-skill"}
                  opacity={lit ? 1 : 0.35}
                >
                  {n.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="viz-foot">
        <span>
          {focus
            ? focus + " — " + [...(related ?? [])].filter((r) => r !== focus).join(", ")
            : "Four hubs: three shipped projects and one production contract."}
        </span>
      </div>
    </div>
  );
}
