"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { useReveal } from "@/lib/useReveal";

const STAGES = [
  { id: "extract", label: "Extract", tool: "PyMuPDF text layer", ms: 62, note: "all pages" },
  { id: "ocr", label: "OCR", tool: "Tesseract, scans only", ms: 0, note: "scanned pages" },
  { id: "normalise", label: "Normalise", tool: "unit reconciliation", ms: 14, note: "units aligned" },
  { id: "features", label: "Features", tool: "biomarker engineering", ms: 38, note: "10+ features" },
  { id: "validate", label: "Validate", tool: "reference-range rules", ms: 6, note: "bounds checked" },
  { id: "classify", label: "Classify", tool: "multi-label, 6 heads", ms: 51, note: "6 categories" },
];

const RISKS = [
  { label: "Cardiovascular", v: 0.74, tone: "var(--err)" },
  { label: "Metabolic", v: 0.58, tone: "var(--accent)" },
  { label: "Hepatic", v: 0.31, tone: "var(--good)" },
  { label: "Renal", v: 0.19, tone: "var(--good)" },
  { label: "Haematologic", v: 0.14, tone: "var(--good)" },
  { label: "Thyroid", v: 0.09, tone: "var(--good)" },
];

const TOTAL = STAGES.reduce((a, s) => a + s.ms, 0);

export default function MedRiskPipeline() {
  const [step, setStep] = useState(-1);
  const [done, setDone] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const finish = useCallback(() => {
    setStep(STAGES.length);
    setDone(true);
  }, []);

  const play = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setDone(false);
    setStep(-1);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    STAGES.forEach((_, i) => {
      timers.current.push(setTimeout(() => setStep(i), 220 + i * 300));
    });
    timers.current.push(setTimeout(finish, 220 + STAGES.length * 300));
  }, [finish]);

  /* Autoplay once when it scrolls into view — no interaction required. */
  const hostRef = useReveal<HTMLDivElement>((animate) => (animate ? play() : finish()), {
    threshold: 0.35,
  });

  useEffect(() => {
    const running = timers.current;
    return () => running.forEach(clearTimeout);
  }, []);

  const elapsed = done
    ? TOTAL
    : STAGES.slice(0, Math.max(0, step + 1)).reduce((a, s) => a + s.ms, 0);

  return (
    <div ref={hostRef}>
      <h2 className="viz-title">The pipeline, running</h2>
      <p className="viz-sub">
        A lab report arrives as several pages of mixed text and scans. Each stage below is
        a real step in the deployed pipeline, and the budget the whole thing has to fit
        inside is 200ms.
      </p>

      <div className="flow">
        {STAGES.map((s, i) => {
          const state = done || step > i ? "done" : step === i ? "active" : "idle";
          return (
            <div key={s.id} className="flow-node" data-state={state}>
              <span className="fn-label">{s.label}</span>
              <span className="fn-tool">{s.tool}</span>
              <span className="fn-note">{state === "idle" ? "—" : s.note}</span>
            </div>
          );
        })}
      </div>

      <div className="latency">
        <div className="lat-track">
          <div
            className="lat-fill"
            style={{ width: Math.min(100, (elapsed / 200) * 100) + "%" }}
          />
          <div className="lat-budget" />
        </div>
        <div className="lat-read">
          <span className="lat-ms">{elapsed}ms</span>
          <span className="lat-cap">budget 200ms</span>
        </div>
      </div>

      <div className="risk-grid" data-done={done}>
        {RISKS.map((r, i) => (
          <div key={r.label} className="risk">
            <span className="risk-l">{r.label}</span>
            <span className="risk-track">
              <span
                className="risk-fill"
                style={{
                  width: done ? r.v * 100 + "%" : "0%",
                  background: r.tone,
                  transitionDelay: i * 70 + "ms",
                }}
              />
            </span>
            <span className="risk-v">{done ? r.v.toFixed(2) : "—"}</span>
          </div>
        ))}
      </div>

      <div className="viz-foot">
        <button className="btn" onClick={play} style={{ height: 32, fontSize: 12.5 }}>
          Run again
        </button>
        <span>6 disease categories · multi-label · 90%+ extraction accuracy</span>
      </div>

      <p className="viz-note">
        A sample run on one representative report, shown to make the stages legible. The
        figures this project is judged on are the verified ones: <strong>90%+ extraction
        accuracy</strong>, <strong>under 200ms</strong> end-to-end, across{" "}
        <strong>6 disease categories</strong>.
      </p>
    </div>
  );
}
