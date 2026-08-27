"use client";

import { useId, useMemo, useState } from "react";

const W = 640;
const H = 210;
const PAD = { l: 18, r: 16, t: 14, b: 26 };
const SPLIT = 380;
const HIST = 46;
const FUTURE = 26;

/** Deterministic pseudo-noise so the chart is identical on server and client. */
function noise(i: number) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x) - 0.5;
}

function history() {
  const pts: { x: number; y: number }[] = [];
  let level = 0.52;
  for (let i = 0; i < HIST; i++) {
    level += noise(i) * 0.045 + Math.sin(i / 7) * 0.006;
    level = Math.max(0.18, Math.min(0.86, level));
    const x = PAD.l + (i / (HIST - 1)) * (SPLIT - PAD.l);
    const y = PAD.t + (1 - level) * (H - PAD.t - PAD.b);
    pts.push({ x, y });
  }
  return pts;
}

const HIST_PTS = history();
const LAST = HIST_PTS[HIST_PTS.length - 1];

function line(pts: { x: number; y: number }[]) {
  return pts.map((p, i) => (i ? "L" : "M") + p.x.toFixed(1) + "," + p.y.toFixed(1)).join(" ");
}

export default function ForecastChart() {
  const [points, setPoints] = useState(1);
  const gradId = useId();

  const { band, mean, gain, spread } = useMemo(() => {
    const t = (points - 1) / 9;
    // More observations → a tighter interval and a forecast that bends
    // toward the user's own curve instead of the global average.
    const width = 46 * (1 - 0.72 * t);
    const bend = 26 * t;

    const upper: { x: number; y: number }[] = [];
    const lower: { x: number; y: number }[] = [];
    const centre: { x: number; y: number }[] = [];

    for (let i = 0; i <= FUTURE; i++) {
      const f = i / FUTURE;
      const x = SPLIT + f * (W - PAD.r - SPLIT);
      const drift = -bend * f + Math.sin(f * 2.4) * 5;
      const y = LAST.y + drift;
      const w = width * Math.sqrt(f + 0.06);
      centre.push({ x, y });
      upper.push({ x, y: y - w });
      lower.push({ x, y: y + w });
    }

    return {
      mean: centre,
      band: line(upper) + " " + line([...lower].reverse()).replace("M", "L") + " Z",
      gain: Math.round(40 * Math.pow(t, 0.55)),
      spread: Math.round(width * 2 * 0.42),
    };
  }, [points]);

  return (
    <div>
      <h2 className="viz-title">Drag the slider, watch it learn</h2>
      <p className="viz-sub">
        Prophet is trained once on 8,760+ hourly FX records. What changes below is how many
        observations <em>one user</em> has logged. The interesting constraint was never the
        corpus — it was making the forecast useful after ten points.
      </p>

      <div className="chart-card">
        <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img"
          aria-label={`Forecast with ${points} user data points; confidence band width ${spread} basis points; accuracy gain ${gain} percent`}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.26" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.04" />
            </linearGradient>
          </defs>

          {[0.25, 0.5, 0.75].map((g) => (
            <line
              key={g}
              x1={PAD.l}
              x2={W - PAD.r}
              y1={PAD.t + g * (H - PAD.t - PAD.b)}
              y2={PAD.t + g * (H - PAD.t - PAD.b)}
              stroke="var(--line-soft)"
              strokeWidth="1"
            />
          ))}

          <path d={band} fill={`url(#${gradId})`} />
          <path d={line(HIST_PTS)} fill="none" stroke="var(--dim)" strokeWidth="1.6" />
          <path
            d={line(mean)}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          <line
            x1={SPLIT}
            y1={PAD.t - 4}
            x2={SPLIT}
            y2={H - PAD.b + 4}
            stroke="var(--line)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <circle cx={LAST.x} cy={LAST.y} r="3.4" fill="var(--accent)" />

          <text x={PAD.l} y={H - 8} className="chart-tick">
            8,760 hourly records
          </text>
          <text x={SPLIT + 8} y={PAD.t + 6} className="chart-tick">
            forecast →
          </text>
          <text x={W - PAD.r} y={H - 8} textAnchor="end" className="chart-tick">
            +30 days
          </text>
        </svg>

        <div className="slider-row">
          <label htmlFor="fx-points">User data points</label>
          <input
            id="fx-points"
            type="range"
            min={1}
            max={10}
            step={1}
            value={points}
            onChange={(e) => setPoints(Number(e.target.value))}
          />
          <output htmlFor="fx-points">{points}</output>
        </div>

        <div className="kv">
          <div className="kv-item">
            <div className="k">accuracy gain</div>
            <div className="v">{gain > 0 ? "+" + gain + "%" : "—"}</div>
          </div>
          <div className="kv-item">
            <div className="k">80% interval</div>
            <div className="v">±{spread}bp</div>
          </div>
          <div className="kv-item">
            <div className="k">observations</div>
            <div className="v">{points}</div>
          </div>
        </div>
      </div>

      <div className="viz-foot">
        <span>
          {points < 10
            ? "Keep dragging — the figure on the résumé is what happens at ten."
            : "Ten points: +40% accuracy, interval tightened by roughly three quarters."}
        </span>
      </div>
    </div>
  );
}
