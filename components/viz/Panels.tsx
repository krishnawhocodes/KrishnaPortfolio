"use client";

import { useState } from "react";

import { achievements, education, experience, profile } from "@/lib/data/resume";
import { useReveal } from "@/lib/useReveal";
import { CheckIcon, LinkIcon, MailIcon } from "@/components/icons";

/* ── Rivaem: the +30%, measured ───────────────────────────────── */

export function BenchmarkBars() {
  const [run, setRun] = useState(false);
  const { label, baselineIndex, afterIndex, deltaPct } = experience[0].benchmark;

  const ref = useReveal<HTMLDivElement>(() => setRun(true), { threshold: 0.4 });

  const rows = [
    { k: "baseline", idx: baselineIndex, tone: "var(--err)" },
    { k: "after", idx: afterIndex, tone: "var(--good)" },
  ];

  return (
    <div ref={ref}>
      <h2 className="viz-title">Where the 30% came from</h2>
      <p className="viz-sub">
        {label} on the production SaaS platform, before and after the optimisation pass.
        Fewer round trips, covering indexes on the three hottest filters, and report
        generation moved off the request path — no new hardware.
      </p>

      <div className="card">
        {rows.map((r) => (
          <div key={r.k} className="bench-row">
            <span className="bench-k">{r.k}</span>
            <span className="bench-track">
              <span
                className="bench-fill"
                style={{
                  width: run ? (r.idx / baselineIndex) * 100 + "%" : "0%",
                  background: r.tone,
                }}
              />
            </span>
            <span className="bench-v">{r.idx}</span>
          </div>
        ))}
        <div className="bench-delta">−{deltaPct}% p95</div>
      </div>

      <p className="viz-note">
        Indexed to a baseline of 100 rather than shown in milliseconds — the platform&rsquo;s
        absolute latency is the client&rsquo;s data and covered by the engagement&rsquo;s
        confidentiality agreement. The 30% reduction is the measured result.
      </p>

      <div className="kv" style={{ marginTop: 16 }}>
        <div className="kv-item">
          <div className="k">team</div>
          <div className="v">4</div>
        </div>
        <div className="kv-item">
          <div className="k">duration</div>
          <div className="v">5 mo</div>
        </div>
        <div className="kv-item">
          <div className="k">role</div>
          <div className="v" style={{ fontSize: 14 }}>
            Lead
          </div>
        </div>
        <div className="kv-item">
          <div className="k">status</div>
          <div className="v" style={{ fontSize: 14, color: "var(--good)" }}>
            Shipped
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── achievements as a test run ───────────────────────────────── */

export function AchievementsBoard() {
  const [n, setN] = useState(0);

  const ref = useReveal<HTMLDivElement>((animate) => {
    if (!animate) {
      setN(achievements.length);
      return;
    }
    achievements.forEach((_, i) => setTimeout(() => setN(i + 1), 180 + i * 260));
  });

  const total = achievements.reduce((a, b) => a + b.ms, 0);

  return (
    <div ref={ref}>
      <h2 className="viz-title">Five placements, all passing</h2>
      <p className="viz-sub">
        A bullet list reads as claimed. A green tick reads as verified — same words,
        different register. The national win goes first because it outranks the rest.
      </p>

      <div className="card testboard">
        <div className="tb-head">PASS src/achievements.test.js</div>
        {achievements.map((a, i) => (
          <div key={a.id} className="tb-row" data-on={i < n}>
            <span className="tb-tick">
              {i < n ? <CheckIcon width={14} height={14} /> : <span className="tb-pend" />}
            </span>
            <span className="tb-body">
              <span className="tb-title">{a.title}</span>
              <span className="tb-org">
                {a.org} · {a.when}
              </span>
            </span>
            <span className="tb-ms">{i < n ? a.ms + "ms" : ""}</span>
          </div>
        ))}
        <div className="tb-foot">
          <span style={{ color: "var(--good)" }}>Tests: {n} passed</span>
          <span style={{ color: "var(--dim)" }}>
            , {achievements.length} total · Time {(total / 1000).toFixed(2)}s
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── education ────────────────────────────────────────────────── */

export function EducationCard() {
  const pct = (Number(education.cgpa) / Number(education.cgpaScale)) * 100;

  return (
    <div>
      <h2 className="viz-title">Coursework, and what it fed</h2>
      <p className="viz-sub">
        Machine Learning set the direction. The rest is the fundamentals every backend
        decision on this site rests on.
      </p>

      <div className="kv">
        <div className="kv-item">
          <div className="k">CGPA</div>
          <div className="v">
            {education.cgpa}
            <span style={{ fontSize: 12, color: "var(--dim)" }}> / {education.cgpaScale}</span>
          </div>
          <div className="cgpa-track">
            <div className="cgpa-fill" style={{ width: pct + "%" }} />
          </div>
        </div>
        <div className="kv-item">
          <div className="k">started</div>
          <div className="v" style={{ fontSize: 15 }}>
            {education.start}
          </div>
        </div>
        <div className="kv-item">
          <div className="k">graduating</div>
          <div className="v" style={{ fontSize: 15 }}>
            {education.end}
          </div>
        </div>
      </div>

      <div className="pills" style={{ marginTop: 18 }}>
        {education.coursework.map((c) => (
          <span key={c} className={"pill" + (c === "Machine Learning" ? " on" : "")}>
            {c}
          </span>
        ))}
      </div>
      <div className="pills">
        {education.mathGrounding.map((c) => (
          <span key={c} className="pill">
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── contact ──────────────────────────────────────────────────── */

export function ContactCard() {
  const [copied, setCopied] = useState(false);
  const [from, setFrom] = useState("");
  const [body, setBody] = useState("");

  // Assembled at runtime so the address never appears in the served HTML.
  const address = () => profile.emailUser + "@" + profile.emailDomain;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = "mailto:" + address();
    }
  };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent("Opportunity for Krishna" + (from ? " — " + from : ""));
    const text = encodeURIComponent(body + "\n\n— sent from krishnadixit.dev");
    window.location.href =
      "mailto:" + address() + "?subject=" + subject + "&body=" + text;
  };

  return (
    <div>
      <h2 className="viz-title">Get in touch</h2>
      <p className="viz-sub">{profile.availability}</p>

      <div className="contact-grid">
        <form className="card" onSubmit={send}>
          <label className="field">
            <span>Who are you?</span>
            <input
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              placeholder="Name, company"
              autoComplete="off"
            />
          </label>
          <label className="field">
            <span>Message</span>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={4}
              placeholder="What are you building?"
            />
          </label>
          <button className="btn primary" type="submit" style={{ width: "100%" }}>
            <MailIcon width={15} height={15} />
            Compose email
          </button>
          <p className="field-note">
            Opens your mail client with the message ready. Nothing is stored here, and the
            address is assembled in your browser rather than printed into the page.
          </p>
        </form>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <button className="btn" onClick={copy} style={{ justifyContent: "flex-start" }}>
            <MailIcon width={15} height={15} />
            {copied ? "Copied to clipboard" : "Copy email address"}
          </button>
          <a
            className="btn"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            style={{ justifyContent: "flex-start" }}
          >
            <LinkIcon width={15} height={15} />
            {profile.linkedinLabel}
          </a>
          <a
            className="btn"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{ justifyContent: "flex-start" }}
          >
            <LinkIcon width={15} height={15} />
            {profile.githubLabel}
          </a>

          <div className="kv-item" style={{ marginTop: 4 }}>
            <div className="k">based in</div>
            <div className="v" style={{ fontSize: 14 }}>
              {profile.location}
            </div>
          </div>
          <div className="kv-item">
            <div className="k">open to</div>
            <div className="v" style={{ fontSize: 14 }}>
              Remote · Hybrid · Relocation
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
